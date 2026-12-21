import { test } from "node:test"
import { execFile } from "node:child_process"
import { copyFile, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises"
import { createRequire } from "node:module"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { pathToFileURL } from "node:url"
import { promisify } from "node:util"
import { chromium, expect } from "@playwright/test"

const exec = promisify(execFile)

// Install each React pair outside the workspace so Base UI resolves the consumer's React.
for (const react of ["18.2.0", "19.2.8"]) {
  test(`Button anchors Base UI overlays and forwards link refs on React ${react}`, { timeout: 120000 }, async t => {
    const root = await mkdtemp(join(tmpdir(), "zuno-button-"))
    let server, browser
    t.after(async () => {
      await browser?.close()
      await server?.close()
      await rm(root, { recursive: true, force: true })
    })
    const pkg = JSON.parse(await readFile("fixtures/react-vite/package.json", "utf8"))
    delete pkg.dependencies["@zuno/showcase"]
    delete pkg.dependencies["react-day-picker"]
    pkg.dependencies.react = pkg.dependencies["react-dom"] = react
    pkg.devDependencies["@types/react"] = pkg.devDependencies["@types/react-dom"] = react.split(".")[0]
    const manifest = join(root, "package.json")
    await writeFile(manifest, JSON.stringify(pkg))
    await exec("bun", ["install"], { cwd: root })
    for (const file of ["vite.config.ts", "tsconfig.json"]) {
      await copyFile(join("fixtures/react-vite", file), join(root, file))
    }
    await mkdir(join(root, "src/lib"), { recursive: true })
    await copyFile("registry/lib/utils.ts", join(root, "src/lib/utils.ts"))
    for (const name of ["button", "popover", "tooltip"]) {
      await copyFile(`registry/ui/${name}.tsx`, join(root, `src/${name}.tsx`))
    }
    await copyFile("registry/ui/portal-focus.ts", join(root, "src/portal-focus.ts"))
    for (const file of ["zuno.css", "zuno-tokens.css"]) {
      await copyFile(join("registry/styles", file), join(root, "src", file))
    }
    await writeFile(join(root, "src/index.css"), '@import "./zuno.css";\n@import "tailwindcss";\n')
    await writeFile(join(root, "index.html"), '<main class="m-16 grid gap-4"></main><script type="module" src="/src/main.tsx"></script>')
    await copyFile("tests/fixtures/button-triggers.tsx", join(root, "src/main.tsx"))
    await exec("bun", ["run", "tsc", "--noEmit"], { cwd: root })

    const { createServer } = await import(pathToFileURL(createRequire(manifest).resolve("vite")))
    server = await createServer({ root, server: { host: "127.0.0.1", port: 0, watch: null, hmr: false } })
    await server.listen()
    browser = await chromium.launch()
    const page = await browser.newPage()
    await page.goto(server.resolvedUrls.local[0])
    await page.getByRole("button", { name: "Save" }).hover()
    const tooltip = page.getByText("Save your changes")
    await expect(tooltip).toBeVisible()
    await page.keyboard.press("Escape")
    await expect(tooltip).toBeHidden()

    const trigger = page.getByRole("button", { name: "Share" })
    await trigger.press("Enter")
    const popup = page.getByRole("dialog", { name: "Share this page" })
    await expect(popup).toBeVisible()
    const button = await trigger.boundingBox()
    await expect.poll(async () => (await popup.boundingBox())?.y).toBeGreaterThanOrEqual(button.y + button.height)
    await page.keyboard.press("Escape")
    await expect(popup).toBeHidden()
    await expect(trigger).toBeFocused()
    await expect(page.getByRole("link", { name: "Read docs" })).toHaveAttribute("data-ref", "attached")
  })
}
