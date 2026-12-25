const text = (value) => String(value || '').trim().toLowerCase()
export const phoneDigits = (value) => String(value || '').replace(/\D/g, '')
export const isUsablePhone = (value) => phoneDigits(value).length >= 10 && phoneDigits(value).length <= 15
// 0300…, 92300… and +92 300… are the same number.
export const samePhone = (left, right) => {
  const [a, b] = [phoneDigits(left), phoneDigits(right)]
  return a.length >= 7 && b.length >= 7 && a.slice(-10) === b.slice(-10)
}
export const customerAddress = (customer) => customer?.address || customer?.city || ''

export function customersMatching(customers, query, field = 'any') {
  const term = field === 'phone' ? phoneDigits(query) : text(query)
  if (!term) return []
  return customers.filter((customer) => customer.active !== false && (field === 'phone'
    ? phoneDigits(customer.phone).includes(term)
    : text(`${customer.name} ${customer.phone || ''} ${customerAddress(customer)}`).includes(term))).slice(0, 6)
}

// Addresses already used by customers or bills, so the same market is spelled one way.
export function addressesMatching(customers, bills, query) {
  const term = text(query)
  if (!term) return []
  const found = new Map()
  for (const value of [...customers.map(customerAddress), ...bills.map((bill) => bill.customerAddress)]) {
    const key = text(value)
    if (key && key !== term && key.includes(term) && !found.has(key)) found.set(key, String(value).trim())
  }
  return [...found.values()].slice(0, 6)
}
