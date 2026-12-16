import { todayISO } from './dates.js'

export const emptyForm = (status = 'wishlist') => ({
  company: '',
  role: '',
  location: '',
  status,
  type: 'Full-time',
  salary: '',
  link: '',
  appliedDate: status === 'wishlist' ? '' : todayISO(),
  followUpDate: '',
  notes: '',
  contact: '',
  priority: 'medium',
})
