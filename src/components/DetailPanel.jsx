import { ArrowUpRight, Briefcase, Building2, Calendar, CalendarClock, ExternalLink, Pencil, Sparkles, Target, Trash2, TrendingUp } from 'lucide-react'
import { PRIORITIES, STATUSES, STATUS_MAP } from '../lib/constants.js'
import { formatDateLong, initials, relativeDue } from '../lib/dates.js'
import { isEmail, normalizeUrl } from '../lib/urls.js'
import { Modal } from './Modal.jsx'
import { PriorityDot } from './ui.jsx'

export function DetailPanel({ app, onClose, onEdit, onDelete, onStatusChange }) {
  const s = STATUS_MAP[app.status] || STATUS_MAP.wishlist
  const due = relativeDue(app.followUpDate)
  return (
    <Modal title="Application details" onClose={onClose} wide>
      <div className="detail-content">
        <div className="detail-hero" style={{ background: s.pale }}>
          <span className="company-avatar lg" style={{ background: '#fffdf9', color: '#3b463d' }}>
            {initials(app.company)}
          </span>
          <div className="detail-hero-text">
            <h3 className="detail-company">{app.company}</h3>
            <p className="detail-role">{app.role}</p>
          </div>
          <span className="status-pill" style={{ color: s.color, background: '#fffdf9' }}>
            <span className="status-pill-dot" style={{ background: s.dot }} />
            {s.label}
          </span>
        </div>

        <div className="detail-fields">
          <div className="detail-field">
            <span className="detail-label"><Building2 size={14} /> Location</span>
            <span>{app.location || '—'}</span>
          </div>
          <div className="detail-field">
            <span className="detail-label"><Briefcase size={14} /> Job type</span>
            <span>{app.type || '—'}</span>
          </div>
          <div className="detail-field">
            <span className="detail-label"><Calendar size={14} /> Applied</span>
            <span>{formatDateLong(app.appliedDate)}</span>
          </div>
          <div className="detail-field">
            <span className="detail-label"><CalendarClock size={14} /> Follow-up</span>
            <span>
              {formatDateLong(app.followUpDate)}
              {due && <span className={`due-chip inline due-${due.tone}`}>{due.label}</span>}
            </span>
          </div>
          <div className="detail-field">
            <span className="detail-label"><TrendingUp size={14} /> Salary</span>
            <span>{app.salary || '—'}</span>
          </div>
          <div className="detail-field">
            <span className="detail-label"><Target size={14} /> Priority</span>
            <span className="detail-priority">
              <PriorityDot priority={app.priority} />
              {PRIORITIES.find((p) => p.id === app.priority)?.label || 'Medium'}
            </span>
          </div>
          {app.contact && (
            <div className="detail-field detail-field-full">
              <span className="detail-label"><Sparkles size={14} /> Contact</span>
              {isEmail(app.contact)
                ? <a href={`mailto:${app.contact.trim()}`} className="detail-link">{app.contact}</a>
                : <span>{app.contact}</span>}
            </div>
          )}
          {normalizeUrl(app.link) && (
            <div className="detail-field detail-field-full">
              <span className="detail-label"><ExternalLink size={14} /> Job posting</span>
              <a href={normalizeUrl(app.link)} target="_blank" rel="noreferrer" className="detail-link">
                {normalizeUrl(app.link)}
                <ArrowUpRight size={13} />
              </a>
            </div>
          )}
        </div>

        {app.notes && (
          <div className="detail-notes">
            <span className="detail-label">Notes</span>
            <p>{app.notes}</p>
          </div>
        )}

        <div className="detail-status-change">
          <span className="detail-label">Move to</span>
          <div className="status-options">
            {STATUSES.map((st) => (
              <button
                key={st.id}
                className={`status-option ${app.status === st.id ? 'is-active' : ''}`}
                style={app.status === st.id ? { color: st.color, background: st.pale } : {}}
                onClick={() => onStatusChange(app.id, st.id)}
              >
                <span className="status-pill-dot" style={{ background: st.dot }} />
                {st.label}
              </button>
            ))}
          </div>
        </div>

        <div className="form-actions detail-actions">
          <button className="btn btn-danger-ghost" onClick={() => onDelete(app.id)}>
            <Trash2 size={15} /> Delete
          </button>
          <div className="detail-actions-right">
            <button className="btn btn-ghost" onClick={onClose}>Close</button>
            <button className="btn btn-primary" onClick={() => onEdit(app)}>
              <Pencil size={15} /> Edit
            </button>
          </div>
        </div>
      </div>
    </Modal>
  )
}
