"use client"

import { useEffect, useState, type CSSProperties } from "react"
import Link from "next/link"
import { CodeBlock } from "@zuno/showcase"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsList, TabsPanel, TabsTab } from "@/components/ui/tabs"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { builderFonts, builderRadii, buildPreset, defaultBuilderConfig, presets, type BuilderConfig } from "@/lib/presets"
import { arrowUpRight } from "./landing-icons"

const customSwitch = "data-[checked]:bg-[#ff4900]"
const switchExample = (custom: boolean) => `import { Switch } from "@/components/ui/switch"

export const Updates = () => (
  <label className="flex items-center gap-3">
    Email updates <Switch defaultChecked${custom ? ` className="${customSwitch}"` : ""} />
  </label>
)`

const samples = [
  { tab: "Install", filename: "Terminal", language: "bash", code: "npx zunoui@latest init\nnpx zunoui@latest add switch" },
  { tab: "Use", filename: "updates.tsx", language: "tsx", code: switchExample(false) },
  { tab: "Customize", filename: "updates.tsx", language: "tsx", code: switchExample(true) },
]

export function QuickStart() {
  const [tab, setTab] = useState("Install")
  return <section id="landing-code" className="section-pair quick-start" aria-labelledby="quick-title">
    <div className="section-copy">
      <p className="section-tag">Quick start</p>
      <h2 id="quick-title">From install<br /> to interface.</h2>
      <p>Copy a component into your project and make it yours.</p>
      <Link className="guide-link" href="/docs">Read documentation {arrowUpRight}</Link>
    </div>
    <div className="quick-demo">
      <Tabs variant="underline" value={tab} onValueChange={value => setTab(String(value))}>
        <TabsList aria-label="Getting started examples">
          {samples.map(({ tab }) => <TabsTab key={tab} value={tab}>{tab}</TabsTab>)}
        </TabsList>
        {samples.map(({ tab, ...sample }) => <TabsPanel key={tab} value={tab}><CodeBlock {...sample} /></TabsPanel>)}
      </Tabs>
      <div className="quick-preview">
        <label>Email updates
          <Switch key={tab} defaultChecked className={tab === "Customize" ? customSwitch : undefined} />
        </label>
      </div>
    </div>
  </section>
}

const colors = presets.filter(p => ["neutral", "zuno", "supabase", "github", "stripe", "raycast"].includes(p.id))
const fonts = [
  { value: "inter", label: "Inter" },
  { value: "system", label: "System" },
  { value: "mono", label: "Geist Mono" },
] as const
const radii = builderRadii.filter(value => value !== "default").map(value => ({ value, label: parseFloat(value) * 16 + " px" }))

function Preferences({ config }: { config: BuilderConfig }) {
  const [saved, setSaved] = useState(false)
  const preset = buildPreset(config)
  const variables = Object.fromEntries(Object.entries(preset[config.mode]).map(([key, value]) => ["--" + key, value]))
  const style = {
    ...variables,
    "--background": `var(--surface-${config.mode})`,
    "--radius": preset.radius,
    fontFamily: builderFonts[config.font],
    colorScheme: config.mode,
  } as CSSProperties
  return <div className="theme-preview" style={style}>
    <div className="preference-card">
      <div className="preference-title">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d="M18 9a6 6 0 0 0-12 0c0 5-2 5-2 8h16c0-3-2-3-2-8ZM10 20a2.3 2.3 0 0 0 4 0" />
        </svg>
        <h3>Notifications</h3>
      </div>
      <p>Choose which project updates you receive.</p>
      {["New comments", "Weekly digest"].map((name, index) => <label key={name}>{name}
        <Switch defaultChecked={index === 0} onCheckedChange={() => setSaved(false)} />
      </label>)}
      <Button disabled={saved} onClick={() => setSaved(true)}>{saved ? "Saved in preview" : "Save preferences"}</Button>
    </div>
  </div>
}

export function ThemeLab() {
  const [config, setConfig] = useState<BuilderConfig>({ ...defaultBuilderConfig, preset: "zuno", base: "zinc", mode: "light", radius: "0.5rem" })
  useEffect(() => {
    const root = document.documentElement
    const system = window.matchMedia("(prefers-color-scheme: dark)")
    // Keep local edits until the effective page theme actually changes.
    let pageMode: BuilderConfig["mode"] | undefined
    const sync = () => {
      const mode = getComputedStyle(root).colorScheme === "dark" ? "dark" : "light"
      if (pageMode === mode) return
      pageMode = mode
      setConfig(current => current.mode === mode ? current : { ...current, mode })
    }
    const observer = new MutationObserver(sync)
    observer.observe(root, { attributes: true, attributeFilter: ["class"] })
    system.addEventListener("change", sync)
    sync()
    return () => {
      observer.disconnect()
      system.removeEventListener("change", sync)
    }
  }, [])
  const query = new URLSearchParams(config)
  return <section className="section-pair theme-lab" aria-labelledby="theme-title">
    <div className="section-copy">
      <p className="section-tag">Theme builder</p>
      <h2 id="theme-title">Your style.<br /> Your system.</h2>
      <p>Choose colors, a font and a corner radius. Open Create to keep editing or export your theme.</p>
      <Button className="open-create" render={<Link href={`/create?${query}`}/>}>Open Create {arrowUpRight}</Button>
    </div>
    <div className="theme-demo">
      <div className="theme-controls">
        <div>
          <span id="palette-title">Color</span>
          <ToggleGroup aria-labelledby="palette-title" value={[config.preset]} onValueChange={([preset]) => {
            if (preset) setConfig({ ...config, preset })
          }}>
            {colors.map(p => <ToggleGroupItem key={p.id} value={p.id} aria-label={p.name} title={p.name}>
              <span style={{ background: p[config.mode].primary }} />
            </ToggleGroupItem>)}
          </ToggleGroup>
        </div>
        <div>
          <label htmlFor="lab-font">Font</label>
          <Select items={fonts} value={config.font} onValueChange={font => { if (font) setConfig({ ...config, font }) }}>
            <SelectTrigger id="lab-font"><SelectValue /></SelectTrigger>
            <SelectContent>{fonts.map(f => <SelectItem key={f.value} value={f.value}>{f.label}</SelectItem>)}</SelectContent>
          </Select>
        </div>
        <div>
          <label htmlFor="lab-radius">Radius</label>
          <Select items={radii} value={config.radius} onValueChange={radius => { if (radius) setConfig({ ...config, radius }) }}>
            <SelectTrigger id="lab-radius"><SelectValue /></SelectTrigger>
            <SelectContent>{radii.map(r => <SelectItem key={r.value} value={r.value}>{r.label}</SelectItem>)}</SelectContent>
          </Select>
        </div>
        <label>Dark mode
          <Switch checked={config.mode === "dark"} onCheckedChange={dark => {
            setConfig(current => ({ ...current, mode: dark ? "dark" : "light" }))
          }} />
        </label>
      </div>
      <Preferences config={config} />
    </div>
  </section>
}
