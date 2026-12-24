export const bulkAmount = (item) => item.amount ?? Math.round(Number(item.quantity || 0) * Number(item.price || 0) * 100) / 100

// A total-amount row keeps its total when the quantity changes; the unit price follows.
export function updateBulkItem(item, field, value) {
  const amount = field === 'amount' ? (value === '' ? '' : Math.max(0, Number(value) || 0)) : bulkAmount(item)
  const quantity = field === 'quantity' ? (value === '' ? '' : Math.max(1, Math.floor(Number(value)) || 1)) : item.quantity
  return { ...item, amount, quantity, price: Number(quantity) > 0 ? Number(amount || 0) / Number(quantity) : item.price }
}
