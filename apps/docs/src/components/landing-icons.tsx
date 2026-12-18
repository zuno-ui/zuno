const stroke = {
  "aria-hidden": true,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const

export const arrowUpRight = <svg {...stroke} width="16" height="16"><path d="M5 19 19 5M5 5h14v14" /></svg>
export const arrowRight = <svg {...stroke} width="18" height="18"><path d="M3 12h18m-7-7 7 7-7 7" /></svg>
export const plus = <svg {...stroke} width="16" height="16"><path d="M4 12h16M12 4v16" /></svg>
