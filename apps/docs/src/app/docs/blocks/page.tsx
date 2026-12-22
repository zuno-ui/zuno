import { readFile } from "node:fs/promises"
import Link from "next/link"
import { GuideDemo } from "../guide-demo"
import { Workspace } from "./app-shell"
import { Overview } from "./dashboard-overview"

export const metadata = { title: "Blocks" }

export default async function Blocks() {
  const source = (name: string) => readFile("src/app/docs/blocks/" + name + ".tsx", "utf8")
  return (
    <article className="max-w-[800px]">
      <header className="docs-guide">
        <div className="docs-breadcrumb"><Link href="/docs">Documentation</Link> / Blocks</div>
        <h1 className="showcase-title">Blocks</h1>
        <p>Install a layout with its Zuno components. The CLI copies each block to your components folder. Adapt the example data, links and actions to your app.</p>
      </header>
      <section id="app-shell" className="scroll-mt-24">
        <div className="docs-guide">
          <h2>App Shell</h2>
          <p>Pass a brand, navigation links and the current URL. The sidebar becomes a menu in narrow containers. Put your page content inside the shell and use the optional actions slot for account controls.</p>
        </div>
        <GuideDemo title="App Shell" source={await source("app-shell")} filename="workspace.tsx"
          command={"npx zunoui@beta add app-shell\n# Optional badge used in this example\nnpx zunoui@beta add badge"}>
          <Workspace />
        </GuideDemo>
      </section>
      <section id="dashboard-overview" className="scroll-mt-24">
        <div className="docs-guide">
          <h2>Dashboard Overview</h2>
          <p>Compare metrics for one period and show recent events in order. Supply formatted values, unique metric labels and stable event IDs. Set emptyMetrics and emptyActivity to customize the two empty states.</p>
        </div>
        <GuideDemo title="Dashboard Overview" source={await source("dashboard-overview")} filename="overview.tsx"
          command={"npx zunoui@beta add dashboard-overview\n# Optional toggle used in this example\nnpx zunoui@beta add toggle"}>
          <Overview />
        </GuideDemo>
      </section>
    </article>
  )
}
