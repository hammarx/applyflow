import { useEffect, useMemo, useState } from 'react'
import {
  Plus,
  Search,
  LayoutGrid,
  List,
  MapPin,
  Calendar,
  Clock,
  Building2,
  Briefcase,
  X,
  Pencil,
  Trash2,
  ExternalLink,
  ChevronDown,
  ArrowUpRight,
  TrendingUp,
  Target,
  Sparkles,
  CalendarClock,
  MoreHorizontal,
  CheckCircle2,
  Circle,
  GripVertical,
} from 'lucide-react'
import './App.css'

const STORAGE_KEY = 'applyflow.apps.v1'

const STATUSES = [
  { id: 'wishlist', label: 'Wishlist', color: '#6d7c72', pale: '#f0f2f0', dot: '#8a9690' },
  { id: 'applied', label: 'Applied', color: '#4f6f8f', pale: '#eef3f8', dot: '#6a8aaa' },
  { id: 'interview', label: 'Interview', color: '#b86a2b', pale: '#fbf3ec', dot: '#d08a52' },
  { id: 'offer', label: 'Offer', color: '#2f7a57', pale: '#ecf5f0', dot: '#4a9a72' },
  { id: 'rejected', label: 'Rejected', color: '#a65d5d', pale: '#f9f1f1', dot: '#c47a7a' },
]

const STATUS_MAP = Object.fromEntries(STATUSES.map((s) => [s.id, s]))

const PRIORITIES = [
  { id: 'high', label: 'High', color: '#b85c5c' },
  { id: 'medium', label: 'Medium', color: '#c48a3a' },
  { id: 'low', label: 'Low', color: '#7a9a84' },
]

const TYPES = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Freelance']

const uid = () => `app_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`

const todayISO = () => new Date().toISOString().slice(0, 10)

const daysFromNow = (n) => {
  const d = new Date()
  d.setDate(d.getDate() + n)
  return d.toISOString().slice(0, 10)
}

const seedData = () => [
  {
    id: uid(),
    company: 'Stripe',
    role: 'Frontend Engineer',
    location: 'Amsterdam, NL',
    status: 'interview',
    type: 'Full-time',
    salary: '€65k–€80k',
    link: 'https://stripe.com/jobs',
    appliedDate: daysFromNow(-12),
    followUpDate: daysFromNow(1),
    notes: 'Second round scheduled. Prepare system design + React performance questions.',
    contact: 'recruiting@stripe.com',
    priority: 'high',
    createdAt: new Date().toISOString(),
  },
  {
    id: uid(),
    company: 'Booking.com',
    role: 'Junior Web Developer',
    location: 'Amsterdam, NL',
    status: 'applied',
    type: 'Full-time',
    salary: '€50k–€60k',
    link: 'https://careers.booking.com',
    appliedDate: daysFromNow(-5),
    followUpDate: daysFromNow(3),
    notes: 'Applied via careers page. Tailored CV to match React + experimentation focus.',
    contact: '',
    priority: 'high',
    createdAt: new Date().toISOString(),
  },
  {
    id: uid(),
    company: 'Framer',
    role: 'Product Engineer',
    location: 'Remote (EU)',
    status: 'wishlist',
    type: 'Full-time',
    salary: '€60k–€75k',
    link: 'https://framer.com/careers',
    appliedDate: '',
    followUpDate: '',
    notes: 'Great design culture. Build a small Framer-inspired demo before applying.',
    contact: '',
    priority: 'medium',
    createdAt: new Date().toISOString(),
  },
  {
    id: uid(),
    company: 'Adyen',
    role: 'Frontend Developer',
    location: 'Amsterdam, NL',
    status: 'applied',
    type: 'Full-time',
    salary: '€55k–€70k',
    link: '',
    appliedDate: daysFromNow(-2),
    followUpDate: daysFromNow(5),
    notes: 'Referral from a friend. Keep an eye on inbox.',
    contact: 'Lena (referral)',
    priority: 'medium',
    createdAt: new Date().toISOString(),
  },
  {
    id: uid(),
    company: 'Mollie',
    role: 'Design Engineer',
    location: 'Amsterdam, NL',
    status: 'offer',
    type: 'Full-time',
    salary: '€62k–€72k',
    link: 'https://jobs.mollie.com',
    appliedDate: daysFromNow(-25),
    followUpDate: daysFromNow(2),
    notes: 'Offer received! Review package and respond before Friday.',
    contact: 'hr@mollie.com',
    priority: 'high',
    createdAt: new Date().toISOString(),
  },
  {
    id: uid(),
    company: 'Picnic',
    role: 'React Developer',
    location: 'Amsterdam, NL',
    status: 'rejected',
    type: 'Full-time',
    salary: '€52k–€62k',
    link: '',
    appliedDate: daysFromNow(-20),
    followUpDate: '',
    notes: 'Rejected after take-home. Good feedback: improve test coverage.',
    contact: '',
    priority: 'low',
    createdAt: new Date().toISOString(),
  },
]

