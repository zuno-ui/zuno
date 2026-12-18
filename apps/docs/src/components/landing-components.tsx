"use client"

import Link from "next/link"
import { arrowUpRight, plus } from "./landing-icons"
import { useState } from "react"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"

type PlaygroundProps = {
  level: number
  onLevel: (value: number) => void
  grid: boolean
  onGrid: (value: boolean) => void
}

// Sample portraits from randomuser.me/api/portraits (men/32, women/44, women/68).
const portraits = [[32, "JR"], [44, "AM"], [68, "SK"]] as const

export function LandingComponents({ level, onLevel, grid, onGrid }: PlaygroundProps) {
  const [items, setItems] = useState(0)
  const examples = {
    Button: <Button className="play-add" data-counted={items > 0} onClick={() => setItems(n => n + 1)}>
      {plus} Add item{items > 0 && ` (${items})`}
    </Button>,
    Switch: <>
      <Switch aria-label="Controller grid" checked={grid} onCheckedChange={onGrid} />
      <Switch aria-label="Secondary switch" />
    </>,
    Slider: <Slider className="play-slider" thumbLabels={["Controller slider"]} value={level} onValueChange={value => onLevel(Number(value))} />,
    Avatar: <div className="play-avatars">
      {portraits.map(([id, initials]) => <Avatar key={id}>
        <AvatarImage src={'/avatars/' + id + '.jpg'} alt="" />
        <AvatarFallback>{initials}</AvatarFallback>
      </Avatar>)}
      <Avatar>+4</Avatar>
    </div>,
  }

  return <section className="playground" id="landing-components" aria-labelledby="play-title">
    <div className="play-heading">
      <h2 id="play-title">Component playground</h2>
      <Button variant="link" render={<Link href="/components" />}>View all components {arrowUpRight}</Button>
    </div>
    <div className="play-grid">
      {Object.entries(examples).map(([name, demo]) => <div key={name} className="play-cell">
        <div className="play-demo">{demo}</div>
        <Button variant="link" render={<Link href={'/components/' + name.toLowerCase()} />}>{name}{arrowUpRight}</Button>
      </div>)}
    </div>
  </section>
}
