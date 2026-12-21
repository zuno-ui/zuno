import assert from "node:assert/strict"

// Measure declared colors separately from axe's visibility checks. This helps
// review clipped text and symbols, but cannot judge what overlaps the target.
export function contrastRatios(targets) {
  const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true })
  function paint(color) {
    ctx.fillStyle = color
    ctx.fillRect(0, 0, 1, 1)
  }
  function luminance() {
    const [r, g, b] = Array.from(ctx.getImageData(0, 0, 1, 1).data, byte => {
      const c = byte / 255
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
    })
    return r * 0.2126 + g * 0.7152 + b * 0.0722
  }
  return targets.map(target => {
    const element = target.length === 1 && document.querySelector(target[0])
    if (!element) return null
    const layers = []
    for (let parent = element; parent; parent = parent.parentElement) {
      const style = getComputedStyle(parent)
      if (style.backgroundImage !== "none" || style.opacity !== "1" || style.mixBlendMode !== "normal") return null
      layers.unshift(style.backgroundColor)
    }
    ctx.clearRect(0, 0, 1, 1)
    for (const color of layers) paint(color)
    if (ctx.getImageData(0, 0, 1, 1).data[3] !== 255) return null
    const background = luminance()
    paint(getComputedStyle(element).color)
    const foreground = luminance()
    return (Math.max(background, foreground) + 0.05) / (Math.min(background, foreground) + 0.05)
  })
}

export async function checkTables(page) {
  const tables = await page.locator("#preview table, #examples table").all()
  assert.ok(tables.length > 0)
  for (const table of tables) {
    const errors = await table.evaluate(table => {
      const columns = table.tHead.rows[0].cells
      const issues = []
      if (table.querySelectorAll("td").length === 0) issues.push("Missing data cells")
      for (const body of table.tBodies) {
        const group = body.querySelector('th[scope="rowgroup"]')
        for (const cell of body.querySelectorAll("td")) {
          const row = cell.parentElement.querySelector('th[scope="row"]')
          const headers = cell.headers.split(/\s+/).map(id => document.getElementById(id))
          const expected = [row, columns[cell.cellIndex]]
          if (group) expected.push(group)
          if (!cell.textContent.trim() || headers.length !== expected.length || expected.some(h => !h || !headers.includes(h))) {
            issues.push(cell.outerHTML)
          }
        }
      }
      return issues
    })
    assert.deepEqual(errors, [], "Every comparison cell must reference its own row, column and optional group")
  }
}

const buttonNames = {
  button: ["Add"],
  "button-group": ["Zoom in", "Zoom out"],
  "dropdown-menu": ["Actions for Redesign 2026", "Actions for Mobile app"],
  "number-input": ["Increase", "Decrease"],
  "tag-input": ["Remove Design", "Remove React"],
  toggle: ["Bold", "Italic", "Underline", "Bold, disabled"],
  "toggle-group": ["Bold", "Italic", "Underline"],
}

export async function checkButtonNames(page, name) {
  for (const label of buttonNames[name] ?? []) {
    const buttons = page.locator("#preview, #examples").getByRole("button", { name: label, exact: true })
    assert.ok(await buttons.count(), name + " missing accessible button " + label)
  }
}

// A modal can leave background controls in the DOM. Check the actual focus
// destination after the browser and Base UI have handled each keystroke.
export async function checkTabOrder(page, state) {
  const modal = page.locator('[role="dialog"][data-open], [role="alertdialog"][data-open]').first()
  const dialogOpen = ["dialog", "alert-dialog", "drawer", "sheet", "sidebar", "confirm-action", "command-palette"].includes(state.split(" ")[0])
  if (dialogOpen) {
    assert.ok(await modal.isVisible(), state + " must open a dialog")
    const blocked = await page.locator(".docs-header a").first().evaluate(link => {
      link.focus()
      return !!link.closest("[inert]") && document.activeElement !== link
    })
    assert.ok(blocked, state + " must block background focus")
  }
  const cycle = ["Tab", "Shift+Tab"].flatMap(key => Array(6).fill(key))
  for (const key of cycle) {
    await page.keyboard.press(key)
    const hidden = await page.evaluate(async () => {
      await new Promise(resolve => requestAnimationFrame(resolve))
      const el = document.activeElement
      return el.closest('[inert], [aria-hidden="true"]') ? el.outerHTML.slice(0, 160) : null
    })
    assert.equal(hidden, null, state + " " + key + " reached hidden content")
    if (dialogOpen) {
      assert.ok(await modal.evaluate(el => el.contains(document.activeElement)), state + " " + key + " escaped the dialog")
    }
  }
}

export async function checkToast(page, demo) {
  const close = page.getByRole("button", { name: "Close", exact: true })
  await close.waitFor()
  await page.keyboard.press("F6")
  await page.keyboard.press("Tab")
  await page.keyboard.press("Tab")
  await close.and(page.locator(":focus")).waitFor()
  await page.keyboard.press("Enter")
  await close.waitFor({ state: "hidden" })
  await demo.getByRole("button", { name: "Save" }).and(page.locator(":focus")).waitFor()
}
