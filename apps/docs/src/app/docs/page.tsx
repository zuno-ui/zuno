import Link from "next/link"
import { CodeBlock } from "@zuno/showcase"
export const metadata = { title: "Getting started" }
export default function DocsPage() {
 return <article className="docs-guide">
  <div className="docs-breadcrumb">Documentation <span>/</span> Getting started</div>
  <div className="showcase-eyebrow"><span className="showcase-status-dot" />BETA</div>
  <h1 className="showcase-title">Start with the foundation.</h1>
  <p className="showcase-intro">Zuno UI ships editable React components built on Base UI. The <code>zunoui</code> CLI copies each component into your project, so the code is yours to change.</p>
  <h2 id="requirements">1. Requirements</h2>
  <p>Node.js 22 or later and a React project with Next.js or Vite, TypeScript and Tailwind CSS v4 already configured. The <code>@/*</code> alias must point to <code>./src/*</code> or <code>./*</code> in <code>tsconfig.json</code>. npm, Bun, pnpm and Yarn are supported.</p>
  <h2 id="install">2. Install</h2>
  <p>Use the opt-in beta from your project root. The latest tag stays on alpha until the stable release.</p>
  <CodeBlock language="bash" filename="Terminal" code={"npx zunoui@beta init\nnpx zunoui@beta add button"} />
  <p><code>init</code> writes <code>components.json</code>, the Zuno UI theme, a <code>cn</code> utility when needed, and <code>zuno.lock.json</code>. <code>add</code> copies a component and its dependencies. The CLI detects your package manager from the lockfile; if there are several, pass <code>--pm npm|bun|pnpm|yarn</code>.</p>
  <h2 id="use">3. Use your code</h2><CodeBlock filename="example.tsx" code={'import { Button } from "@/components/ui/button"\n\n<Button>Create project</Button>'} />
  <p>Components use <code>@base-ui/react</code> under the hood. To show a form&apos;s validation errors, compose Field inside <code>Form</code> from <code>@base-ui/react/form</code>; try it in the <Link href="/components/field">Field examples</Link>. Every component page lists its install command, dependencies, API and accessibility notes. Browse the <Link href="/components">gallery</Link>, install <Link href="/docs/blocks">blocks</Link> or try the <Link href="/docs/integrations">React Hook Form and Sonner integrations</Link>.</p>
  <h2 id="existing">Existing projects</h2>
  <p><code>init</code> keeps your theme, your <code>components.json</code> fields and other registries. It reuses your configured utility (it must export <code>cn</code>) and compatible installed dependencies, and never overwrites components you have modified. Existing themes must provide the semantic tokens the components read; they are not replaced or filled in automatically. Registry, path and version conflicts are reported before any file is written. Set <code>aliases.ui</code> to <code>@/components/zuno</code> to keep Zuno UI components in their own folder.</p>
  <h2 id="updates">Review component updates</h2>
  <CodeBlock language="bash" filename="Terminal" code={"npx zunoui@beta diff button\nnpx zunoui@beta update button"} />
  <p>Releases after <code>0.1.0-alpha.7</code> include the official catalog in the CLI. To keep the same source across installs, install an exact CLI version with <code>npm install -D -E zunoui@beta</code>, commit your package lockfile and run <code>npx zunoui</code> without a tag. Custom registries still fetch their own source.</p>
  <p><code>diff</code> compares your copy with the selected catalog without changing files. <code>update</code> replaces only files whose fingerprints in <code>zuno.lock.json</code> still match the local copy; commit that lockfile with your components. Locally edited files and copies installed before fingerprints existed require manual review. After merging a file to match the registry, run <code>add</code> to track it. Updating the npm CLI alone does not change copied components.</p>
  <h2 id="status">Beta status</h2>
  <p>The API, the available components and the configuration may change before <code>1.0.0</code>. The gallery remembers the light, dark or system theme; your project keeps control of its own theme integration. Found a bug or want a component? Open an issue on <a href="https://github.com/zuno-ui/zuno/issues" target="_blank" rel="noreferrer">GitHub</a>.</p>
 </article>
}
