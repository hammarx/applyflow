import { useEffect, useMemo, useState } from 'react'
import {
  Briefcase, CalendarClock, CheckCircle2, ChevronDown, Circle, Clock, Download,
  LayoutGrid, List, Plus, Search, Sparkles, X,
} from 'lucide-react'
import './App.css'
import { PRIORITIES, STATUSES, STATUS_MAP } from './lib/constants.js'
import { uid } from './lib/dates.js'
import { countByStatus, countFollowUps, filterApps, hasDemoData, withoutDemoData } from './lib/filter.js'
import { loadApps, saveApps } from './lib/storage.js'
import { exportCsv, exportJson } from './lib/export.js'
import { useToast } from './hooks/useToast.js'
import { StatCard } from './components/ui.jsx'
import { Modal } from './components/Modal.jsx'
import { AppForm } from './components/AppForm.jsx'
import { emptyForm } from './lib/forms.js'
import { KanbanColumn } from './components/KanbanColumn.jsx'
import { AppRow } from './components/AppRow.jsx'
import { DetailPanel } from './components/DetailPanel.jsx'
import { ConfirmDelete } from './components/ConfirmDelete.jsx'

const TODAY_LABEL = new Date().toLocaleDateString('en-GB', {
  weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
})

export default function App() {
  const [apps, setApps] = useState(loadApps)
  const [view, setView] = useState('board')
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('all')
  const [modal, setModal] = useState(null)
  const [selected, setSelected] = useState(null)
  const [deleting, setDeleting] = useState(null)
  const [toast, setToast] = useToast()
  const [draggingId, setDraggingId] = useState(null)
  const [defaultStatus, setDefaultStatus] = useState('wishlist')

  useEffect(() => { saveApps(apps) }, [apps])

  const counts = useMemo(() => countByStatus(apps), [apps])

  const followUps = useMemo(() => countFollowUps(apps), [apps])

  const filtered = useMemo(
    () => filterApps(apps, { query, statusFilter, priorityFilter }),
    [apps, query, statusFilter, priorityFilter],
  )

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

  const clearDemo = () => {
    setApps((list) => withoutDemoData(list))
    setSelected(null)
    setToast('Sample data cleared')
  }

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
            <div className="eyebrow">{TODAY_LABEL}</div>
            <h1 className="hero-title">Good to see you. <em>Keep going.</em></h1>
            <p className="hero-subtitle">Your applications, conversations, and next moves — all in one calm place.</p>
          </div>
          <button className="btn btn-primary btn-add" onClick={() => { setSelected(null); setDefaultStatus('wishlist'); setModal('add') }}>
            <Plus size={17} /> New application
          </button>
        </header>

        <section className="stats-grid">
          <StatCard icon={Briefcase} label="Total applications" value={apps.length} note="In your pipeline" accent={{ color: '#4f6f8f', pale: '#eef3f8' }} />
          <StatCard icon={Circle} label="Active" value={activeCount} note="Applied, interviewing, offer" accent={{ color: '#2f7a57', pale: '#ecf5f0' }} />
          <StatCard icon={CalendarClock} label="Interviews" value={counts.interview} note="Conversations in progress" accent={{ color: '#b86a2b', pale: '#fbf3ec' }} />
          <StatCard icon={CheckCircle2} label="Offers" value={counts.offer} note="Well earned" accent={{ color: '#6d5e8f', pale: '#f2eff7' }} />
        </section>

        {hasDemoData(apps) && (
          <div className="demo-banner" role="note">
            <Sparkles size={15} />
            <span>You're viewing sample data. Add your own applications, or clear the samples to start fresh.</span>
            <button className="btn btn-ghost btn-small" onClick={clearDemo}>Clear sample data</button>
          </div>
        )}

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

        {apps.length === 0 && (
          <div className="empty-state">
            <Briefcase size={26} />
            <h3>No applications yet</h3>
            <p>Add your first application to start the pipeline.</p>
            <button className="btn btn-primary" onClick={() => { setSelected(null); setDefaultStatus('wishlist'); setModal('add') }}>
              <Plus size={16} /> New application
            </button>
          </div>
        )}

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
                onAdd={(statusId) => { setSelected(null); setDefaultStatus(statusId); setModal('add') }}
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
          <span>ApplyFlow — a quieter way to track the hunt. Built by Osayn.</span>
          <span className="footer-actions">
            <button className="btn btn-ghost btn-small" onClick={() => exportCsv(apps)} disabled={!apps.length}>
              <Download size={14} /> Export CSV
            </button>
            <button className="btn btn-ghost btn-small" onClick={() => exportJson(apps)} disabled={!apps.length}>
              <Download size={14} /> Export JSON
            </button>
            <span>Your data stays in this browser.</span>
          </span>
        </footer>
      </main>

      {modal && (
        <Modal title={modal === 'edit' ? 'Edit application' : 'New application'} onClose={() => { setModal(null); setSelected(null) }}>
          <AppForm
            key={selected?.id || defaultStatus}
            initial={modal === 'edit' && selected?.company ? { ...selected } : emptyForm(defaultStatus)}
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
