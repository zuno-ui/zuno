// A manual check or a passing scan in another state cannot clear an axe finding.
export function axeFindings({ violations, incomplete }) {
  const summarize = type => rule => ({
    type,
    id: rule.id,
    nodes: rule.nodes.map(node => [node.target, node.failureSummary]),
  })
  return [...violations.map(summarize("violation")), ...incomplete.map(summarize("incomplete"))]
}
