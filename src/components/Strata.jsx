// The stepped edge between two layers of ground, like tiles that have been dug.
export default function Strata({ seed = 1, className = '' }) {
  const cols = 40
  let a = seed * 9301
  const steps = Array.from({ length: cols }, () => {
    a = (a * 1103515245 + 12345) % 2147483648
    return 1 + Math.floor((a / 2147483648) * 3)
  })
  const d = steps.map((s, i) => `M${i} 0h1.02v${s}h-1.02z`).join('')
  return (
    <svg className={`strata ${className}`} viewBox={`0 0 ${cols} 4`} preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <path d={d} fill="currentColor" />
    </svg>
  )
}
