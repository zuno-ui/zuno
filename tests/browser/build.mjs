import { createRequire } from "node:module"
import { resolve } from "node:path"

const require = createRequire(resolve("fixtures/react-vite/package.json"))
const { build } = await import(require.resolve("vite"))
const tailwind = (await import(require.resolve("@tailwindcss/vite"))).default

await build({
  root: import.meta.dirname,
  configFile: false,
  plugins: [tailwind()],
  resolve: { alias: {
    "tailwindcss": require.resolve("tailwindcss/index.css"),
    "@/components/ui": resolve("registry/ui"),
    "@/components": resolve("registry/components"),
    "@/lib": resolve("registry/lib"),
  } },
})
