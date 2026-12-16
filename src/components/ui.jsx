import { PRIORITIES, STATUS_MAP } from '../lib/constants.js'

export function StatCard({ icon: Icon, label, value, note, accent }) {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <span className="stat-label">{label}</span>
        <span className="stat-icon" style={{ background: accent.pale, color: accent.color }}>
          <Icon size={16} />
        </span>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-note">{note}</div>
    </div>
  )
}

export function StatusPill({ status }) {
  const s = STATUS_MAP[status] || STATUS_MAP.wishlist
  return (
    <span className="status-pill" style={{ color: s.color, background: s.pale }}>
      <span className="status-pill-dot" style={{ background: s.dot }} />
      {s.label}
    </span>
  )
}

export function PriorityDot({ priority }) {
  const p = PRIORITIES.find((x) => x.id === priority) || PRIORITIES[1]
  return <span className="priority-dot" style={{ background: p.color }} title={`${p.label} priority`} />
}
