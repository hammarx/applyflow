import { describe, expect, it } from 'vitest'
import { relativeDue } from './dates.js'
import { countByStatus, countFollowUps, filterApps, hasDemoData, withoutDemoData } from './filter.js'
import { normalizeUrl } from './urls.js'
import { appsToCsv } from './export.js'
import { loadApps, saveApps } from './storage.js'
import { STORAGE_KEY } from './constants.js'

const now = new Date('2026-12-16T12:00:00')
const apps = [
  { id: '1', company: 'Stripe', role: 'Frontend Engineer', location: 'Amsterdam', status: 'interview', priority: 'high', followUpDate: '2026-12-17', notes: '', contact: '' },
  { id: '2', company: 'Framer', role: 'Product Engineer', location: 'Remote', status: 'wishlist', priority: 'medium', followUpDate: '', notes: 'design', contact: '' },
  { id: '3', company: 'Picnic', role: 'React Developer', location: 'Amsterdam', status: 'applied', priority: 'low', followUpDate: '2026-12-14', notes: '', contact: '', demo: true },
]

describe('relativeDue', () => {
  it('labels today, tomorrow, overdue and upcoming', () => {
    expect(relativeDue('2026-12-16', now)).toEqual({ label: 'Today', tone: 'warn' })
    expect(relativeDue('2026-12-17', now)).toEqual({ label: 'Tomorrow', tone: 'warn' })
    expect(relativeDue('2026-12-14', now)).toEqual({ label: '2d overdue', tone: 'danger' })
    expect(relativeDue('2026-12-25', now)).toEqual({ label: 'In 9d', tone: 'ok' })
    expect(relativeDue('', now)).toBeNull()
  })
})

describe('filterApps / counts', () => {
  it('filters by query, status and priority', () => {
    expect(filterApps(apps, { query: 'amsterdam' })).toHaveLength(2)
    expect(filterApps(apps, { statusFilter: 'wishlist' }).map((a) => a.company)).toEqual(['Framer'])
    expect(filterApps(apps, { priorityFilter: 'high' })).toHaveLength(1)
    expect(filterApps(apps, { query: 'zzz' })).toHaveLength(0)
  })
  it('counts by status and follow-ups', () => {
    expect(countByStatus(apps)).toMatchObject({ all: 3, interview: 1, wishlist: 1, applied: 1 })
    expect(countFollowUps(apps, now)).toBe(2)
  })
  it('detects and removes demo data', () => {
    expect(hasDemoData(apps)).toBe(true)
    expect(withoutDemoData(apps)).toHaveLength(2)
  })
})

describe('normalizeUrl', () => {
  it('adds https, keeps valid links, rejects unsafe ones', () => {
    expect(normalizeUrl('stripe.com/jobs')).toBe('https://stripe.com/jobs')
    expect(normalizeUrl('https://example.com/x')).toBe('https://example.com/x')
    expect(normalizeUrl('')).toBe('')
    expect(normalizeUrl('javascript:alert(1)')).toBeNull()
    expect(normalizeUrl('not a url')).toBeNull()
  })
})

describe('storage round-trip', () => {
  it('seeds on first load, then persists saved apps', () => {
    localStorage.clear()
    const seeded = loadApps()
    expect(seeded.length).toBeGreaterThan(0)
    expect(seeded.every((a) => a.demo)).toBe(true)
    saveApps(apps)
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY))).toHaveLength(3)
    expect(loadApps()).toHaveLength(3)
  })
})

describe('appsToCsv', () => {
  it('escapes commas and quotes', () => {
    const csv = appsToCsv([{ company: 'A, "B"', role: 'Dev' }])
    expect(csv.split('\n')[1]).toContain('"A, ""B"""')
  })
})
