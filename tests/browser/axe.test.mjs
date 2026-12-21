import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { test } from "node:test"
import { fileURLToPath } from "node:url"

// Exercise the catalog process itself. Each page produces only one kind of finding.
const catalog = fileURLToPath(new URL("./catalog.mjs", import.meta.url))
for (const [type, id, markup] of [
  ["violation", "button-name", "<button></button>"],
  ["incomplete", "aria-required-children", '<div role="listbox" aria-label="Cities"></div>'],
]) {
  test(`axe ${type} fails the catalog on its own`, async t => {
    const cwd = await mkdtemp(join(tmpdir(), "zuno-axe-"))
    t.after(() => rm(cwd, { recursive: true, force: true }))
    const pages = join(cwd, "apps/docs/out/components")
    await mkdir(pages, { recursive: true })
    await writeFile(join(cwd, "compatibility.json"), JSON.stringify({ official: [{ name: "example" }], own: [] }))
    await writeFile(join(pages, "example.html"), `<!doctype html>
      <html lang="en"><head><title>Example</title></head><body><main><h1>Example</h1>
      <section id="preview"><div class="docs-demo-content">${markup}</div></section>
      <section id="properties"><table><tr><td>Name</td></tr></table></section>
      </main></body></html>`)
    const result = spawnSync(process.execPath, [catalog, "--review"], { cwd, encoding: "utf8" })
    assert.equal(result.status, 1, result.stdout + result.stderr)
    const failures = JSON.parse(result.stderr)
    assert.ok(failures.length > 0)
    for (const finding of failures) assert.deepEqual([finding.type, finding.id], [type, id])
  })
}
