import { Briefcase, Calendar, CheckCircle2, Clock, MapPin } from 'lucide-react'
import { avatarTone, formatDate, initials, relativeDue } from '../lib/dates.js'
import { PriorityDot } from './ui.jsx'

export function AppCard({ app, onClick }) {
  const due = relativeDue(app.followUpDate)
  const showDue = due && app.status !== 'rejected' && app.status !== 'offer'
  return (
    <button className="app-card" onClick={onClick}>
      <div className="app-card-head">
        <span className="company-avatar" style={{ background: avatarTone(app.company), color: '#3b463d' }}>
          {initials(app.company)}
        </span>
        <span className="app-card-head-text">
          <span className="app-company">{app.company}</span>
          <span className="app-role">{app.role}</span>
        </span>
        <PriorityDot priority={app.priority} />
      </div>
      <div className="app-card-meta">
        {app.location && <span className="meta-line"><MapPin size={13} />{app.location}</span>}
        {app.type && <span className="meta-line"><Briefcase size={13} />{app.type}</span>}
      </div>
      <div className="app-card-foot">
        <span className="meta-line muted"><Calendar size={13} />{app.appliedDate ? formatDate(app.appliedDate) : 'Not applied'}</span>
        {showDue && (
          <span className={`due-chip due-${due.tone}`}>
            <Clock size={12} />{due.label}
          </span>
        )}
        {app.status === 'offer' && <span className="due-chip due-ok"><CheckCircle2 size={12} />Offer</span>}
      </div>
    </button>
  )
}