const loadApps = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      const seeded = seedData()
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded))
      return seeded
    }
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : seedData()
  } catch {
    return seedData()
  }
}

const saveApps = (apps) => localStorage.setItem(STORAGE_KEY, JSON.stringify(apps))

const formatDate = (iso) => {
  if (!iso) return '—'
  const d = new Date(iso + 'T00:00:00')
  if (Number.isNaN(d.getTime())) return '—'
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
}

const formatDateLong = (iso) => {
  if (!iso) return 'Not set'
  const d = new Date(iso + 'T00:00:00')
  if (Number.isNaN(d.getTime())) return 'Not set'
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

const relativeDue = (iso) => {
  if (!iso) return null
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  const d = new Date(iso + 'T00:00:00')
  const diff = Math.round((d - now) / 86400000)
  if (diff === 0) return { label: 'Today', tone: 'warn' }
  if (diff === 1) return { label: 'Tomorrow', tone: 'warn' }
  if (diff < 0) return { label: `${Math.abs(diff)}d overdue`, tone: 'danger' }
  if (diff <= 3) return { label: `In ${diff}d`, tone: 'warn' }
  return { label: `In ${diff}d`, tone: 'ok' }
}

const initials = (name = '') => {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (!parts.length) return '?'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[1][0]).toUpperCase()
}

const avatarTone = (name = '') => {
  const tones = ['#e8efe9', '#edf1f6', '#f7f0ea', '#f3eff6', '#f2f1ec', '#eef4f2']
  let hash = 0
  for (const c of name) hash = (hash * 31 + c.charCodeAt(0)) % 997
  return tones[hash % tones.length]
}

const emptyForm = () => ({
  company: '',
  role: '',
  location: '',
  status: 'wishlist',
  type: 'Full-time',
  salary: '',
  link: '',
  appliedDate: todayISO(),
  followUpDate: '',
  notes: '',
  contact: '',
  priority: 'medium',
})

