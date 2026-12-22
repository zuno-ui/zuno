import { test } from "node:test"
import assert from "node:assert/strict"
import { mkdtemp, readFile, writeFile, mkdir, symlink, unlink } from "node:fs/promises"
import { tmpdir } from "node:os"
import { dirname, join, resolve } from "node:path"
import { createServer } from "node:http"
import { execFile } from "node:child_process"
import { promisify } from "node:util"
const exec = promisify(execFile)
const controls = ["file-upload", "inline-edit", "code-block", "app-shell", "dashboard-overview", "number-input", "tag-input", "async-combobox", "listbox", "autocomplete", "meter", "preview-card", "context-menu", "toolbar", "menubar"]

test("packed CLI: framework/manager matrix, repeatability and rejected writes", { timeout: 720000 }, async t => {
  await exec("node", ["scripts/build-registry.mjs"])
  const temp = await mkdtemp(join(tmpdir(), "zuno-smoke-"))
  const pack = await exec("npm", ["pack", "--workspace", "zunoui", "--pack-destination", temp, "--json"])
  const tarball = JSON.parse(pack.stdout.slice(pack.stdout.indexOf("[")))[0].filename
  await exec("npm", ["install", "--prefix", temp, "--ignore-scripts", join(temp, tarball)])
  const cli = join(temp, "node_modules/zunoui/dist/index.js")
  const project = join(temp, "consumer")
  await mkdir(join(project, "src"), { recursive: true })
  await writeFile(join(project, "package.json"), JSON.stringify({ name: "zuno-consumer", private: true, dependencies: { react: "19.2.8", "react-dom": "19.2.8" }, devDependencies: { vite: "8.2.2", tailwindcss: "^4" } }))
  await writeFile(join(project, "tsconfig.json"), '{"compilerOptions":{"paths":{"@/*":["./src/*"]}}}')
  await writeFile(join(project, "src/index.css"), '@import "tailwindcss";\n')
  const requested = []
  const overrides = new Map()
  const server = createServer(async (req, res) => {
    requested.push(req.url)
    try {
      const name = req.url.match(/^\/r\/([a-z-]+)\.json$/)?.[1]
      if (!name) throw new Error("Invalid URL")
      if (name === "escape") {
        res.end(JSON.stringify({ name, files: [{ path: "../../escaped.ts", type: "registry:ui", content: "bad" }] })); return
      }
      if (name === "mismatch") {
        res.end(JSON.stringify({ name, files: [{ path: "registry/ui/mismatch.tsx", type: "registry:lib", content: "bad" }] })); return
      }
      if (name === "cycle") {
        res.end(JSON.stringify({ name, registryDependencies: ["@zuno/cycle"], files: [{ path: "registry/ui/cycle.tsx", type: "registry:ui", content: "bad" }] })); return
      }
      res.setHeader("content-type", "application/json")
      res.end(overrides.has(name) ? JSON.stringify(overrides.get(name)) : await readFile(resolve("apps/docs/public/r", name + ".json")))
    } catch { res.writeHead(404).end() }
  })
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve))
  t.after(() => { server.closeAllConnections(); server.close() })
  const registry = `http://127.0.0.1:${server.address().port}/r/{name}.json`
  await t.test("the packed catalog matches the site and upgrades an alpha.7 project offline", async () => {
    const read = path => readFile(join(cwd, path), "utf8")
    const write = (path, content) => writeFile(join(cwd, path), content)
    const catalog = JSON.parse(await readFile(join(dirname(cli), "registry.json"), "utf8"))
    const index = JSON.parse(await readFile("registry.json", "utf8"))
    assert.deepEqual(catalog.map(item => item.name), index.items.map(item => item.name))
    for (const entry of catalog) {
      assert.deepEqual(entry, JSON.parse(await readFile(`apps/docs/public/r/${entry.name}.json`, "utf8")))
    }
    const version = JSON.parse(await readFile("packages/cli/package.json", "utf8")).version
    assert.equal((await exec("node", [cli, "--version"])).stdout.trim(), version)

    const cwd = join(temp, "migration")
    await mkdir(join(cwd, "src/lib"), { recursive: true })
    await write("package.json", JSON.stringify({ name: "zuno-migration", private: true, dependencies: {
      react: "19.2.8", vite: "8.2.2", tailwindcss: "4.3.3", "@base-ui/react": "1.10.0", clsx: "2.1.1", "tailwind-merge": "3.3.1",
    } }))
    await write("tsconfig.json", '{"compilerOptions":{"paths":{"@/*":["./src/*"]}}}')
    await write("components.json", JSON.stringify({ aliases: { ui: "@/components/kit", utils: "@/lib/custom" },
      registries: { "@other": "https://example.com/{name}.json" }, custom: { keep: true } }))
    await write("src/index.css", '@import "tailwindcss";\n:root { --primary: #123456; }\n')
    await write("src/lib/custom.ts", 'export { clsx as cn } from "clsx"\n')

    // Run the published executable. Replay the old live endpoint locally, with
    // one changed upstream file so the migration exercises a real write.
    const alphaDir = join(temp, "alpha")
    await exec("npm", ["install", "--prefix", alphaDir, "--ignore-scripts", "zunoui@0.1.0-alpha.7"])
    const alpha = join(alphaDir, "node_modules/zunoui/dist/index.js")
    const shim = join(temp, "registry.mjs")
    await writeFile(shim, `const request = fetch
globalThis.fetch = (url, options) => request(String(url).replace("https://zunoui.dev", "${new URL(registry).origin}"), options)`)
    const invoke = (bin, ...args) => exec("node", ["--import", shim, bin, ...args, "--cwd", cwd, "--pm", "npm"])
    const old = structuredClone(catalog.find(entry => entry.name === "button"))
    old.files[0].content += "// prior registry revision\n"
    overrides.set("button", old)
    try {
      await invoke(alpha, "init")
      await invoke(alpha, "add", "button")
      await invoke(alpha, "add", "input")
    } finally {
      overrides.delete("button")
    }
    await writeFile(shim, 'globalThis.fetch = () => { throw new Error("Unexpected network access") }')
    const button = "src/components/kit/button.tsx"
    const input = "src/components/kit/input.tsx"
    await write(input, await read(input) + "// local input\n")
    const preserved = ["src/index.css", "src/zuno-tokens.css", "src/lib/custom.ts", "components.json", "package.json", input]
    const snapshot = () => Promise.all(preserved.map(read))
    const before = await snapshot()
    const lock = await read("zuno.lock.json")
    await invoke(cli, "init")
    assert.match((await invoke(cli, "diff", "input")).stdout, /local edits:/)
    await assert.rejects(invoke(cli, "update", "input"), /Locally modified/)
    assert.match((await invoke(cli, "diff", "button")).stdout, /-\/\/ prior registry revision/)
    assert.equal(await read("zuno.lock.json"), lock)
    await invoke(cli, "update", "button")
    assert.doesNotMatch(await read(button), /prior registry revision/)
    assert.notEqual(await read("zuno.lock.json"), lock)
    assert.match((await invoke(cli, "diff", "button")).stdout, /No updates available/)
    await invoke(cli, "add", "dashboard-overview")
    assert.match(await read("src/components/dashboard-overview.tsx"), /@\/components\/kit\/empty/)
    assert.match((await invoke(cli, "diff", "dashboard-overview")).stdout, /No updates available/)
    await invoke(cli, "add", "status-badge")
    assert.match(await read("src/components/kit/badge.tsx"), /function Badge/)
    await assert.rejects(invoke(cli, "add", "missing"), /Unknown component/)
    assert.deepEqual(await snapshot(), before)
  })
  for (const framework of ["react-vite", "next-app"]) {
    for (const pm of ["npm", "bun"]) {
      await t.test(`${framework}: ${pm} clean/existing installs and production builds`, { timeout: 120000 }, async () => {
        const cwd = join(temp, `${framework}-${pm}`)
        const next = framework === "next-app"
        const fixture = resolve("fixtures", framework)
        const pkg = JSON.parse(await readFile(join(fixture, "package.json"), "utf8"))
        for (const name of ["@zuno/showcase", "@base-ui/react", "clsx", "tailwind-merge"]) delete pkg.dependencies[name]
        await mkdir(join(cwd, "src/app"), { recursive: true })
        await writeFile(join(cwd, "package.json"), JSON.stringify(pkg))
        await writeFile(join(cwd, "tsconfig.json"), await readFile(join(fixture, "tsconfig.json")))
        const cssFile = next ? "src/app/globals.css" : "src/index.css"
        await writeFile(join(cwd, cssFile), '@import "tailwindcss";\n')
        await writeFile(join(cwd, "src/demo.tsx"), `"use client"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Field, FieldLabel, FieldControl, FieldDescription, FieldError } from "@/components/ui/field"
import { Container } from "@/components/container"
import { StatusBadge } from "@/components/status-badge"
export default function Demo() {
  return <Container size="form"><Input aria-label="Name" /><Textarea aria-label="Message" rows={5} /><Field name="email"><FieldLabel>Email</FieldLabel><FieldControl type="email" required /><FieldDescription>Work email</FieldDescription><FieldError match="valueMissing">Required</FieldError></Field><Button>Continue</Button><StatusBadge status="success">Active</StatusBadge></Container>
}
`)
        if (next) {
          await writeFile(join(cwd, "postcss.config.mjs"), await readFile(join(fixture, "postcss.config.mjs")))
          await writeFile(join(cwd, "src/app/layout.tsx"), 'import type { ReactNode } from "react"; import "./globals.css"; export default function Layout({ children }: { children: ReactNode }) { return <html lang="en"><body>{children}</body></html> }')
          await writeFile(join(cwd, "src/app/page.tsx"), 'export { default } from "../demo"')
        } else {
          await writeFile(join(cwd, "vite.config.ts"), await readFile(join(fixture, "vite.config.ts")))
          await writeFile(join(cwd, "index.html"), '<html><body><div id="root"></div><script type="module" src="/src/main.tsx"></script></body></html>')
          await writeFile(join(cwd, "src/main.tsx"), 'import { createRoot } from "react-dom/client"; import Demo from "./demo"; import "./index.css"; createRoot(document.getElementById("root")!).render(<Demo />)')
        }
        const options = { cwd, timeout: 120000, maxBuffer: 4 * 1024 * 1024, env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" } }
        try {
          await exec(pm, ["install"], options)
          const runtime = pm === "npm" ? "node" : "bun"
          const invoke = (...args) => exec(runtime, [cli, ...args, "--cwd", cwd], options)
          await invoke("init", "--registry", registry)
          assert.match((await invoke("add", "button")).stdout, /Import from @\/components\/ui\/button/)
          await invoke("add", "field")
          await invoke("add", "input")
          await invoke("add", "textarea")
          // Both app builds typecheck the installed files, including rewritten imports.
          for (const control of controls) await invoke("add", control)
          assert.match((await invoke("add", "container")).stdout, /Import from @\/components\/container/)
          await invoke("add", "status-badge")
          assert.ok(await readFile(join(cwd, "src/components/status-badge.tsx"), "utf8"))
          assert.match(await readFile(join(cwd, "src/components/ui/badge.tsx"), "utf8"), /function Badge/)
          assert.match((await invoke("add", "container")).stdout, /No changes/)
          assert.match((await invoke("add", "status-badge")).stdout, /No changes/)
          assert.match((await invoke("add", "input")).stdout, /No changes/)
          assert.match((await invoke("add", "textarea")).stdout, /No changes/)
          const installed = JSON.parse(await readFile(join(cwd, "package.json"), "utf8"))
          assert.equal(installed.dependencies["@base-ui/react"], "1.10.0")
          assert.equal(installed.dependencies.clsx, "2.1.1")
          assert.equal(installed.dependencies["tailwind-merge"], "3.3.1")
          const css = await readFile(join(cwd, cssFile), "utf8")
          await invoke("init", "--registry", registry)
          assert.match((await invoke("add", "button")).stdout, /No changes/)
          assert.match((await invoke("add", "field")).stdout, /No changes/)
          assert.equal(await readFile(join(cwd, cssFile), "utf8"), css)
          await assert.rejects(readFile(join(cwd, pm === "npm" ? "bun.lock" : "package-lock.json")), { code: "ENOENT" })
          await exec(pm, ["run", "build"], options)
          // Adopt an existing project with a custom theme, utility and component destination.
          const kitSource = next ? "./../components/kit" : "./components/kit"
          const customCss = css + `\n@source "${kitSource}";\n:root { --primary: #123456; }\n`
          await writeFile(join(cwd, cssFile), customCss)
          const customUtils = "// consumer utility\n" + await readFile(join(cwd, "src/lib/utils.ts"), "utf8")
          await writeFile(join(cwd, "src/lib/custom.ts"), customUtils)
          const prior = JSON.parse(await readFile(join(cwd, "components.json"), "utf8"))
          prior.aliases.ui = "@/components/zuno"
          prior.aliases.components = "@/components/kit"
          prior.aliases.utils = "@/lib/custom"
          prior.registries = { "@other": "https://example.com/{name}.json" }
          prior.custom = { keep: true }
          await writeFile(join(cwd, "components.json"), JSON.stringify(prior))
          installed.dependencies.clsx = "^2.1.1"
          await writeFile(join(cwd, "package.json"), JSON.stringify(installed))
          const packageBefore = await readFile(join(cwd, "package.json"), "utf8")
          // Existing compositions still import the original button after we change aliases.
          const customButton = "// consumer button\n" + await readFile(join(cwd, "src/components/ui/button.tsx"), "utf8")
          await writeFile(join(cwd, "src/components/ui/button.tsx"), customButton)
          await invoke("init", "--registry", registry)
          await invoke("add", "button")
          await invoke("add", "field")
          await invoke("add", "input")
          await invoke("add", "textarea")
          for (const control of controls) await invoke("add", control)
          assert.match(await readFile(join(cwd, "src/components/kit/code-block.tsx"), "utf8"), /@\/components\/kit\/copy-button/)
          assert.match(await readFile(join(cwd, "src/components/kit/dashboard-overview.tsx"), "utf8"), /@\/components\/kit\/stat-card/)
          assert.match(await readFile(join(cwd, "src/components/kit/async-combobox.tsx"), "utf8"), /@\/components\/zuno\/combobox/)
          assert.match(await readFile(join(cwd, "src/components/kit/tag-input.tsx"), "utf8"), /@\/lib\/custom/)
          const adopted = JSON.parse(await readFile(join(cwd, "components.json"), "utf8"))
          assert.deepEqual(adopted, { ...prior, registries: { ...prior.registries, "@zuno": registry } })
          assert.equal(await readFile(join(cwd, "src/lib/custom.ts"), "utf8"), customUtils)
          assert.equal(await readFile(join(cwd, "src/components/ui/button.tsx"), "utf8"), customButton)
          assert.equal(await readFile(join(cwd, "package.json"), "utf8"), packageBefore)
          const adoptedCss = await readFile(join(cwd, cssFile), "utf8")
          // This project already imports the preset, so the --zuno-* roles arrive through it and the
          // consumer's CSS is left byte-for-byte alone.
          assert.equal(adoptedCss, customCss)
          assert.match(await readFile(join(cwd, dirname(cssFile), "zuno-tokens.css"), "utf8"), /--zuno-destructive-solid:/)
          const adoptedConfig = await readFile(join(cwd, "components.json"), "utf8")
          await invoke("init")
          assert.equal(await readFile(join(cwd, "components.json"), "utf8"), adoptedConfig)
          assert.equal(await readFile(join(cwd, cssFile), "utf8"), adoptedCss)
          await assert.rejects(invoke("init", "--registry", "https://different.example/{name}.json"), /Registry conflict/)
          assert.equal(await readFile(join(cwd, "components.json"), "utf8"), adoptedConfig)
          installed.dependencies.clsx = "^1.0.0"
          await writeFile(join(cwd, "package.json"), JSON.stringify(installed))
          await assert.rejects(invoke("init"), /Check the clsx version/)
          assert.equal(await readFile(join(cwd, cssFile), "utf8"), adoptedCss)
          await writeFile(join(cwd, "package.json"), packageBefore)
          const demo = await readFile(join(cwd, "src/demo.tsx"), "utf8")
          await writeFile(join(cwd, "src/demo.tsx"), demo.replaceAll("@/components/ui/", "@/components/zuno/"))
          await exec(pm, ["run", "build"], options)
          console.log(`Build verified: ${cwd}`)
        } catch (error) {
          throw new Error(`${framework}/${pm}: ${error.message}\n${error.stdout ?? ""}\n${error.stderr ?? ""}`, { cause: error })
        }
      })
    }
  }
  await t.test("every published entry installs through the packed CLI", { timeout: 180000 }, async () => {
    // The CLI validates each manifest it fetches, so adding the whole catalog covers dependency
    // declarations, transitive @zuno/* resolution and file paths in one pass.
    const cwd = join(temp, "all-entries")
    await mkdir(join(cwd, "src"), { recursive: true })
    // Declaring these with satisfying versions keeps the manager out of the loop. With no node_modules the
    // declared ranges decide: newer compatible ranges (as in a hoisted monorepo) must be accepted.
    await writeFile(join(cwd, "package.json"), JSON.stringify({ name: "zuno-entries", private: true,
      dependencies: { react: "19.2.8", "react-dom": "19.2.8", "@base-ui/react": "1.10.0", clsx: "^2.1.1", "tailwind-merge": "^3.6.0" },
      devDependencies: { vite: "8.2.2", tailwindcss: "4.3.3" } }))
    await writeFile(join(cwd, "tsconfig.json"), '{"compilerOptions":{"paths":{"@/*":["./src/*"]}}}')
    await writeFile(join(cwd, "src/index.css"), '@import "tailwindcss";\n')
    const invoke = (...args) => exec("node", [cli, ...args, "--cwd", cwd, "--pm", "npm"], { timeout: 60000, maxBuffer: 4 * 1024 * 1024 })
    await invoke("init", "--registry", registry)
    const compat = JSON.parse(await readFile("compatibility.json", "utf8"))
    for (const { name } of [...compat.official, ...compat.own, ...compat.blocks]) {
      await invoke("add", name)
      assert.ok(requested.includes(`/r/${name}.json`), `${name}: the CLI never requested its manifest`)
    }
    assert.match(await readFile(join(cwd, "src/components/ui/icon.tsx"), "utf8"), /export function Icon/)
    assert.match(await readFile(join(cwd, "src/components/status-badge.tsx"), "utf8"), /export function StatusBadge/)
  })
  await t.test("diff previews and update protects local edits and legacy installs", async () => {
    const cwd = join(temp, "updates")
    await mkdir(join(cwd, "src"), { recursive: true })
    await writeFile(join(cwd, "package.json"), JSON.stringify({ name: "zuno-updates", private: true,
      dependencies: { react: "19.2.8", vite: "8.2.2", tailwindcss: "4.3.3", "@base-ui/react": "1.10.0", clsx: "2.1.1", "tailwind-merge": "3.3.1" } }))
    await writeFile(join(cwd, "tsconfig.json"), '{"compilerOptions":{"paths":{"@/*":["./src/*"]}}}')
    await writeFile(join(cwd, "src/index.css"), '@import "tailwindcss";\n')
    const invoke = (...args) => exec("node", [cli, ...args, "--cwd", cwd, "--pm", "npm"])
    await invoke("init", "--registry", registry)
    await invoke("add", "button")
    const buttonPath = join(cwd, "src/components/ui/button.tsx")
    const lockPath = join(cwd, "zuno.lock.json")
    const original = await readFile(buttonPath, "utf8")
    const manifest = JSON.parse(await readFile("apps/docs/public/r/button.json", "utf8"))
    manifest.files[0].content = manifest.files[0].content.replace("hover:bg-primary/90", "hover:bg-primary/80")
    assert.notEqual(manifest.files[0].content, original)
    overrides.set("button", manifest)
    const lockBefore = await readFile(lockPath, "utf8")
    const cssPath = join(cwd, "src/index.css")
    await writeFile(cssPath, '@import "tailwindcss";\n')
    const cssBefore = await readFile(cssPath, "utf8")
    const packagePath = join(cwd, "package.json")
    const packageBefore = await readFile(packagePath, "utf8")
    const packageWithoutClsx = JSON.parse(packageBefore)
    delete packageWithoutClsx.dependencies.clsx
    await writeFile(packagePath, JSON.stringify(packageWithoutClsx))
    const preview = await invoke("diff", "button")
    assert.match(preview.stdout, /Would install: clsx@2\.1\.1/)
    assert.equal(await readFile(packagePath, "utf8"), JSON.stringify(packageWithoutClsx))
    await writeFile(packagePath, packageBefore)
    assert.match(preview.stdout, /update available: src\/components\/ui\/button\.tsx/)
    assert.match(preview.stdout, /--- src\/components\/ui\/button\.tsx/)
    assert.equal(await readFile(buttonPath, "utf8"), original)
    assert.equal(await readFile(lockPath, "utf8"), lockBefore)
    assert.equal(await readFile(join(cwd, "src/index.css"), "utf8"), cssBefore)
    await invoke("update", "button")
    assert.match(await readFile(buttonPath, "utf8"), /hover:bg-primary\/80/)
    assert.notEqual(await readFile(lockPath, "utf8"), lockBefore)
    assert.equal(await readFile(cssPath, "utf8"), cssBefore)
    assert.match((await invoke("diff", "button")).stdout, /No updates available/)
    const updated = await readFile(buttonPath, "utf8")
    await unlink(buttonPath)
    await assert.rejects(invoke("update", "button"), /Locally deleted/)
    await writeFile(buttonPath, updated)
    const customized = updated + "// local edit\n"
    await writeFile(buttonPath, customized)
    manifest.files[0].content = manifest.files[0].content.replace("hover:bg-primary/80", "hover:bg-primary/70")
    manifest.files.push({ path: "registry/ui/button-extra.tsx", type: "registry:ui", content: "export const extra = true\n" })
    assert.match((await invoke("diff", "button")).stdout, /local edits:/)
    await assert.rejects(invoke("update", "button"), /Locally modified/)
    assert.equal(await readFile(buttonPath, "utf8"), customized)
    await assert.rejects(readFile(join(cwd, "src/components/ui/button-extra.tsx")), { code: "ENOENT" })
    await unlink(lockPath)
    await writeFile(buttonPath, original)
    assert.match((await invoke("diff", "button")).stdout, /no baseline:/)
    await assert.rejects(invoke("update", "button"), /No baseline/)
    assert.equal(await readFile(buttonPath, "utf8"), original)
    await writeFile(buttonPath, manifest.files[0].content)
    await invoke("add", "button")
    assert.match(await readFile(lockPath, "utf8"), /src\/components\/ui\/button\.tsx/)
    assert.match((await invoke("diff", "button")).stdout, /No updates available/)
    overrides.delete("button")
  })
  const run = (runtime, ...args) => exec(runtime, [cli, ...args, "--cwd", project, "--pm", "npm"], { timeout: 120000 })
  await run("node", "init", "--registry", registry)
  await run("node", "add", "button")
  await run("bun", "add", "field")
  assert.match(await readFile(join(project, "src/components/ui/button.tsx"), "utf8"), /@base-ui\/react\/button/)
  assert.match(await readFile(join(project, "src/components/ui/field.tsx"), "utf8"), /@base-ui\/react\/field/)
  const css = await readFile(join(project, "src/index.css"), "utf8")
  assert.match(css, /@source "\.\/components";/)
  await run("bun", "init", "--registry", registry)
  assert.equal(await readFile(join(project, "src/index.css"), "utf8"), css)
  assert.match((await run("bun", "add", "button")).stdout, /No changes/)
  await assert.rejects(run("node", "add", "missing"), /Registry 404/)
  await assert.rejects(run("node", "add", "escape"), /Unsupported manifest path/)
  await assert.rejects(run("node", "update", "mismatch"), /Manifest path\/type mismatch/)
  await assert.rejects(run("node", "add", "cycle"), /Circular dependency/)
  const button = join(project, "src/components/ui/button.tsx")
  await writeFile(button, "// user customization\n")
  await assert.rejects(run("node", "add", "button"), /Conflict: .*aliases\.ui/)
  assert.equal(await readFile(button, "utf8"), "// user customization\n")
  const outside = join(temp, "external")
  await mkdir(outside)
  await symlink(outside, join(project, "linked"))
  const config = JSON.parse(await readFile(join(project, "components.json"), "utf8"))
  config.aliases.ui = "@/../linked"
  await writeFile(join(project, "components.json"), JSON.stringify(config))
  await assert.rejects(run("bun", "add", "button"), /symbolic link/)
  assert.ok(requested.every(path => path.startsWith("/r/")))
  await t.test("existing imported theme without components.json is preserved", async () => {
    const cwd = join(temp, "imported-theme")
    await mkdir(join(cwd, "src"), { recursive: true })
    await writeFile(join(cwd, "package.json"), await readFile(join(project, "package.json")))
    await writeFile(join(cwd, "tsconfig.json"), '{"compilerOptions":{"paths":{"@/*":["./src/*"]}}}')
    const original = '@import "tailwindcss";\n@import "./brand.css";\n'
    await writeFile(join(cwd, "src/index.css"), original)
    await writeFile(join(cwd, "src/brand.css"), ':root { --primary: #123456; }')
    const invoke = (...args) => exec("node", [cli, ...args, "--cwd", cwd, "--pm", "npm"])
    await invoke("init", "--registry", registry)
    assert.equal(await readFile(join(cwd, "src/brand.css"), "utf8"), ':root { --primary: #123456; }')
    const imported = await readFile(join(cwd, "src/index.css"), "utf8")
    // The consumer's own CSS survives untouched: ZUNO only prepends the roles its components read.
    assert.equal(imported, '@import "./zuno-tokens.css";\n' + original + '\n@source "./components";\n')
    // The whole preset stays out; only the complementary roles a component reads are added.
    await assert.rejects(readFile(join(cwd, "src/zuno.css")), { code: "ENOENT" })
    assert.match(await readFile(join(cwd, "src/zuno-tokens.css"), "utf8"), /--zuno-error-surface:/)
    const before = await readFile(join(cwd, "components.json"), "utf8")
    await invoke("init")
    assert.equal(await readFile(join(cwd, "components.json"), "utf8"), before)
    assert.equal(await readFile(join(cwd, "src/index.css"), "utf8"), imported)
  })
  console.log(`Consumer verified at ${project}`)
})
