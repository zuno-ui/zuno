import { readFile } from "node:fs/promises"
import assert from "node:assert/strict"
import axe from "axe-core"
import { chromium } from "playwright"
import { docsPage } from "./docs-page.mjs"
import { axeFindings } from "./axe.mjs"
import { checkButtonNames, checkTabOrder, checkTables, checkToast, contrastRatios } from "./review.mjs"

const inventory = JSON.parse(await readFile("compatibility.json", "utf8"))
const names = [...inventory.official, ...inventory.own].map(item => item.name)
assert.ok(names.length, "The component inventory is empty")
const requested = process.argv.slice(2).filter(arg => arg !== "--review")
const showReview = process.argv.includes("--review")
for (const name of requested) assert.ok(names.includes(name), "Unknown component " + name)
const queue = requested.length ? requested : [...names]
const failures = []
const counts = { violation: 0, incomplete: 0 }
let scans = 0

// Wait for theme changes and popup transitions without waiting on looping spinners.
async function audit(page, state) {
  const result = await page.evaluate(async review => {
    await document.fonts.ready
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    const animations = document.getAnimations().filter(a => a.playState === "running" && a.effect?.getTiming().iterations !== Infinity)
    await Promise.allSettled(animations.map(a => a.finished))
    const { violations, incomplete, passes } = await window.axe.run(document)
    // Keep the original results. Separately check whether axe measured the
    // same element and text before another surface covered it.
    let passedBeforeOpen
    if (review) {
      const element = node => node.target.length === 1 ? document.querySelector(node.target[0]) : null
      if (!window.zunoContrastBaseline) {
        window.zunoContrastBaseline = new WeakMap()
        for (const node of passes.find(rule => rule.id === "color-contrast")?.nodes ?? []) {
          const el = element(node)
          if (el) window.zunoContrastBaseline.set(el, el.textContent)
        }
      } else {
        passedBeforeOpen = incomplete.find(rule => rule.id === "color-contrast")?.nodes.map(node => {
          const el = element(node)
          return !!el && window.zunoContrastBaseline.get(el) === el.textContent
        })
      }
    }
    // axe can classify identical foreground/background colors as inconclusive.
    // The demo link is a primary button whose label must remain visible.
    const link = document.querySelector('#examples a[href="/docs"].bg-primary')
    const label = link?.querySelector("span")
    if (label && getComputedStyle(label).color === getComputedStyle(link).backgroundColor) {
      throw new Error("The documentation link has invisible text")
    }
    return { passedBeforeOpen, violations, incomplete }
  }, showReview)
  scans++
  for (const { type, id, nodes } of axeFindings(result)) {
    counts[type]++
    failures.push({ state, type, id, count: nodes.length, first: nodes[0] })
    if (showReview && type === "incomplete") {
      const ratios = id === "color-contrast" ? await page.evaluate(contrastRatios, nodes.map(([target]) => target)) : undefined
      const passedBeforeOpen = id === "color-contrast" ? result.passedBeforeOpen : undefined
      console.log(JSON.stringify({ state, id, nodes, ratios, passedBeforeOpen }))
    }
  }
  const [name, , , interaction] = state.split(" ")
  if ((interaction && focusChecks.has(name)) || result.incomplete.some(rule => rule.id === "aria-hidden-focus")) {
    await checkTabOrder(page, state)
  }
}

// Keep exercising keyboard navigation even when axe can decide the rule itself.
const focusChecks = new Set([
  "alert-dialog", "context-menu", "date-picker", "dialog", "drawer", "dropdown-menu", "menubar",
  "popover", "select", "sheet", "sidebar", "user-menu", "workspace-switcher", "command-palette", "confirm-action"
])

const popups = new Set([
  "alert-dialog", "combobox", "context-menu", "date-picker", "dialog", "drawer", "dropdown-menu",
  "preview-card", "menubar", "navigation-menu", "popover", "select", "sheet", "sidebar", "toast",
  "tooltip", "autocomplete", "async-combobox", "user-menu", "workspace-switcher", "command-palette",
  "confirm-action"
])

