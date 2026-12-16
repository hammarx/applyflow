import { STORAGE_KEY } from './constants.js'
import { seedData } from '../data/seed.js'

export function loadApps(storage = globalThis.localStorage) {
  try {
    const raw = storage.getItem(STORAGE_KEY)
    if (!raw) {
      const seeded = seedData()
      storage.setItem(STORAGE_KEY, JSON.stringify(seeded))
      return seeded
    }
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : seedData()
  } catch {
    return seedData()
  }
}

export function saveApps(apps, storage = globalThis.localStorage) {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(apps))
  } catch {
    // Storage full/blocked: keep the in-memory state usable.
  }
}
