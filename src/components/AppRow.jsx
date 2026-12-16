import { Clock, MoreHorizontal } from 'lucide-react'
import { avatarTone, formatDate, initials, relativeDue } from '../lib/dates.js'
import { StatusPill } from './ui.jsx'

export function AppRow({ app, onSelect }) {
  const due = relativeDue(app.followUpDate)
  return (
    <div className="table-row" role="button" tabIndex={0} onClick={() => onSelect(app)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(app) } }}>
      <div className="table-company">
        <span className="company-avatar sm" style={{ background: avatarTone(app.company), color: '#3b463d' }}>
          {initials(app.company)}
        </span>
        <span>
          <span className="app-company">{app.company}</span>
          <span className="app-role">{app.role}</span>
        </span>
      </div>
      <div className="table-location">{app.location || '—'}</div>
      <div className="table-status">
        <StatusPill status={app.status} />
      </div>
      <div className="table-date">{app.appliedDate ? formatDate(app.appliedDate) : '—'}</div>
      <div className="table-follow">
        {due ? <span className={`due-chip due-${due.tone}`}><Clock size={12} />{due.label}</span> : '—'}
      </div>
      <div className="table-salary">{app.salary || '—'}</div>
      <button className="icon-btn table-more" onClick={(e) => { e.stopPropagation(); onSelect(app) }} aria-label="Open details">
        <MoreHorizontal size={16} />
      </button>
    </div>
  )
}
