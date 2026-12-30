export const waitingStatuses = ['Pending', 'Deposited / Presented', 'Under Clearing', 'Rescheduled']
export const isWaiting = (cheque) => waitingStatuses.includes(cheque.status || 'Pending')
export const cashDate = (cheque) => String(cheque.expectedClearanceDate || cheque.dueDate || '').slice(0, 10)
export const chequeLeft = (cheque) => Math.max(0, Number(cheque.amount || 0) - Number(cheque.paidOutsideChequeAmount || 0))

export const chequeFilters = [
  ['waiting', 'To be cashed', isWaiting],
  ['cleared', 'Cleared', (cheque) => ['Cleared', 'Paid by other method'].includes(cheque.status)],
  ['returned', 'Returned or cancelled', (cheque) => ['Returned', 'Bounced', 'Cancelled'].includes(cheque.status)],
  ['all', 'All', () => true],
]

// Days from today until the cash date: 0 is today, below 0 is late, null has no date.
export function daysUntil(date, today) {
  const days = Math.round((Date.parse(`${date}T00:00:00Z`) - Date.parse(`${today}T00:00:00Z`)) / 86400000)
  return Number.isFinite(days) ? days : null
}

export function chequeTotals(cheques, today) {
  const sum = (rows) => ({ count: rows.length, amount: rows.reduce((total, row) => total + chequeLeft(row), 0) })
  const waiting = cheques.filter(isWaiting)
  const within = (test) => sum(waiting.filter((row) => { const days = daysUntil(cashDate(row), today); return days !== null && test(days) }))
  return { waiting: sum(waiting), late: within((days) => days < 0), week: within((days) => days >= 0 && days <= 7) }
}

// The list in the order the money moves: late, the coming week, then month by month.
export function chequeSections(cheques, today) {
  const sections = new Map()
  const add = (key, cheque) => sections.set(key, [...(sections.get(key) || []), cheque])
  const byDate = [...cheques].sort((a, b) => (cashDate(a) || '9999').localeCompare(cashDate(b) || '9999') || String(a.number || '').localeCompare(String(b.number || ''), 'en', { numeric: true }))
  for (const cheque of byDate) {
    const days = daysUntil(cashDate(cheque), today)
    if (!isWaiting(cheque)) add('finished', cheque)
    else if (days === null) add('undated', cheque)
    else add(days < 0 ? 'late' : days <= 7 ? 'week' : cashDate(cheque).slice(0, 7), cheque)
  }
  const place = (key) => ({ late: '0', week: '1', undated: '8', finished: '9' })[key] || key
  return [...sections].map(([key, rows]) => ({ key, rows: key === 'finished' ? rows.reverse() : rows })).sort((a, b) => place(a.key).localeCompare(place(b.key)))
}
