interface StatCardProps {
  label: string
  value: number | string
  sub: string
  color: string
  gradient: string
}

export function StatCard({ label, value, sub, color, gradient }: StatCardProps) {
  return (
    <div className="stat-card">
      <div className="stat-decoration" style={{ background: gradient }} />
      <div className="stat-label">{label}</div>
      <div className="stat-value" style={{ color }}>{value}</div>
      <div className="stat-sub">{sub}</div>
    </div>
  )
}
