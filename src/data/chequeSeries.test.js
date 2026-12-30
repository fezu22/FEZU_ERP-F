import test from 'node:test'
import assert from 'node:assert/strict'
import { chequeSeriesRows, chequeSeriesSummaries } from './chequeSeries.js'

test('a serial and a count make the cheque numbers and share out the dates', () => {
  const rows = chequeSeriesRows({ firstNumber: '0998', count: '4', amount: '500', dates: ['2027-02-01', '2027-01-01'], changes: { 3: { amount: '900' } } })
  assert.deepEqual(rows.map((row) => [row.number, row.date, row.amount]), [['0998', '2027-01-01', '500'], ['0999', '2027-01-01', '500'], ['1000', '2027-02-01', '500'], ['1001', '2027-02-01', '900']])
  assert.deepEqual(chequeSeriesRows({ firstNumber: 'AB-7', count: 2 }).map((row) => row.number), ['AB-7', 'AB-8'])
})

test('cheques given together are summed up on one line', () => {
  const [line] = chequeSeriesSummaries([
    { seriesId: 's', number: '10', amount: 5, status: 'Pending', expectedClearanceDate: '2027-01-09' },
    { seriesId: 's', number: '9', amount: 5, status: 'Cleared', expectedClearanceDate: '2027-01-02' },
    { number: '1', amount: 5, status: 'Pending' },
  ])
  assert.deepEqual([line.numbers, line.count, line.cleared, line.waitingAmount, line.nextDate, line.canDelete], ['9 – 10', 2, 1, 5, '2027-01-09', false])
})
