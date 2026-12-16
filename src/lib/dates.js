export const uid = () => `app_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`

export const todayISO = (now = new Date()) => now.toISOString().slice(0, 10)

export const daysFromNow = (n, now = new Date()) => {
  const d = new Date(now)
  d.setDate(d.getDate() + n)
  return d.toISOString().slice(0, 10)
}

export const formatDate = (iso) => {
  if (!iso) return '—'
  const d = new Date(iso + 'T00:00:00')
  if (Number.isNaN(d.getTime())) return '—'
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
}

export const formatDateLong = (iso) => {
  if (!iso) return 'Not set'
  const d = new Date(iso + 'T00:00:00')
  if (Number.isNaN(d.getTime())) return 'Not set'
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

/** Follow-up urgency relative to today. `now` is injectable for tests. */
export const relativeDue = (iso, now = new Date()) => {
  if (!iso) return null
  const start = new Date(now)
  start.setHours(0, 0, 0, 0)
  const d = new Date(iso + 'T00:00:00')
  if (Number.isNaN(d.getTime())) return null
  const diff = Math.round((d - start) / 86400000)
  if (diff === 0) return { label: 'Today', tone: 'warn' }
  if (diff === 1) return { label: 'Tomorrow', tone: 'warn' }
  if (diff < 0) return { label: `${Math.abs(diff)}d overdue`, tone: 'danger' }
  if (diff <= 3) return { label: `In ${diff}d`, tone: 'warn' }
  return { label: `In ${diff}d`, tone: 'ok' }
}

export const initials = (name = '') => {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (!parts.length) return '?'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[1][0]).toUpperCase()
}

export const avatarTone = (name = '') => {
  const tones = ['#e8efe9', '#edf1f6', '#f7f0ea', '#f3eff6', '#f2f1ec', '#eef4f2']
  let hash = 0
  for (const c of name) hash = (hash * 31 + c.charCodeAt(0)) % 997
  return tones[hash % tones.length]
}
