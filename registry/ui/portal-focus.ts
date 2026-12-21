"use client"

import { useMemo } from "react"

const guard = '[data-base-ui-focus-guard][tabindex="0"][aria-hidden="true"]:not([role])'

// Base UI 1.10 redirects Tab with empty spans in the portal and beside its
// owner/trigger. Keep them tabbable and leave WebKit's role-bearing guards alone.
function syncGuards(portal: HTMLElement) {
  const doc = portal.ownerDocument
  function expose(node: Element) {
    // A menubar has one roving tab stop. Its outside guards are still called
    // via focus() by the popup when Tab exits the menu in either direction.
    if (node.matches('[data-type="outside"]') && node.parentElement?.matches('[role="menubar"],[role="menu"]')) {
      // Base UI locates the next stop by looking up the focused guard in
      // the tabbable list. It must be in that list during the redirect.
      node.setAttribute("tabindex", "-1")
      node.addEventListener("focus", () => {
        node.removeAttribute("aria-hidden")
        node.setAttribute("tabindex", "0")
      })
      node.addEventListener("blur", () => {
        node.setAttribute("tabindex", "-1")
        node.setAttribute("aria-hidden", "true")
      })
    } else {
      node.removeAttribute("aria-hidden")
    }
  }
  portal.querySelectorAll(guard).forEach(expose)
  function siblings(node: Element | null) {
    if (node?.previousElementSibling?.matches(guard)) expose(node.previousElementSibling)
    if (node?.nextElementSibling?.matches(guard)) expose(node.nextElementSibling)
  }
  if (portal.id) siblings(doc.querySelector('[aria-owns="' + CSS.escape(portal.id) + '"]'))
  for (const popup of portal.querySelectorAll("[data-open][id]")) {
    siblings(doc.querySelector('[aria-controls="' + CSS.escape(popup.id) + '"]'))
  }
}

function manageFocus(portal: HTMLElement, modal: boolean) {
  const background = new Set<HTMLElement>()
  const guards = new MutationObserver(() => syncGuards(portal))
  guards.observe(portal, { childList: true, subtree: true, attributeFilter: ["data-open"] })
  syncGuards(portal)

  // Base UI marks branches outside a modal, preserving live regions. Only
  // suspend newly hidden branches, never the backdrop or an author's inert node.
  const observer = new MutationObserver(records => {
    for (const { target, oldValue } of records) {
      if (!(target instanceof HTMLElement)) continue
      if (target.getAttribute("aria-hidden") !== "true") {
        if (background.delete(target)) target.inert = false
      } else if (oldValue !== "true" && !target.inert && !portal.contains(target) &&
        !target.contains(portal) && target.closest("[data-base-ui-inert]") &&
        !target.matches("[data-base-ui-focus-guard]") && portal.querySelector("[data-open]")) {
        target.inert = true
        background.add(target)
      }
    }
  })
  if (modal) observer.observe(portal.ownerDocument.body, {
    subtree: true, attributeFilter: ["aria-hidden"], attributeOldValue: true,
  })
  return () => {
    guards.disconnect()
    observer.disconnect()
    for (const node of background) node.inert = false
  }
}

export function usePortalFocus(modal = false) {
  return useMemo(() => {
    let cleanup: (() => void) | undefined
    return (node: HTMLDivElement | null) => {
      cleanup?.()
      cleanup = node ? manageFocus(node, modal) : undefined
    }
  }, [modal])
}
