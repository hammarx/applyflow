const COLUMNS = [
  'company', 'role', 'location', 'status', 'type', 'salary', 'link',
  'appliedDate', 'followUpDate', 'contact', 'priority', 'notes',
]

const csvCell = (value) => {
  const s = String(value ?? '')
  return /[",\n]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s
}

export function appsToCsv(apps) {
  const rows = [COLUMNS.join(',')]
  for (const app of apps) rows.push(COLUMNS.map((c) => csvCell(app[c])).join(','))
  return rows.join('\n')
}

export const appsToJson = (apps) => JSON.stringify(apps, null, 2)

export function downloadText(filename, text, type) {
  const blob = new Blob([text], { type })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

export const exportCsv = (apps) => downloadText('applyflow-applications.csv', appsToCsv(apps), 'text/csv')
export const exportJson = (apps) => downloadText('applyflow-applications.json', appsToJson(apps), 'application/json')
