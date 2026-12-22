import { test } from "node:test"
import assert from "node:assert/strict"
import { chromium, firefox, webkit } from "playwright"
import { expect } from "@playwright/test"
import { docsPage } from "./docs-page.mjs"

const guides = {
  async blocks(page) {
    const menu = page.getByRole("button", { name: "Workspace menu" })
    const nav = page.getByRole("navigation", { name: "Workspace menu" })
    await expect(nav.getByRole("link", { name: "Workspace" })).toHaveAttribute("aria-current", "page")
    await page.setViewportSize({ width: 360, height: 800 })
    await expect(nav).toBeHidden()
    await menu.press("Enter")
    await nav.getByRole("link", { name: "Overview" }).click()
    await expect(nav).toBeHidden()
    await page.getByRole("button", { name: "Show empty state" }).click()
    await expect(page.getByText("No activity for this period.")).toBeVisible()
    await expect(page.getByText("No metrics for this period.")).toBeVisible()
  },
  async integrations(page) {
    const email = page.getByRole("textbox", { name: "Work email" })
    await page.getByRole("button", { name: "Check email" }).click()
    await expect(email).toBeFocused()
    await expect(email).toHaveAccessibleDescription(/Enter your work email/)
    await email.fill("hello@example.com")
    await email.press("Enter")
    await expect(page.getByText("Valid address: hello@example.com")).toBeVisible()
    await page.getByRole("button", { name: "Show notification" }).click()
    const toast = page.locator("[data-sonner-toast]")
    await expect(toast).toContainText("Changes saved")
    const background = () => toast.evaluate(node => getComputedStyle(node).backgroundColor)
    const before = await background()
    await page.evaluate(() => { document.documentElement.className = "dark" })
    await expect.poll(background).not.toBe(before)
    await toast.getByRole("button", { name: "Close toast" }).click()
    await expect(toast).toBeHidden()
  },
}

