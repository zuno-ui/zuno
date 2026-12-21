"use client"

import { useMemo } from "react"

const candidates = "a[href],area[href],button,input:not([type=hidden]),select,textarea,summary,iframe,object,embed,[tabindex],[contenteditable],audio[controls],video[controls]"

// Base UI 1.10 hides siblings of an editable combobox from screen readers but
// deliberately leaves Tab untrapped. Keep pointer interaction and restore the
// original tab order before the browser computes a Tab or Shift+Tab destination.
function manageTabOrder(positioner: HTMLElement) {
  const doc = positioner.ownerDocument
  const hidden = new Set<Element>()
  const saved = new Map<HTMLElement, string | null>()
  let tabbing = false
  let timer: ReturnType<typeof setTimeout>

  function suspend(element: HTMLElement) {
    const previous = element.getAttribute("tabindex")
    if (element.tabIndex < 0 && (previous !== null || !element.isContentEditable)) return
    saved.set(element, previous)
    element.setAttribute("tabindex", "-1")
  }

  function suspendInside(root: Element) {
    if (root instanceof HTMLElement && root.matches(candidates)) suspend(root)
    root.querySelectorAll<HTMLElement>(candidates).forEach(suspend)
  }

  function restore() {
    for (const [element, value] of saved) {
      // Leave changes made by the application while the popup was open intact.
      if (element.getAttribute("tabindex") !== "-1") continue
      if (value === null) element.removeAttribute("tabindex")
      else element.setAttribute("tabindex", value)
    }
    saved.clear()
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key !== "Tab" || !hidden.size) return
    tabbing = true
    restore()
    clearTimeout(timer)
    timer = setTimeout(() => {
      tabbing = false
      // A consumer may cancel Tab and keep the popup open.
      hidden.forEach(suspendInside)
    }, 0)
  }

  // Keep live updates (added controls and roving tabindex) local to hidden branches.
  const controls = new MutationObserver(records => {
    if (tabbing) return
    for (const { target, attributeName, addedNodes } of records) {
      if (attributeName === "tabindex" && target instanceof HTMLElement) suspend(target)
      for (const child of addedNodes) if (child instanceof Element) suspendInside(child)
    }
  })

  // Only track branches Base UI hides when opening this popup. Leave existing
  // aria-hidden regions and the accessibility tree of a parent dialog alone.
  const observer = new MutationObserver(records => {
    const open = positioner.hasAttribute("data-open")
    let changed = false
    for (const { target, attributeName, oldValue } of records) {
      if (!(target instanceof Element) || attributeName !== "aria-hidden") continue
      if (target.getAttribute("aria-hidden") !== "true") {
        if (hidden.delete(target)) changed = true
      } else if (open && oldValue !== "true" && target.closest("[data-base-ui-inert]") && !target.contains(positioner)) {
        hidden.add(target)
        changed = true
      }
    }
    if (open && !changed) return
    controls.disconnect()
    restore()
    if (!open) {
      // The same positioner can reopen before the exit animation finishes.
      clearTimeout(timer)
      tabbing = false
      hidden.clear()
    }
    for (const root of hidden) {
      if (!tabbing) suspendInside(root)
      controls.observe(root, { subtree: true, childList: true, attributeFilter: ["tabindex"] })
    }
  })
  observer.observe(doc.body, { subtree: true, attributeOldValue: true, attributeFilter: ["aria-hidden"] })
  observer.observe(positioner, { attributeFilter: ["data-open"] })
  doc.addEventListener("keydown", onKeyDown, true)
  return () => {
    observer.disconnect()
    controls.disconnect()
    doc.removeEventListener("keydown", onKeyDown, true)
    clearTimeout(timer)
    restore()
  }
}

export function useComboboxFocus() {
  return useMemo(() => {
    let cleanup: (() => void) | undefined
    return (node: HTMLDivElement | null) => {
      cleanup?.()
      cleanup = node ? manageTabOrder(node) : undefined
    }
  }, [])
}
