"use client"

import { useRef, useState, type CSSProperties, type ReactNode } from "react"
import { LandingComponents } from "./landing-components"
import { arrowRight } from "./landing-icons"
import { Logo } from "./logo"
import "./device.css"

const finishes = [
  { name: "Zuno UI", color: "var(--signal)" },
  { name: "Cobalt", color: "#537aff" },
  { name: "Lime", color: "#b2df28" },
]

function DeviceDrawing() {
  return <svg className="device-drawing" viewBox="0 0 720 540" fill="none" aria-hidden="true">
    <defs>
      <pattern id="device-dots" width="18" height="18" patternUnits="userSpaceOnUse">
        <circle cx="9" cy="9" r="1.1" fill="currentColor" />
      </pattern>
      <radialGradient id="device-fade">
        <stop offset=".58" stopColor="white" />
        <stop offset="1" stopColor="white" stopOpacity="0" />
      </radialGradient>
      <mask id="device-field">
        <ellipse cx="360" cy="270" rx="430" ry="291" fill="url(#device-fade)" />
      </mask>
    </defs>
    <rect width="720" height="540" fill="url(#device-dots)" mask="url(#device-field)" opacity=".32" />
    <g stroke="currentColor" opacity=".48" strokeWidth="1.4">
      <path d="M20 45h14m-7-7v14M686 45h14m-7-7v14M20 495h14m-7-7v14M686 495h14m-7-7v14"/>
    </g>
    <g className="device-ticks">
      <ellipse cx="360" cy="270" rx="346" ry="225" stroke="currentColor" opacity=".2" />
      <ellipse cx="360" cy="270" rx="358" ry="237" stroke="currentColor" opacity=".32" strokeDasharray="1.5 9" strokeWidth="6" />
      <g fill="var(--finish)" stroke="var(--background)" strokeWidth="2">
        <circle cx="687" cy="197" r="6" />
        <circle cx="33" cy="343" r="6" />
      </g>
    </g>
  </svg>
}

export function LandingConsole({ children }: { children: ReactNode }) {
  const [finish, setFinish] = useState(0)
  const [level, setLevel] = useState(55)
  const [grid, setGrid] = useState(true)
  const [angle, setAngle] = useState(0)
  const dial = useRef<HTMLInputElement>(null)
  const drag = useRef({ x: 0, y: 0, angle: 0 })
  const change = (direction: number) => setFinish(i => (i + direction + finishes.length) % finishes.length)
  const style = { "--finish": finishes[finish].color, "--level": level + "%", "--turn": angle + "deg" } as CSSProperties

  return <div className="landing-console" style={style}>
    <section className="landing-hero" aria-labelledby="landing-title">
      {children}
      <figure className="device" aria-label="Interactive Zuno controller">
        <div className="device-stage" data-grid={grid}
          onPointerMove={event => {
            if (event.pointerType !== "mouse" || event.buttons || matchMedia("(prefers-reduced-motion: reduce)").matches) return
            const stage = event.currentTarget
            const bounds = stage.getBoundingClientRect()
            stage.style.setProperty("--pitch", ((event.clientY - bounds.top) / bounds.height - .5) * -5 + "deg")
            stage.style.setProperty("--yaw", ((event.clientX - bounds.left) / bounds.width - .5) * 6 + "deg")
          }}
          onPointerLeave={event => {
            event.currentTarget.style.removeProperty("--pitch")
            event.currentTarget.style.removeProperty("--yaw")
          }}>
          {grid && <DeviceDrawing />}
          <div className="device-board">
            <button type="button" className="device-key device-z" aria-label="Change accent color" title="Change accent color" onClick={() => change(1)}>
              <span><Logo size={84} /></span>
            </button>
            <button type="button" className="device-key device-grid" aria-label="Show dot grid" title="Toggle dot grid" aria-pressed={grid} onClick={() => setGrid(!grid)}>
              <span><svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
                {[0, 26].flatMap(x => [0, 26].map(y => <rect key={x + "-" + y} x={x} y={y} width="20" height="20" rx="4" />))}
              </svg></span>
            </button>
            <a className="device-key device-code" href="#landing-code" aria-label="See installation code" title="See installation code">
              <span><svg viewBox="0 0 56 40" fill="none" stroke="currentColor" strokeWidth="8" aria-hidden="true"><path d="M20 4 5 20l15 16M36 4l15 16-15 16" /></svg></span>
            </a>
            <a className="device-key device-pointer" href="#landing-components" aria-label="Try the components" title="Try the components">
              <span><svg viewBox="0 0 40 50" fill="currentColor" aria-hidden="true"><path d="M4 2Q4-1 7 1L38 29Q40 31 37 31H23L31 46L24 49L16 34L6 44Q4 46 4 43Z" /></svg></span>
            </a>
            <div className="device-knob" title="Drag to rotate · Double-click to reset"
              onDoubleClick={() => setAngle(0)}
              onPointerDown={event => {
                if (event.button !== 0 || !event.isPrimary) return
                event.preventDefault()
                dial.current?.focus({ preventScroll: true })
                event.currentTarget.setPointerCapture(event.pointerId)
                drag.current = { x: event.clientX, y: event.clientY, angle }
              }}
              onPointerMove={event => {
                if (!event.currentTarget.hasPointerCapture(event.pointerId)) return
                const start = drag.current
                const delta = event.clientX - start.x + start.y - event.clientY
                setAngle(Math.min(32, Math.max(-32, Math.round(start.angle + delta / 3))))
              }}
            >
              <input ref={dial} type="range" min="-32" max="32" value={angle} aria-label="Rotate controller"
                aria-valuetext={angle + " degrees"} onChange={event => setAngle(event.target.valueAsNumber)} />
            </div>
            <div className="device-fader">
              <span><input type="range" aria-label="Playground slider" value={level} onChange={event => setLevel(event.target.valueAsNumber)} /></span>
            </div>
          </div>
        </div>
        <figcaption>
          <span aria-live="polite">Fig. 0{finish + 1}　 /　 {finishes[finish].name}</span>
          <button type="button" aria-label="Previous finish" onClick={() => change(-1)}>{arrowRight}</button>
          <button type="button" aria-label="Next finish" onClick={() => change(1)}>{arrowRight}</button>
        </figcaption>
      </figure>
    </section>
    <LandingComponents level={level} onLevel={setLevel} grid={grid} onGrid={setGrid} />
  </div>
}
