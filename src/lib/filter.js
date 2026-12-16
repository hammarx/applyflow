import { STATUSES } from './constants.js'
import { relativeDue } from './dates.js'

export function filterApps(apps, { query = '', statusFilter = 'all', priorityFilter = 'all' } = {}) {
  const q = query.trim().toLowerCase()
  return apps.filter((a) => {
    if (statusFilter !== 'all' && a.status !== statusFilter) return false
    if (priorityFilter !== 'all' && a.priority !== priorityFilter) return false
    if (!q) return true
    return [a.company, a.role, a.location, a.notes, a.contact]
      .some((v) => (v || '').toLowerCase().includes(q))
  })
}

export function countByStatus(apps) {
  const base = { all: apps.length }
  STATUSES.forEach((s) => { base[s.id] = apps.filter((a) => a.status === s.id).length })
  return base
}

export function countFollowUps(apps, now = new Date()) {
  return apps.filter((a) => {
    const due = relativeDue(a.followUpDate, now)
    return due && ['applied', 'interview'].includes(a.status) && due.tone !== 'ok'
  }).length
}

export const hasDemoData = (apps) => apps.some((a) => a.demo)
export const withoutDemoData = (apps) => apps.filter((a) => !a.demo)