async function interact(page, demo, name, width) {
  if (name === "inline-edit") {
    await demo.getByRole("button", { name: "Edit Project name" }).click()
    const input = demo.getByRole("textbox")
    await input.fill("")
    await input.press("Enter")
    await demo.getByRole("alert").waitFor()
  } else if (name === "file-upload") {
    await demo.getByLabel("Choose files").setInputFiles({ name: "brief.pdf", mimeType: "application/pdf", buffer: Buffer.from("demo") })
    await demo.getByRole("button", { name: "Cancel brief.pdf" }).click()
    await demo.getByText("Cancelled").waitFor()
  } else if (name === "code-block") {
    await demo.getByRole("button", { name: "Wrap lines" }).click()
  } else if (name === "tabs") {
    const tab = demo.getByRole("tab").nth(1)
    await tab.click()
    await tab.and(page.locator('[aria-selected="true"]')).waitFor()
  } else if (name === "accordion" || name === "collapsible") {
    await demo.locator('button[aria-expanded="false"]').first().click()
    await demo.locator('button[aria-expanded="true"]').first().waitFor()
  } else if (popups.has(name) && (name !== "sidebar" || width === 360)) {
    if (name === "context-menu") {
      await demo.locator('[tabindex="0"]').first().click({ button: "right" })
    } else if (name === "preview-card" || name === "tooltip") {
      await demo.locator("button,a").first().hover()
    } else if (["combobox", "async-combobox", "autocomplete"].includes(name)) {
      await demo.getByRole("combobox").press("ArrowDown")
      await page.getByRole("option").first().waitFor()
    } else if (name === "navigation-menu") {
      await demo.getByRole("button").first().press("Enter")
    } else {
      await demo.locator("button").first().click()
    }
    // Require visible content, including for the always-mounted toast viewports.
    await page.locator("[data-base-ui-portal]").getByText(/\S/).filter({ visible: true }).first().waitFor()
  } else {
    return false
  }
  return true
}

async function checkExample(page, demo, name, state) {
  if (name === "toast") return checkToast(page, demo)
  if (name === "menubar") {
    await page.keyboard.press("Escape")
    await demo.getByRole("menuitem").first().press("ArrowDown")
    await page.getByRole("menu").getByRole("menuitem").and(page.locator(":focus")).waitFor()
    await page.keyboard.press("Tab")
    await page.locator("#installation [role=tab]:focus").waitFor()
    return
  }
  if (name === "navigation-menu") {
    const trigger = demo.getByRole("button").first()
    await page.keyboard.press("Tab")
    await page.locator("[data-base-ui-portal] a:focus").waitFor()
    await page.keyboard.press("Shift+Tab")
    assert.ok(await trigger.evaluate(el => el === document.activeElement))
    await page.keyboard.press("Escape")
    return
  }
  if (!["select", "dropdown-menu", "dialog"].includes(name)) return
  await page.keyboard.press("Escape")
  await page.locator("[data-base-ui-portal]").getByText(/\S/).first().waitFor({ state: "hidden" })
  if (name === "dialog") {
    await demo.locator("button:focus").first().waitFor()
    assert.equal(await demo.evaluate(el => !!el.closest("[inert]")), false)
  }
  const examples = page.locator("#examples")
  if (name === "dialog") {
    await examples.getByRole("button", { name: "Move project" }).click()
    await page.getByRole("dialog").getByRole("combobox").click()
    await page.getByRole("option").first().waitFor()
  } else if (name === "select") {
    await examples.getByRole("combobox", { name: "City" }).click()
    await page.getByRole("listbox", { name: "Cities" }).waitFor()
  } else {
    await examples.getByRole("button", { name: "Page actions" }).click()
    await page.getByLabel("Filter actions").waitFor()
  }
  await audit(page, state + " example")
}

async function worker(browser) {
  const page = await docsPage(browser)
  page.setDefaultTimeout(8000)
  await page.addInitScript({ content: axe.source })
  while (queue.length) {
    const name = queue.shift()
    for (const width of [1440, 360]) {
      await page.setViewportSize({ width, height: 900 })
      for (const theme of ["light", "dark"]) {
        const state = [name, width, theme].join(" ")
        try {
          await page.mouse.move(0, 0)
          await page.goto("http://zuno.test/components/" + name + ".html")
          await page.evaluate(mode => document.documentElement.className = mode, theme)
          const demo = page.locator("#preview .docs-demo-content")
          await demo.waitFor({ state: "attached" })
          if (name === "comparison-table") await checkTables(page)
          const props = page.locator("#properties table")
          assert.equal(await props.evaluate(el => el.scrollWidth > el.clientWidth + 1), false, state + " clipped API reference")
          await audit(page, state)
          await checkButtonNames(page, name)
          if (await interact(page, demo, name, width)) {
            await audit(page, state + " open")
            await checkExample(page, demo, name, state)
          }
        } catch (error) {
          failures.push({ state, error: error.message })
        }
      }
    }
  }
}

const browser = await chromium.launch()
try {
  await Promise.all(Array.from({ length: 3 }, () => worker(browser)))
} finally {
  await browser.close()
}
console.log("axe-core", axe.version, "document scans", scans, "violations", counts.violation, "incomplete", counts.incomplete)
if (failures.length) {
  console.error(JSON.stringify(failures, null, 2))
  process.exitCode = 1
}