const flows = {
  async "file-upload"(page, preview) {
    const file = { name: "brief.pdf", mimeType: "application/pdf", buffer: Buffer.from("local demo") }
    const input = preview.getByLabel("Choose files")
    // Don't race the demo's simulated completion on busy CI workers.
    await page.clock.pauseAt(new Date("2026-12-21T12:05:00Z"))
    await input.setInputFiles([file, { ...file, name: "second.pdf" }])
    await preview.getByRole("button", { name: "Cancel brief.pdf" }).click()
    await expect(preview.getByText("Cancelled")).toBeVisible()
    // Finishing while the pointer is down must not turn a cancellation into removal.
    const cancel = preview.getByRole("button", { name: "Cancel second.pdf" })
    await cancel.hover()
    await page.mouse.down()
    await page.clock.fastForward(1000)
    await expect(preview.getByText("Uploaded")).toBeVisible()
    await page.mouse.up()
    await page.clock.resume()
    await expect(preview.getByRole("button", { name: "Remove second.pdf" })).toBeVisible()
    await preview.getByRole("button", { name: "Retry brief.pdf" }).click()
    await expect(preview.getByText("Uploaded")).toHaveCount(2)
    await preview.getByRole("button", { name: "Remove brief.pdf" }).click()
    await expect(input).toBeFocused()
    const example = page.locator("#examples")
    const picker = example.getByLabel("Choose PDFs")
    await picker.evaluate(input => {
      const data = new DataTransfer()
      data.items.add(new File(["text"], "notes.txt"))
      input.dispatchEvent(new DragEvent("drop", { dataTransfer: data, bubbles: true }))
    })
    await expect(example.getByText("Check file type and size")).toBeVisible()
    await picker.setInputFiles(file)
    await expect(example.getByText("Upload failed")).toBeVisible()
    await example.getByRole("button", { name: "Retry brief.pdf" }).click()
    await expect(example.getByText("Uploaded")).toBeVisible()
  },
  async "inline-edit"(page, preview) {
    const trigger = preview.getByRole("button", { name: "Edit Project name" })
    await trigger.press("Enter")
    const input = preview.getByRole("textbox", { name: "Project name" })
    await expect(input).toBeFocused()
    await input.fill(" ")
    await input.press("Enter")
    await expect(input).toHaveAccessibleDescription("Enter a project name.")
    await input.press("Escape")
    await expect(trigger).toBeFocused()
    await expect(preview.getByText("Atlas", { exact: true })).toBeVisible()
    await trigger.click()
    await input.fill("Updated")
    await input.press("Enter")
    await expect(trigger).toBeFocused()
    await expect(preview.getByText("Updated", { exact: true })).toBeVisible()
    const example = page.locator("#examples")
    await example.getByRole("button", { name: "Edit Workspace" }).click()
    const draft = example.getByRole("textbox")
    await draft.fill("Atlas")
    await draft.press("Enter")
    await expect(draft).toHaveAttribute("readonly", "")
    await expect(example.getByRole("alert")).toHaveText("This name is taken.")
    await expect(draft).toBeFocused()
    await draft.fill("Acme")
    await example.getByRole("button", { name: "Save" }).click()
    await expect(example.getByText("Acme", { exact: true })).toBeVisible()
  },
  async "code-block"(page, preview) {
    await page.evaluate(() => Object.defineProperty(navigator, "clipboard", {
      configurable: true, value: { writeText: async text => { window.copied = text } },
    }))
    const wrap = preview.getByRole("button", { name: "Wrap lines" })
    await wrap.press("Space")
    await expect(wrap).toHaveAttribute("aria-pressed", "true")
    await expect(preview.locator("pre")).toHaveCSS("white-space", "pre-wrap")
    await preview.getByRole("button", { name: "Copy code" }).click()
    await expect(preview.getByRole("status")).toHaveText("Copied")
    assert.equal(await page.evaluate(() => window.copied), await preview.locator("code").textContent())
    await page.evaluate(() => { navigator.clipboard.writeText = () => Promise.reject(new Error("denied")) })
    await preview.getByRole("button", { name: "Copy code" }).click()
    await expect(preview.getByRole("status")).toHaveText("Could not copy")
  },
  async listbox(page, preview) {
    const email = preview.getByRole("option", { name: "Email" })
    const push = preview.getByRole("option", { name: "Push notifications" })
    await email.focus()
    await page.keyboard.press("ArrowDown")
    await page.keyboard.press("Space")
    await expect(push).toHaveAttribute("aria-selected", "true")
    await expect(email).toHaveAttribute("aria-selected", "true")
    await page.keyboard.press("Space")
    await expect(push).toHaveAttribute("aria-selected", "false")
  },
  async "password-input"(page, preview) {
    const password = preview.getByLabel("Password", { exact: true })
    const toggle = preview.getByRole("button", { name: "Show password" })
    await expect(password).toHaveAttribute("type", "password")
    await password.fill("example")
    await toggle.click()
    await expect(password).toHaveAttribute("type", "text")
    await toggle.press("Space")
    await expect(password).toHaveAttribute("type", "password")
    await expect(password).toHaveValue("example")
  },
  async select(page) {
    const trigger = page.locator("#examples").getByLabel("City", { exact: true })
    await trigger.click()
    const filter = page.getByLabel("Filter cities")
    await filter.fill("Bos")
    await expect(page.getByRole("option", { name: "Boston" })).toBeVisible()
    await expect(page.getByRole("option", { name: "Berlin" })).toBeHidden()
    await filter.press("Enter")
    await expect(trigger).toHaveText("Boston")
    await expect(trigger).toBeFocused()
  },
  async "dropdown-menu"(page) {
    const trigger = page.getByRole("button", { name: "Page actions" })
    await trigger.click()
    const filter = page.getByLabel("Filter actions")
    await filter.fill("Scroll")
    await expect(page.getByRole("menuitem", { name: "Scroll to top" })).toBeVisible()
    await expect(page.getByRole("menuitem", { name: "Print" })).toBeHidden()
    await filter.press("Escape")
    await expect(trigger).toBeFocused()
  },
  async "async-combobox"(page, preview) {
    const input = preview.getByRole("combobox")
    await input.press("ArrowDown")
    await expect(page.getByRole("option").first()).toBeVisible()
    await input.press("Escape")
    await expect(input).toHaveAttribute("aria-expanded", "false")
    await expect(input).toBeFocused()
  },
}

for (const engine of [chromium, firefox, webkit]) {
  await test(engine.name(), async t => {
    const browser = await engine.launch()
    t.after(() => browser.close())
    for (const [name, check] of Object.entries({ ...flows, ...guides })) {
      await t.test(name, async t => {
        const page = await docsPage(browser)
        t.after(() => page.close())
        page.setDefaultTimeout(6000)
        const errors = []
        page.on("pageerror", error => errors.push(error.message))
        if (name === "file-upload") await page.clock.install({ time: new Date("2026-12-21T12:00:00Z") })
        const guide = name in guides
        await page.goto("http://zuno.test/" + (guide ? "docs/" : "components/") + name + ".html")
        await page.evaluate(() => { document.documentElement.className = "light" })
        const preview = guide ? page.locator("main section").first() : page.locator("#preview")
        // Wait for interactive hydration before dispatching input events.
        const tab = preview.getByRole("tab", { name: guide ? "Install" : "Usage" })
        await tab.click()
        await expect(tab).toHaveAttribute("aria-selected", "true")
        await preview.getByRole("tab", { name: "Preview" }).click()
        await check(page, preview)
        assert.deepEqual(errors, [])
      })
    }
  })
}
