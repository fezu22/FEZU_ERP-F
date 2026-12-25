import assert from 'node:assert/strict'
import test from 'node:test'
import { canEditDailyOpening } from './dailyClosingAccess.js'

test('only administrators can edit a saved daily opening', () => {
  assert.equal(canEditDailyOpening({ role: 'admin' }), true)
  assert.equal(canEditDailyOpening({ role: 'staff', permissions: { dailyOpeningEdit: true } }), false)
  assert.equal(canEditDailyOpening({ role: 'staff', permissions: { admin: true } }), true)
})
