export const STORAGE_KEY = 'applyflow.apps.v1'

export const STATUSES = [
  { id: 'wishlist', label: 'Wishlist', color: '#6d7c72', pale: '#f0f2f0', dot: '#8a9690' },
  { id: 'applied', label: 'Applied', color: '#4f6f8f', pale: '#eef3f8', dot: '#6a8aaa' },
  { id: 'interview', label: 'Interview', color: '#b86a2b', pale: '#fbf3ec', dot: '#d08a52' },
  { id: 'offer', label: 'Offer', color: '#2f7a57', pale: '#ecf5f0', dot: '#4a9a72' },
  { id: 'rejected', label: 'Rejected', color: '#a65d5d', pale: '#f9f1f1', dot: '#c47a7a' },
]

export const STATUS_MAP = Object.fromEntries(STATUSES.map((s) => [s.id, s]))

export const PRIORITIES = [
  { id: 'high', label: 'High', color: '#b85c5c' },
  { id: 'medium', label: 'Medium', color: '#c48a3a' },
  { id: 'low', label: 'Low', color: '#7a9a84' },
]

export const TYPES = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Freelance']
