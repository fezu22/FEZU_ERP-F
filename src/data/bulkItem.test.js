import assert from 'node:assert/strict'
import test from 'node:test'
import { bulkAmount, updateBulkItem } from './bulkItem.js'

test('a total amount row keeps its total through quantity edits, even when the field is emptied', () => {
  const row = { bulkItem: true, quantity: 10, price: 2500 }
  assert.equal(bulkAmount(row), 25000)
  const retyped = updateBulkItem(updateBulkItem(row, 'quantity', ''), 'quantity', '20')
  assert.deepEqual([retyped.amount, retyped.quantity, retyped.price], [25000, 20, 1250])
  const repriced = updateBulkItem(retyped, 'amount', '30000')
  assert.deepEqual([repriced.amount, repriced.price], [30000, 1500])
})
