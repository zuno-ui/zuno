import { readFile } from "node:fs/promises"
import Link from "next/link"
import { GuideDemo } from "../guide-demo"
import { EmailForm } from "./react-hook-form"
import { Notifications } from "./sonner"

export const metadata = { title: "Integrations" }

export default async function Integrations() {
  const source = (name: string) => readFile("src/app/docs/integrations/" + name + ".tsx", "utf8")
  return (
    <article className="max-w-[800px]">
      <header className="docs-guide">
        <div className="docs-breadcrumb"><Link href="/docs">Documentation</Link> / Integrations</div>
        <h1 className="showcase-title">Integrations</h1>
        <p>Use Zuno with the libraries already in your app. Each example is a standalone Client Component. Open Install for the commands, then copy the code into your project.</p>
      </header>
      <section id="react-hook-form" className="scroll-mt-24">
        <div className="docs-guide">
          <h2>React Hook Form</h2>
          <p>Register the native email control and pass validation errors to <Link href="/components/field">Field</Link>. Submit the form empty to check focus and error feedback. Replace the local success message with your submit handler.</p>
          <p>If your project uses the older Form wrapper, keep its provider and use <code>useFormContext</code> inside that form. Register each input once. Use Controller for controlled inputs.</p>
        </div>
        <GuideDemo title="React Hook Form" source={await source("react-hook-form")} filename="email-form.tsx"
          command={"npm install react-hook-form@7.94.0\nnpx zunoui@beta add field\nnpx zunoui@beta add button"}>
          <EmailForm />
        </GuideDemo>
      </section>
      <section id="sonner" className="scroll-mt-24">
        <div className="docs-guide">
          <h2>Sonner</h2>
          <p>Mount one Toaster near your app root and style it with the same surface, text and border tokens as your popovers. Switch themes while the notification is open. If you use <Link href="/components/toast">Zuno Toast</Link>, you can keep that provider instead.</p>
        </div>
        <GuideDemo title="Sonner" source={await source("sonner")} filename="notifications.tsx"
          command={"npm install sonner@2.0.8\nnpx zunoui@beta add button"}>
          <Notifications />
        </GuideDemo>
      </section>
    </article>
  )
}
