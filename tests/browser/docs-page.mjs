import { resolve, sep } from "node:path"

const root = resolve("apps/docs/out")

// Serve the static export locally. External assets and requests stay blocked.
export async function docsPage(browser) {
  const page = await browser.newPage({ reducedMotion: "reduce" })
  await page.route("**/*", async route => {
    const url = new URL(route.request().url())
    const path = resolve(root, "." + decodeURIComponent(url.pathname))
    if (url.host !== "zuno.test" || !path.startsWith(root + sep)) return route.abort()
    try {
      await route.fulfill({ path })
    } catch {
      await route.fulfill({ status: 404 })
    }
  })
  return page
}
