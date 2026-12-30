// "0998" gives 0998, 0999, 1000. A serial with letters keeps them: "AB-7" gives AB-7, AB-8.
export function chequeNumberAt(firstNumber, index) {
  const first = String(firstNumber || '').trim()
  const match = first.match(/^(.*?)(\d+)$/)
  if (!match) return first && index ? `${first}-${index + 1}` : first
  return `${match[1]}${String(BigInt(match[2]) + BigInt(index)).padStart(match[2].length, '0')}`
}

export function chequeSeriesRows({ firstNumber, count, amount, dates = [], changes = {} }) {
  const size = Math.min(100, Math.max(0, Math.floor(Number(count) || 0)))
  const sorted = [...dates].sort()
  return Array.from({ length: size }, (_, index) => ({
    number: chequeNumberAt(firstNumber, index),
    amount,
    date: sorted[Math.floor(index * sorted.length / size)] || '',
    ...changes[index],
  }))
}

const waiting = ['Pending', 'Deposited / Presented', 'Under Clearing', 'Rescheduled']

// One line for each set of cheques given together, the next one to be cashed first.
export function chequeSeriesSummaries(cheques = []) {
  const groups = new Map()
  for (const cheque of cheques) if (cheque.seriesId) groups.set(cheque.seriesId, [...(groups.get(cheque.seriesId) || []), cheque])
  return [...groups].map(([id, rows]) => {
    const sorted = [...rows].sort((a, b) => String(a.number).localeCompare(String(b.number), 'en', { numeric: true }))
    const open = rows.filter((row) => waiting.includes(row.status))
    return {
      id,
      party: sorted[0].party,
      bank: sorted[0].bank,
      numbers: sorted.length > 1 ? `${sorted[0].number} – ${sorted.at(-1).number}` : sorted[0].number,
      count: rows.length,
      cleared: rows.filter((row) => row.status === 'Cleared').length,
      waiting: open.length,
      waitingAmount: open.reduce((sum, row) => sum + Number(row.amount || 0) - Number(row.paidOutsideChequeAmount || 0), 0),
      nextDate: open.map((row) => row.expectedClearanceDate).filter(Boolean).sort()[0] || '',
      canDelete: rows.every((row) => row.status === 'Pending' && !Number(row.paidOutsideChequeAmount || 0)),
    }
  }).sort((a, b) => (a.nextDate || '9999').localeCompare(b.nextDate || '9999'))
}
