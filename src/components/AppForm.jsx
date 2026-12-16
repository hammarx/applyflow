import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { PRIORITIES, STATUSES, TYPES } from '../lib/constants.js'
import { todayISO } from '../lib/dates.js'
import { normalizeUrl } from '../lib/urls.js'

export function AppForm({ initial, onSave, onCancel, isEdit }) {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }))

  const setStatus = (status) => setForm((f) => ({
    ...f,
    status,
    // A wishlist entry has not been applied to yet.
    appliedDate: status === 'wishlist' ? '' : (f.appliedDate || todayISO()),
  }))

  const submit = (e) => {
    e.preventDefault()
    const next = {}
    if (!form.company.trim()) next.company = 'Company is required'
    if (!form.role.trim()) next.role = 'Role is required'
    const link = normalizeUrl(form.link)
    if (link === null) next.link = 'Enter a valid web link (https://…)'
    setErrors(next)
    if (Object.keys(next).length) return
    onSave({
      ...form,
      company: form.company.trim(),
      role: form.role.trim(),
      link,
      appliedDate: form.status === 'wishlist' ? '' : form.appliedDate,
    })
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
            <select className="input input-select" value={form.status} onChange={(e) => setStatus(e.target.value)}>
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
          <input className={`input ${errors.link ? 'input-error' : ''}`} value={form.link} onChange={(e) => set('link', e.target.value)} placeholder="https://..." />
          {errors.link && <span className="field-error">{errors.link}</span>}
        </label>
        <label className="field">
          <span className="field-label">Applied date</span>
          <input className="input" type="date" value={form.appliedDate} disabled={form.status === 'wishlist'} onChange={(e) => set('appliedDate', e.target.value)} />
          {form.status === 'wishlist' && <span className="field-hint">Set when you apply</span>}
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