function StatCard({ icon: Icon, label, value, note, accent }) {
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

function StatusPill({ status }) {
  const s = STATUS_MAP[status] || STATUS_MAP.wishlist
  return (
    <span className="status-pill" style={{ color: s.color, background: s.pale }}>
      <span className="status-pill-dot" style={{ background: s.dot }} />
      {s.label}
    </span>
  )
}

function PriorityDot({ priority }) {
  const p = PRIORITIES.find((x) => x.id === priority) || PRIORITIES[1]
  return <span className="priority-dot" style={{ background: p.color }} title={`${p.label} priority`} />
}

function Modal({ title, onClose, children, wide = false }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="modal-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`modal ${wide ? 'modal-wide' : ''}`} role="dialog" aria-modal="true">
        <div className="modal-header">
          <h2 className="modal-title">{title}</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

function AppForm({ initial, onSave, onCancel, isEdit }) {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }))

  const submit = (e) => {
    e.preventDefault()
    const next = {}
    if (!form.company.trim()) next.company = 'Company is required'
    if (!form.role.trim()) next.role = 'Role is required'
    setErrors(next)
    if (Object.keys(next).length) return
    onSave({ ...form, company: form.company.trim(), role: form.role.trim() })
  }

  return (
    <form className="app-form" onSubmit={submit}>
      <div className="form-grid">
        <label className="field">
          <span className="field-label">Company <span className="req">*</span></span>
          <input className={`input ${errors.company ? 'input-error' : ''}`} value={form.company} onChange={(e) => set('company', e.target.value)} placeholder="e.g. Stripe" autoFocus />
          {errors.company && <span className="field-error">{errors.company}</span>}
        </label>
        <label className="field">
          <span className="field-label">Role <span className="req">*</span></span>
          <input className={`input ${errors.role ? 'input-error' : ''}`} value={form.role} onChange={(e) => set('role', e.target.value)} placeholder="e.g. Frontend Engineer" />
          {errors.role && <span className="field-error">{errors.role}</span>}
        </label>
        <label className="field">
          <span className="field-label">Location</span>
          <input className="input" value={form.location} onChange={(e) => set('location', e.target.value)} placeholder="e.g. Amsterdam, NL" />
        </label>
        <label className="field">
          <span className="field-label">Status</span>
          <div className="select-wrap">
            <select className="input input-select" value={form.status} onChange={(e) => set('status', e.target.value)}>
              {STATUSES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            </select>
            <ChevronDown size={16} className="select-caret" />
          </div>
        </label>
        <label className="field">
          <span className="field-label">Job type</span>
          <div className="select-wrap">
            <select className="input input-select" value={form.type} onChange={(e) => set('type', e.target.value)}>
              {TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            <ChevronDown size={16} className="select-caret" />
          </div>
        </label>
        <label className="field">
          <span className="field-label">Priority</span>
          <div className="select-wrap">
            <select className="input input-select" value={form.priority} onChange={(e) => set('priority', e.target.value)}>
              {PRIORITIES.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
            </select>
            <ChevronDown size={16} className="select-caret" />
          </div>
        </label>
        <label className="field">
          <span className="field-label">Salary / range</span>
          <input className="input" value={form.salary} onChange={(e) => set('salary', e.target.value)} placeholder="e.g. €55k–€65k" />
        </label>
        <label className="field">
          <span className="field-label">Job link</span>
          <input className="input" value={form.link} onChange={(e) => set('link', e.target.value)} placeholder="https://..." />
        </label>
        <label className="field">
          <span className="field-label">Applied date</span>
          <input className="input" type="date" value={form.appliedDate} onChange={(e) => set('appliedDate', e.target.value)} />
        </label>
        <label className="field">
          <span className="field-label">Follow-up date</span>
          <input className="input" type="date" value={form.followUpDate} onChange={(e) => set('followUpDate', e.target.value)} />
        </label>
        <label className="field field-full">
          <span className="field-label">Contact</span>
          <input className="input" value={form.contact} onChange={(e) => set('contact', e.target.value)} placeholder="Recruiter name or email" />
        </label>
        <label className="field field-full">
          <span className="field-label">Notes</span>
          <textarea className="input input-textarea" value={form.notes} onChange={(e) => set('notes', e.target.value)} placeholder="Interview prep, next steps, thoughts..." rows={4} />
        </label>
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancel</button>
        <button type="submit" className="btn btn-primary">{isEdit ? 'Save changes' : 'Add application'}</button>
      </div>
    </form>
  )
}

function AppCard({ app, onClick }) {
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

function KanbanColumn({ status, apps, onAdd, onSelect, onDragStart, onDrop }) {
  const [over, setOver] = useState(false)
  return (
    <div
      className={`column ${over ? 'is-over' : ''}`}
      onDragOver={(e) => { e.preventDefault(); setOver(true) }}
      onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOver(false) }}
      onDrop={(e) => { e.preventDefault(); setOver(false); onDrop(status.id) }}
    >
      <div className="column-header">
        <span className="column-dot" style={{ background: status.dot }} />
        <span className="column-name">{status.label}</span>
        <span className="column-count">{apps.length}</span>
        <button className="column-add" onClick={() => onAdd(status.id)} aria-label={`Add to ${status.label}`}>
          <Plus size={15} />
        </button>
      </div>
      <div className="column-body">
        {apps.map((app) => (
          <div key={app.id} draggable onDragStart={() => onDragStart(app.id)} className="drag-wrap">
            <AppCard app={app} onClick={() => onSelect(app)} />
          </div>
        ))}
        {apps.length === 0 && (
          <div className="column-empty">Drop a card here</div>
        )}
      </div>
    </div>
  )
}

function AppRow({ app, onSelect }) {
  const due = relativeDue(app.followUpDate)
  return (
    <div className="table-row" onClick={() => onSelect(app)}>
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

function DetailPanel({ app, onClose, onEdit, onDelete, onStatusChange }) {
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
              <span>{app.contact}</span>
            </div>
          )}
          {app.link && (
            <div className="detail-field detail-field-full">
              <span className="detail-label"><ExternalLink size={14} /> Job posting</span>
              <a href={app.link} target="_blank" rel="noreferrer" className="detail-link">
                {app.link}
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

function ConfirmDelete({ app, onConfirm, onCancel }) {
  return (
    <Modal title="Delete application?" onClose={onCancel}>
      <div className="confirm-content">
        <p>Remove <strong>{app.company} — {app.role}</strong> from your tracker? This cannot be undone.</p>
        <div className="form-actions">
          <button className="btn btn-ghost" onClick={onCancel}>Cancel</button>
          <button className="btn btn-danger" onClick={onConfirm}>Delete</button>
        </div>
      </div>
    </Modal>
  )
}

export default function App() {
  const [apps, setApps] = useState(loadApps)
  const [view, setView] = useState('board')
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('all')
  const [modal, setModal] = useState(null)
  const [selected, setSelected] = useState(null)
  const [deleting, setDeleting] = useState(null)
  const [toast, setToast] = useState('')
  const [draggingId, setDraggingId] = useState(null)

  useEffect(() => { saveApps(apps) }, [apps])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 2600)
    return () => clearTimeout(t)
  }, [toast])

  const counts = useMemo(() => {
    const base = { all: apps.length }
    STATUSES.forEach((s) => { base[s.id] = apps.filter((a) => a.status === s.id).length })
    return base
  }, [apps])

  const followUps = useMemo(() => apps.filter((a) => {
    const due = relativeDue(a.followUpDate)
    return due && ['applied', 'interview'].includes(a.status) && due.tone !== 'ok'
  }).length, [apps])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return apps.filter((a) => {
      if (statusFilter !== 'all' && a.status !== statusFilter) return false
      if (priorityFilter !== 'all' && a.priority !== priorityFilter) return false
      if (!q) return true
      return [a.company, a.role, a.location, a.notes, a.contact]
        .some((v) => (v || '').toLowerCase().includes(q))
    })
  }, [apps, query, statusFilter, priorityFilter])

  const byStatus = (id) => filtered.filter((a) => a.status === id)

  const saveApplication = (form) => {
    if (modal === 'edit' && selected) {
      setApps((list) => list.map((a) => (a.id === selected.id ? { ...a, ...form } : a)))
      setSelected(null)
      setToast('Application updated')
    } else {
      setApps((list) => [{ ...form, id: uid(), createdAt: new Date().toISOString() }, ...list])
      setToast(`Added ${form.company} to your pipeline`)
    }
    setModal(null)
  }

  const startEdit = (app) => {
    setSelected(app)
    setModal('edit')
  }

  const changeStatus = (id, status) => {
    setApps((list) => list.map((a) => (a.id === id ? { ...a, status } : a)))
    setSelected((cur) => (cur && cur.id === id ? { ...cur, status } : cur))
    setToast(`Moved to ${STATUS_MAP[status]?.label || status}`)
  }

  const deleteApplication = (id) => {
    setApps((list) => list.filter((a) => a.id !== id))
    setDeleting(null)
    setSelected(null)
    setToast('Application deleted')
  }

  const dropOn = (status) => {
    if (!draggingId) return
    changeStatus(draggingId, status)
    setDraggingId(null)
  }

  const todayLabel = new Date().toLocaleDateString('en-GB', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
  })

  const activeCount = counts.applied + counts.interview + counts.offer
  const progress = apps.length ? Math.round((counts.offer / apps.length) * 100) : 0

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">
            <span className="brand-mark-inner" />
          </span>
          <span className="brand-name">applyflow<span className="brand-dot">.</span></span>
        </div>

        <div className="sidebar-section-label">Workspace</div>
        <nav className="side-nav">
          <button className="side-nav-item is-active" onClick={() => { setStatusFilter('all'); setView('board') }}>
            <LayoutGrid size={17} /> All applications <span className="side-nav-count">{apps.length}</span>
          </button>
          <button className="side-nav-item" onClick={() => { setStatusFilter('interview'); setView('board') }}>
            <CalendarClock size={17} /> Interviews <span className="side-nav-count">{counts.interview}</span>
          </button>
          <button className="side-nav-item" onClick={() => { setStatusFilter('applied'); setView('board') }}>
            <Clock size={17} /> Follow-ups <span className="side-nav-count">{followUps}</span>
          </button>
          <button className="side-nav-item" onClick={() => setView('list')}>
            <List size={17} /> Table view
          </button>
        </nav>

        <div className="sidebar-section-label spaced">Pipeline</div>
        <div className="pipeline-list">
          {STATUSES.map((s) => (
            <button
              key={s.id}
              className={`pipeline-item ${statusFilter === s.id ? 'is-active' : ''}`}
              onClick={() => setStatusFilter(statusFilter === s.id ? 'all' : s.id)}
            >
              <span className="status-pill-dot" style={{ background: s.dot }} />
              <span>{s.label}</span>
              <span className="pipeline-count">{counts[s.id]}</span>
            </button>
          ))}
        </div>

        <div className="sidebar-progress">
          <div className="progress-head">
            <span>Offer rate</span>
            <span className="progress-value">{progress}%</span>
          </div>
          <div className="progress-track"><span style={{ width: `${progress}%` }} /></div>
          <p>{counts.offer} offer{counts.offer === 1 ? '' : 's'} out of {apps.length} applications</p>
        </div>

        <div className="sidebar-tip">
          <Sparkles size={15} />
          <p><strong>Small steps win.</strong><br />Follow up 2–3 days after applying. Consistency beats intensity.</p>
        </div>

        <div className="sidebar-footer">
          <span className="footer-dot" /> Built for the job hunt
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <div className="eyebrow">{todayLabel}</div>
            <h1 className="hero-title">Good to see you. <em>Keep going.</em></h1>
            <p className="hero-subtitle">Your applications, conversations, and next moves — all in one calm place.</p>
          </div>
          <button className="btn btn-primary btn-add" onClick={() => { setSelected(null); setModal('add') }}>
            <Plus size={17} /> New application
          </button>
        </header>

        <section className="stats-grid">
          <StatCard icon={Briefcase} label="Total applications" value={apps.length} note="In your pipeline" accent={{ color: '#4f6f8f', pale: '#eef3f8' }} />
          <StatCard icon={Circle} label="Active" value={activeCount} note="Applied, interviewing, offer" accent={{ color: '#2f7a57', pale: '#ecf5f0' }} />
          <StatCard icon={CalendarClock} label="Interviews" value={counts.interview} note="Conversations in progress" accent={{ color: '#b86a2b', pale: '#fbf3ec' }} />
          <StatCard icon={CheckCircle2} label="Offers" value={counts.offer} note="Well earned" accent={{ color: '#6d5e8f', pale: '#f2eff7' }} />
        </section>

        <div className="toolbar">
          <div className="search-wrap">
            <Search size={17} />
            <input
              className="search-input"
              placeholder="Search companies, roles, notes..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search applications"
            />
            {query && <button className="search-clear" onClick={() => setQuery('')} aria-label="Clear search"><X size={15} /></button>}
          </div>

          <div className="toolbar-filters">
            <div className="filter-group">
              <span className="filter-label">Status</span>
              <div className="select-wrap">
                <select className="filter-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                  <option value="all">All stages</option>
                  {STATUSES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                </select>
                <ChevronDown size={14} className="select-caret" />
              </div>
            </div>
            <div className="filter-group">
              <span className="filter-label">Priority</span>
              <div className="select-wrap">
                <select className="filter-select" value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}>
                  <option value="all">Any priority</option>
                  {PRIORITIES.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
                </select>
                <ChevronDown size={14} className="select-caret" />
              </div>
            </div>
            <div className="view-toggle">
              <button className={view === 'board' ? 'is-active' : ''} onClick={() => setView('board')} aria-label="Board view"><LayoutGrid size={16} /></button>
              <button className={view === 'list' ? 'is-active' : ''} onClick={() => setView('list')} aria-label="List view"><List size={16} /></button>
            </div>
          </div>
        </div>

        {filtered.length === 0 && apps.length > 0 && (
          <div className="empty-state">
            <Search size={26} />
            <h3>No matches found</h3>
            <p>Try a different search or clear the filters.</p>
            <button className="btn btn-ghost" onClick={() => { setQuery(''); setStatusFilter('all'); setPriorityFilter('all') }}>Clear filters</button>
          </div>
        )}

        {view === 'board' && filtered.length > 0 && (
          <div className="board">
            {STATUSES.filter((s) => statusFilter === 'all' || s.id === statusFilter).map((s) => (
              <KanbanColumn
                key={s.id}
                status={s}
                apps={byStatus(s.id)}
                onAdd={(statusId) => { setSelected(null); setModal('add'); setTimeout(() => setSelected({ defaultStatus: statusId }), 0) }}
                onSelect={setSelected}
                onDragStart={setDraggingId}
                onDrop={dropOn}
              />
            ))}
          </div>
        )}

        {view === 'list' && filtered.length > 0 && (
          <div className="table-card">
            <div className="table-head">
              <span>Company / Role</span>
              <span>Location</span>
              <span>Stage</span>
              <span>Applied</span>
              <span>Follow-up</span>
              <span>Salary</span>
              <span />
            </div>
            {filtered.map((app) => <AppRow key={app.id} app={app} onSelect={setSelected} />)}
          </div>
        )}

        <footer className="main-footer">
          <span>ApplyFlow — a quieter way to track the hunt.</span>
          <span>Your data stays in this browser.</span>
        </footer>
      </main>

      {modal && (
        <Modal title={modal === 'edit' ? 'Edit application' : 'New application'} onClose={() => { setModal(null); setSelected(null) }}>
          <AppForm
            key={selected?.id || selected?.defaultStatus || 'new'}
            initial={modal === 'edit' && selected?.company ? { ...selected } : { ...emptyForm(), status: selected?.defaultStatus || 'wishlist' }}
            isEdit={modal === 'edit'}
            onSave={saveApplication}
            onCancel={() => { setModal(null); setSelected(null) }}
          />
        </Modal>
      )}

      {selected?.company && !modal && (
        <DetailPanel
          app={selected}
          onClose={() => setSelected(null)}
          onEdit={startEdit}
          onDelete={() => { setDeleting(selected); setSelected(null) }}
          onStatusChange={changeStatus}
        />
      )}

      {deleting && (
        <ConfirmDelete
          app={deleting}
          onCancel={() => setDeleting(null)}
          onConfirm={() => deleteApplication(deleting.id)}
        />
      )}

      {toast && <div className="toast"><CheckCircle2 size={16} />{toast}</div>}
    </div>
  )
}
