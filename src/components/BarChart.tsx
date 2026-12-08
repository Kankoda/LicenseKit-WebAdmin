import { formatCurrency, months } from '../data/products'

export default function BarChart({ values, color = '#6366f1' }: { values: number[]; color?: string }) {
  const max = Math.max(...values, 1)
  return (
    <div className="bar-chart">
      {values.map((value, i) => (
        <div key={months[i]} className="bar-col" title={`${months[i]}: ${formatCurrency(value)}`}>
          <div className="bar-track">
            <div className="bar" style={{ height: `${(value / max) * 100}%`, background: color }} />
          </div>
          <span className="bar-label">{months[i]}</span>
        </div>
      ))}
    </div>
  )
}
