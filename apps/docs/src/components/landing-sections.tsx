import Link from "next/link"
import { CopyButton } from "@zuno/showcase"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { LandingAsciiField } from "./landing-ascii-field"
import { Logo } from "./logo"
import { arrowRight, arrowUpRight } from "./landing-icons"
import { QuickStart, ThemeLab } from "./landing-demos"

const repo = "https://github.com/zuno-ui/zuno"

// Monochrome masks from Simple Icons (React, Tailwind CSS, TypeScript) and base-ui.com.
const stack = [
  ["React", "react", "https://react.dev"],
  ["Base UI", "base-ui", "https://base-ui.com"],
  ["Tailwind CSS", "tailwindcss", "https://tailwindcss.com"],
  ["TypeScript", "typescript", "https://www.typescriptlang.org"],
]

const questions = [
  ["How does Zuno UI work?", "The CLI copies the components you choose into your React project. You can read, edit and commit those files alongside the rest of your code."],
  ["What dependencies do I need?", "Start with Node.js 22 or later, React with Next.js or Vite, TypeScript and Tailwind CSS v4. Configure the @/* alias for your source folder. The CLI installs dependencies such as @base-ui/react, clsx and tailwind-merge as needed."],
  ["Can I use my own design system?", "Yes. Keep your existing theme during setup or use Create to choose colors, typography and corner radii. You can also edit individual components directly."],
  ["How does Zuno UI support accessibility?", "Interactive components use Base UI primitives for keyboard navigation and focus management. Each component guide explains what to check in your app, including labels and keyboard behavior."],
  ["Can I use Zuno UI in commercial projects?", <>Yes. The <a href={repo + "/blob/main/LICENSE"}>MIT license</a> allows commercial use and modification. Include the copyright and license notice when distributing copies or substantial portions of the software.</>],
  ["What does alpha mean for my project?", <>APIs, components and configuration may change before version 1.0. Your local files stay in your project. You can <Link href="/docs#updates">review changes</Link> before applying updates.</>],
] as const

const groups = [
  ["Product", [["Components", "/components"], ["Create", "/create"], ["Playground", "#landing-components"]]],
  ["Resources", [["Documentation", "/docs"], ["Installation", "/docs#install"], ["CLI changelog", repo + "/blob/main/packages/cli/CHANGELOG.md"]]],
  ["Community", [["GitHub", repo], ["Issues", repo + "/issues"], ["Contributing", repo + "/blob/main/CONTRIBUTING.md"]]],
] as const

function Principles() {
  return <section className="principles" aria-label="Zuno UI principles">
    <article>
      <div className="part-art" aria-hidden="true">
        <svg className="part-sketch source-sketch" viewBox="0 0 240 160" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="40" y="26" width="160" height="108" rx="9" />
          <path d="M40 50h160M54 38h2m7 0h2m7 0h2" />
          <path d="m96 76-18 15 18 15m36-30 18 15-18 15m-12-37-12 44" strokeWidth="2.5" />
          <path d="M157 108h15" stroke="var(--signal)" strokeWidth="3" />
        </svg>
      </div>
      <h3>Own your code.</h3>
      <p>Each component lives in your repository. Read the source, change the behavior and review every update.</p>
    </article>
    <article>
      <div className="part-art" aria-hidden="true">
        <svg className="part-sketch swatch-sketch" viewBox="0 0 240 160" fill="var(--background)" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <rect x="29" y="54" width="74" height="74" rx="8" transform="rotate(-20 66 91)" />
          <rect x="137" y="54" width="74" height="74" rx="24" transform="rotate(20 174 91)" />
          <g>
            <rect x="80" y="30" width="80" height="80" rx="14" />
            <path d="M96 56h48m-48 28h48" />
            <circle cx="112" cy="56" r="6" />
            <circle cx="132" cy="84" r="6" fill="var(--signal)" stroke="var(--signal)" />
          </g>
        </svg>
      </div>
      <h3>Make it yours.</h3>
      <p>Set colors, type and spacing with shared tokens. Fine-tune a single component when it needs a different look.</p>
    </article>
    <article>
      <div className="part-art" aria-hidden="true">
        <svg className="part-sketch build-sketch" viewBox="0 0 240 160" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <rect x="51" y="98" width="40" height="40" rx="7" />
          <rect x="100" y="98" width="40" height="40" rx="7" />
          <rect x="149" y="98" width="40" height="40" rx="7" />
          <rect x="100" y="49" width="40" height="40" rx="7" />
          <rect x="149" y="49" width="40" height="40" rx="7" />
          <g>
            <rect x="149" y="0" width="40" height="40" rx="7" />
            <path d="M161 20h16m-8-8v16" stroke="var(--signal)" strokeWidth="3" />
          </g>
        </svg>
      </div>
      <h3>Build at your pace.</h3>
      <p>Start with a button. Add fields, dialogs and navigation as your interface grows.</p>
    </article>
  </section>
}

export function LandingSections() {
  return <div className="landing-sections">
    <div className="landing-stack" role="group" aria-label="Built with">
      {stack.map(([name, mark, href]) => <a key={name} href={href}>
        <span className={mark} aria-hidden="true" style={{ maskImage: `url(/technologies/${mark}.svg)` }} />{name}
      </a>)}
    </div>
    <QuickStart />
    <Principles />
    <ThemeLab />
    <section className="section-pair questions" aria-labelledby="questions-title">
      <h2 id="questions-title">Frequently asked<br /> questions.</h2>
      <Accordion>
        {questions.map(([question, answer]) => <AccordionItem key={question}>
          <AccordionTrigger>{question}<span aria-hidden="true" /></AccordionTrigger>
          <AccordionContent>{answer}</AccordionContent>
        </AccordionItem>)}
      </Accordion>
    </section>
    <div className="closing-divider" aria-hidden="true" />
    <section className="closing" aria-labelledby="closing-title">
      <LandingAsciiField />
      <h2 id="closing-title">Ready to build<span>.</span></h2>
      <p>Start with one component. Make it yours.</p>
      <div className="landing-actions">
        <Button className="landing-primary-button" size="lg" render={<Link href="/docs" />}>Get started {arrowRight}</Button>
        <div className="landing-install">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m3 5 7 7-7 7m10 0h9" /></svg>
          <code>npx zunoui@latest init</code>
          <CopyButton text="npx zunoui@latest init" label="Copy setup command" iconOnly />
        </div>
      </div>
    </section>
    <div className="closing-divider" aria-hidden="true" />
    <footer className="landing-footer">
      <div className="footer-directory">
        <div className="footer-identity">
          <a href="#main" className="showcase-brand" aria-label="Zuno UI, back to top">
            <Logo size={32} /><span className="docs-wordmark">Zuno <span>UI</span></span>
          </a>
          <p>Open-source React components.<br />Built with Base UI and Tailwind CSS.</p>
        </div>
        {groups.map(([group, links]) => <nav key={group} aria-label={group}>
          <h3>{group}</h3>
          {links.map(([label, href]) => href.startsWith("/")
            ? <Link href={href} key={href}>{label}</Link>
            : <a href={href} key={href}>{label}{href.startsWith("https://") && arrowUpRight}</a>
          )}
        </nav>)}
      </div>
      <div className="footer-base">
        <span>© {new Date().getFullYear()} Zuno UI</span>
        <a href={repo + "/blob/main/LICENSE"}>MIT License</a>
        <a className="footer-top" href="#main" aria-label="Back to top">
          <span>Back to top</span>{arrowRight}
        </a>
      </div>
    </footer>
  </div>
}
