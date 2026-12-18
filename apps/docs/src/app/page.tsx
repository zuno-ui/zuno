import type { Metadata } from "next"
import Link from "next/link"
import { CopyButton } from "@zuno/showcase"
import { Button } from "@/components/ui/button"
import { arrowRight } from "@/components/landing-icons"
import { LandingConsole } from "@/components/landing-console"
import { LandingSections } from "@/components/landing-sections"
import "@fontsource/poppins/latin-700.css"
import "./landing.css"
import "./landing-sections.css"

const socialImage = {
  url: "/og-image.png",
  type: "image/png",
  width: 1200,
  height: 630,
  alt: "Zuno UI. Build with intent. Make it yours. Editable React components.",
}

export const metadata: Metadata = {
  metadataBase: new URL("https://zunoui.dev"),
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Zuno UI",
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    images: [socialImage],
  },
}

export default function Home() {
  return <>
    <LandingConsole>
      <div className="landing-hero-copy">
        <p className="landing-release">React component library</p>
        <h1 id="landing-title">Your UI.<br />Your code<span>.</span></h1>
        <p className="landing-intro">Accessible React components you can copy, customize, and keep in your codebase.</p>
        <div className="landing-actions">
          <Button className="landing-primary-button" size="lg" render={<Link href="/components" />}>
            Explore components {arrowRight}
          </Button>
          <div className="landing-install">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m3 5 7 7-7 7m10 0h9" /></svg>
            <code>npx zunoui@latest init</code>
            <CopyButton text="npx zunoui@latest init" label="Copy install command" iconOnly />
          </div>
        </div>
      </div>
    </LandingConsole>
    <LandingSections />
  </>
}
