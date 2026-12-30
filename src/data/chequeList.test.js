import test from 'node:test'
import assert from 'node:assert/strict'
import { chequeSections, chequeTotals } from './chequeList.js'

const cheques = [
  { id: 'far', amount: 10, status: 'Pending', expectedClearanceDate: '2027-02-01' },
  { id: 'none', amount: 10, status: 'Pending' },
  { id: 'back', amount: 90, status: 'Returned', expectedClearanceDate: '2026-12-31' },
  { id: 'late', amount: 10, status: 'Pending', expectedClearanceDate: '2026-12-26' },
  { id: 'soon', amount: 10, paidOutsideChequeAmount: 4, status: 'Rescheduled', expectedClearanceDate: '2026-12-31' },
]

test('cheques are listed late first, then by cash date, finished last', () => {
  assert.deepEqual(chequeSections(cheques, '2026-12-30').map((entry) => [entry.key, ...entry.rows.map((row) => row.id)]), [['late', 'late'], ['week', 'soon'], ['2027-02', 'far'], ['undated', 'none'], ['finished', 'back']])
})

test('returned cheques are not counted in the money still to be cashed', () => {
  const totals = chequeTotals(cheques, '2026-12-30')
  assert.deepEqual([totals.waiting, totals.late, totals.week], [{ count: 4, amount: 36 }, { count: 1, amount: 10 }, { count: 1, amount: 6 }])
})
