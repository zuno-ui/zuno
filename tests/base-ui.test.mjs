import { test } from "node:test"
import assert from "node:assert/strict"
import { execFile } from "node:child_process"
import { readFile } from "node:fs/promises"
import { promisify } from "node:util"

const exec = promisify(execFile)

test("registry declares the workspace Base UI version and all direct ZUNO imports", async () => {
  const { devDependencies } = JSON.parse(await readFile("package.json", "utf8"))
  const { items } = JSON.parse(await readFile("registry.json", "utf8"))
  const base = "@base-ui/react@" + devDependencies["@base-ui/react"]
  for (const item of items) {
    for (const file of item.files) {
      const source = await readFile(file.path, "utf8")
      if (source.includes('"@base-ui/react/')) {
        assert.ok(item.dependencies?.includes(base), item.name + " must declare " + base)
      }
      for (const [, helper] of source.matchAll(/from "\.\/(portal-focus|combobox-focus)"/g)) {
        assert.ok(item.files.some(f => f.path === "registry/ui/" + helper + ".ts"), item.name + " must ship " + helper)
      }
      for (const [, name] of source.matchAll(/from "@\/components\/(?:ui\/)?([^"]+)"/g)) {
        assert.ok(item.registryDependencies?.includes("@zuno/" + name), item.name + " requires " + name)
      }
    }
  }
})

test("form controls render accessible labels, masked passwords and named values before hydration", async () => {
  const { stdout } = await exec("bun", ["-e", `
    import { createElement } from "react"
    import { renderToStaticMarkup } from "react-dom/server"
    import { PasswordInput } from "./registry/components/password-input"
    import { TagInput } from "./registry/components/tag-input"
    import { NumberInput } from "./registry/components/number-input"
    const render = (component, props) => renderToStaticMarkup(createElement(component, props))
    console.log(JSON.stringify({
      password: render(PasswordInput, { id: "pw", disabled: true, type: "text" }),
      tags: render(TagInput, { label: "Topics", name: "topic", defaultValue: ["UI", "Forms"] }),
      seats: render(NumberInput, { "aria-label": "Seats", name: "seats", defaultValue: 4 }),
    }))
  `])
  const { password, tags, seats } = JSON.parse(stdout)
  assert.match(password, /<input[^>]+type="password"/)
  assert.match(password, /<button[^>]+ disabled=""/)
  assert.match(password, /aria-controls="pw"/)
  assert.match(password, /aria-pressed="false"/)
  assert.match(tags, /aria-label="Topics"/)
  for (const tag of ["UI", "Forms"]) {
    assert.ok(tags.includes('aria-label="Remove ' + tag + '"'))
    assert.ok(tags.includes('name="topic" value="' + tag + '"'))
  }
  assert.match(seats, /aria-label="Seats"/)
  assert.match(seats, /name="seats" value="4"/)
})
