import { readFile, mkdir, writeFile } from "node:fs/promises"

const root = new URL("../", import.meta.url)
const registry = JSON.parse(await readFile(new URL("registry.json", root), "utf8"))
const entries = await Promise.all(registry.items.map(async item => {
  const files = await Promise.all(item.files.map(async file => ({
    ...file, content: await readFile(new URL(file.path, root), "utf8")
  })))
  return { $schema: "https://ui.shadcn.com/schema/registry-item.json", ...item, files }
}))

if (process.argv.includes("--cli")) {
  const dist = new URL("packages/cli/dist/", root)
  await mkdir(dist, { recursive: true })
  await writeFile(new URL("registry.json", dist), JSON.stringify(entries))
} else {
  const dir = new URL("apps/docs/public/r/", root)
  await mkdir(dir, { recursive: true })
  for (const item of entries) {
    await writeFile(new URL(item.name + ".json", dir), JSON.stringify(item, null, 2))
  }
  await writeFile(new URL("registry.json", dir), JSON.stringify(registry, null, 2))
}
console.log("Registry built: " + entries.length + " entries")
