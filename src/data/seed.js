import { daysFromNow, uid } from '../lib/dates.js'

/** Sample applications shown on first run. Flagged `demo: true` so the UI can
 *  label them and offer one-click removal. */
export const seedData = () => [
  {
    id: uid(), demo: true, company: 'Stripe', role: 'Frontend Engineer', location: 'Amsterdam, NL',
    status: 'interview', type: 'Full-time', salary: '€65k–€80k', link: 'https://stripe.com/jobs',
    appliedDate: daysFromNow(-12), followUpDate: daysFromNow(1),
    notes: 'Second round scheduled. Prepare system design + React performance questions.',
    contact: 'recruiting@stripe.com', priority: 'high', createdAt: new Date().toISOString(),
  },
  {
    id: uid(), demo: true, company: 'Booking.com', role: 'Junior Web Developer', location: 'Amsterdam, NL',
    status: 'applied', type: 'Full-time', salary: '€50k–€60k', link: 'https://careers.booking.com',
    appliedDate: daysFromNow(-5), followUpDate: daysFromNow(3),
    notes: 'Applied via careers page. Tailored CV to match React + experimentation focus.',
    contact: '', priority: 'high', createdAt: new Date().toISOString(),
  },
  {
    id: uid(), demo: true, company: 'Framer', role: 'Product Engineer', location: 'Remote (EU)',
    status: 'wishlist', type: 'Full-time', salary: '€60k–€75k', link: 'https://framer.com/careers',
    appliedDate: '', followUpDate: '',
    notes: 'Great design culture. Build a small Framer-inspired demo before applying.',
    contact: '', priority: 'medium', createdAt: new Date().toISOString(),
  },
  {
    id: uid(), demo: true, company: 'Adyen', role: 'Frontend Developer', location: 'Amsterdam, NL',
    status: 'applied', type: 'Full-time', salary: '€55k–€70k', link: '',
    appliedDate: daysFromNow(-2), followUpDate: daysFromNow(5),
    notes: 'Referral from a friend. Keep an eye on inbox.',
    contact: 'Lena (referral)', priority: 'medium', createdAt: new Date().toISOString(),
  },
  {
    id: uid(), demo: true, company: 'Mollie', role: 'Design Engineer', location: 'Amsterdam, NL',
    status: 'offer', type: 'Full-time', salary: '€62k–€72k', link: 'https://jobs.mollie.com',
    appliedDate: daysFromNow(-25), followUpDate: daysFromNow(2),
    notes: 'Offer received! Review package and respond before Friday.',
    contact: 'hr@mollie.com', priority: 'high', createdAt: new Date().toISOString(),
  },
  {
    id: uid(), demo: true, company: 'Picnic', role: 'React Developer', location: 'Amsterdam, NL',
    status: 'rejected', type: 'Full-time', salary: '€52k–€62k', link: '',
    appliedDate: daysFromNow(-20), followUpDate: '',
    notes: 'Rejected after take-home. Good feedback: improve test coverage.',
    contact: '', priority: 'low', createdAt: new Date().toISOString(),
  },
]
