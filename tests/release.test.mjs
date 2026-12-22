import { test } from "node:test"
import assert from "node:assert/strict"
import { execFile } from "node:child_process"
import { promisify } from "node:util"
import { copyFile, mkdir, mkdtemp, readFile, rm, symlink, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import { dirname, join, resolve } from "node:path"

const exec = promisify(execFile)
const changeset = resolve("node_modules/.bin/changeset")
const privatePackages = ["apps/docs", "packages/showcase", "fixtures/next-app", "fixtures/react-vite"]

for (const tag of ["alpha", "beta"]) {
  test(`Changesets promotes ${tag} to 0.1.0 without touching private packages`, async t => {
    const cwd = await mkdtemp(join(tmpdir(), "zuno-release-"))
    t.after(() => rm(cwd, { recursive: true, force: true }))
    const run = (command, ...args) => exec(command, args, { cwd })
    const read = path => readFile(join(cwd, path), "utf8")
    const write = (path, content) => writeFile(join(cwd, path), content)
    for (const file of ["package.json", "bun.lock", ".changeset/config.json", "packages/cli/package.json", ...privatePackages.map(dir => dir + "/package.json")]) {
      await mkdir(dirname(join(cwd, file)), { recursive: true })
      await copyFile(file, join(cwd, file))
    }
    await symlink(resolve("node_modules"), join(cwd, "node_modules"), "dir")
    const pkg = JSON.parse(await read("packages/cli/package.json"))
    pkg.version = "0.1.0-alpha.6"
    await write("packages/cli/package.json", JSON.stringify(pkg, null, 2) + "\n")
    await run("git", "init", "--quiet", "-b", "main")
    await run(changeset, "pre", "enter", "alpha")
    await write(".changeset/update.md", '---\n"zunoui": patch\n---\n\nBundle the catalog.\n')
    await run("git", "add", ".changeset", "packages", "apps", "fixtures", "package.json")
    await run("git", "-c", "user.name=Zuno", "-c", "user.email=test@example.com", "-c", "commit.gpgsign=false", "commit", "-qm", "Test release")
    const version = async expected => {
      await run(changeset, "version")
      await run("node", resolve("scripts/prune-changesets.mjs"))
      await assert.rejects(read(".changeset/pre"), { code: "ENOENT" })
      assert.equal(JSON.parse(await read("packages/cli/package.json")).version, expected)
      const status = await run("git", "status", "--porcelain", "--", ...privatePackages)
      assert.equal(status.stdout, "")
    }
    await version("0.1.0-alpha.7")
    if (tag === "beta") {
      await run(changeset, "pre", "exit")
      await run(changeset, "pre", "enter", "beta")
      // Changesets increments the numeric suffix even when the tag changes.
      await run("npm", "pkg", "set", "version=0.1.0-beta.0", "--workspace", "zunoui")
      await write(".changeset/beta.md", '---\n"zunoui": patch\n---\n\nTest the beta.\n')
      await version("0.1.0-beta.1")
    }
    await run(changeset, "pre", "exit")
    await write(".changeset/release.md", '---\n"zunoui": patch\n---\n\nRelease the catalog.\n')
    await version("0.1.0")
    assert.match(await read("packages/cli/CHANGELOG.md"), /## 0\.1\.0\n[\s\S]*Release the catalog\./)
    await assert.rejects(read(".changeset/pre.json"), { code: "ENOENT" })
    await assert.rejects(read(".changeset/release.md"), { code: "ENOENT" })
  })
}
