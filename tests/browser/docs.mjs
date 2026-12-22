import assert from "node:assert/strict"
import { docsPage } from "./docs-page.mjs"
import { axeFindings } from "./axe.mjs"
import { readFile } from "node:fs/promises"
import axe from "axe-core"
import { chromium } from "playwright"

const inventory = JSON.parse(await readFile("compatibility.json", "utf8"))
const components = [...inventory.official, ...inventory.own]
const browser = await chromium.launch()
try {
  const page = await docsPage(browser)
  const errors = []
  page.on("pageerror", error => errors.push(error.message))
  page.on("console", message => {
    if (message.type() === "error" && /hydrat|React error/i.test(message.text())) errors.push(message.text())
  })
  for (const name of ["file-upload", "inline-edit", "code-block", "number-input", "tag-input", "combobox", "async-combobox", "autocomplete", "listbox", "meter", "context-menu", "preview-card", "toolbar", "menubar"]) {
    const record = components.find(item => item.name === name)
    assert.equal(record.status, "stable", name)
    const response = await page.goto("http://zuno.test/components/" + name + ".html")
    assert.ok((await response.text()).toLowerCase().includes('datetime="' + record.reviewed + '"'), name + " review missing from SSR")
    const preview = page.locator("#preview")
    await preview.getByRole("tab", { name: "Usage" }).click()
    await preview.getByRole("tab", { name: "Preview" }).click()
    await page.locator("#states").waitFor({ state: "attached" })
    const demo = preview.locator(".docs-demo-content")
    for (const width of [320, 360, 768, 1280, 1440]) {
      await page.setViewportSize({ width, height: 860 })
      await page.evaluate(mode => document.documentElement.className = mode, width === 360 || width === 1280 ? "light" : "dark")
      const overflow = await demo.evaluate(el => el.scrollWidth - el.clientWidth)
      assert.ok(overflow <= 1, name + " overflows by " + overflow + "px at " + width + "px")
    }
    if (["combobox", "async-combobox", "autocomplete"].includes(name)) {
      await page.addScriptTag({ content: axe.source })
      const audit = async () => {
        const results = await page.evaluate(async () => {
          const { violations, incomplete } = await window.axe.run(document, {
            runOnly: ["aria-hidden-focus", "page-has-heading-one", "region", "landmark-unique"]
          })
          return { violations, incomplete }
        })
        assert.deepEqual(axeFindings(results), [], name + " must preserve the page heading, landmarks and tab order")
      }
      await audit()
      const inputs = page.locator('#preview input[role="combobox"], #examples input[role="combobox"]')
      const suggestions = page.getByRole("region", { name: "Suggestions", exact: true })
      assert.ok(await inputs.count(), name)
      for (const input of await inputs.all()) {
        await input.press("ArrowDown")
        await input.and(page.locator('[aria-expanded="true"]')).waitFor()
        await suggestions.getByRole("option").first().waitFor()
        await audit()
        await input.press("Escape")
        await input.and(page.locator('[aria-expanded="false"]')).waitFor()
        await suggestions.waitFor({ state: "detached" })
      }
    }
    assert.deepEqual(errors, [], name)
    console.log(name, "SSR, hydration and reflow passed")
  }

  for (const guide of ["blocks", "integrations"]) {
    await page.goto("http://zuno.test/docs/" + guide + ".html")
    await page.addScriptTag({ content: axe.source })
    for (const width of [360, 1440]) {
      await page.setViewportSize({ width, height: 900 })
      for (const theme of ["light", "dark"]) {
        const result = await page.evaluate(async mode => {
          document.documentElement.className = mode
          await document.fonts.ready
          const { violations, incomplete } = await window.axe.run(document)
          return { violations, incomplete, overflow: document.documentElement.scrollWidth > innerWidth }
        }, theme)
        assert.ok(!result.overflow, guide + " at " + width)
        assert.deepEqual(axeFindings(result), [], guide + " at " + width + " " + theme)
      }
    }
    for (const section of await page.locator("main article > section[id]").all()) {
      await section.getByRole("tab", { name: "Code" }).click()
      await section.locator("pre").filter({ hasText: "export function" }).waitFor()
      await section.getByRole("tab", { name: "Install" }).click()
      await section.locator("pre").filter({ hasText: "zunoui" }).waitFor()
    }
    assert.deepEqual(errors, [], guide)
    console.log(guide, "examples, install commands and accessibility passed")
  }

  // The transparent dismiss layer must intercept clicks above real links.
  // Clicking coordinates exercises browser hit testing, including the layer's stacking order.
  for (const width of [1440, 360]) {
    await page.setViewportSize({ width, height: 900 })
    for (const name of ["select", "dropdown-menu", "menubar", "user-menu", "dialog", "drawer"]) {
      const url = "http://zuno.test/components/" + name + ".html"
      await page.goto(url)
      const link = page.locator(width === 1440 ? ".docs-sidebar a" : ".docs-header a").first()
      const { x, y, width: w, height: h } = await link.boundingBox()
      await page.locator("#preview .docs-demo-content button").first().click()
      const popup = page.locator("[data-base-ui-portal] [data-open]").first()
      await popup.waitFor()
      if (name === "dialog" || name === "drawer") {
        const backdrop = page.locator('[data-base-ui-portal] [class~="bg-black/50"]:not([data-starting-style])').first()
        assert.equal(await backdrop.evaluate(el => getComputedStyle(el).opacity), "1", name + " backdrop must remain visible")
      }
      await page.mouse.click(x + w / 2, y + h / 2)
      await popup.waitFor({ state: "hidden" })
      assert.equal(page.url(), url, name + " outside click activated a background link")
      assert.deepEqual(errors, [], name)
    }
    console.log(width, "outside clicks and modal backdrops passed")
  }
} finally {
  await browser.close()
}
