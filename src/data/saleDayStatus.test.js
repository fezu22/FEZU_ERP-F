import assert from 'node:assert/strict'
import test from 'node:test'
import { getSaleDayStatus } from './saleDayStatus.js'

test('a sale is allowed with or without an opening or a closing', () => {
  const date = '2026-10-15'
  const database = { dailyClosings: [] }
  assert.equal(getSaleDayStatus(database, { date }).canCreateSale, true)
  database.dailyClosings.push({ id: 'open', date, type: 'opening', branchId: 'north' }, { id: 'close', date, type: 'closing', branchId: 'north' })
  assert.equal(getSaleDayStatus(database, { date, branchId: 'north' }).canCreateSale, true)
  assert.equal(getSaleDayStatus(database, { date, branchId: 'north' }).closingCompleted, true)
  assert.equal(getSaleDayStatus(database, { date }).closingCompleted, false)
})
