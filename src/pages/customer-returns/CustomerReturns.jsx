import { returnRefundAmount } from '../../data/inputValidation.js'
import { useEffect, useRef, useState } from 'react'
import { localDateString } from '../../data/businessLogic.js'

export default function CustomerReturns({ bills = [], customers = [], returns = [], onReturnProcessed }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedBill, setSelectedBill] = useState(null)
  const [selectedItemIndex, setSelectedItemIndex] = useState(0)
  const [returnQuantity, setReturnQuantity] = useState(1)
  const [condition, setCondition] = useState('sellable')
  const [refundType, setRefundType] = useState('khata')
  const [successMessage, setSuccessMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [saving, setSaving] = useState(false)
  const formRef = useRef(null)
  const messageRef = useRef(null)
  useEffect(() => { if (selectedBill) formRef.current?.scrollIntoView({ block: 'start' }) }, [selectedBill?.id])
  useEffect(() => { if (successMessage) messageRef.current?.scrollIntoView({ block: 'center' }) }, [successMessage])
  const returnedOf = (bill, item) => returns.filter((entry) => entry.saleId === bill.id && (entry.lineId ? entry.lineId === item.lineId : entry.productId === item.productId)).reduce((sum, entry) => sum + Number(entry.quantity || 0), 0)
  const remainingOf = (bill, item) => Math.max(0, Number(item.quantity || 0) - returnedOf(bill, item))
  const itemsOf = (bill) => (bill?.items || []).filter((item) => !item.isReturn && !item.returnQuantity)
  const padNumber = (bill) => String(bill.padInvoiceNumber || bill.paidInvoiceNumber || '')

  const customerNameForId = (customerId) => customers.find((customer) => customer.id === customerId)?.name
  const customerNameForBill = (bill) => bill?.customer?.trim()
    || bill?.customerDetails?.name
    || customerNameForId(bill?.customerId)
    || 'Walk-in customer'
  const availableBills = bills.filter((bill) => itemsOf(bill).length)

  const filteredBills = availableBills.filter((bill) => {
    const q = searchQuery.toLowerCase().trim()
    if (!q) return true
    const num = (bill.number || '').toLowerCase()
    const name = customerNameForBill(bill).toLowerCase()
    const phone = (bill.customerDetails?.phone || bill.customerPhone || '').toLowerCase()
    return name.includes(q) || phone.includes(q) || num.includes(q) || padNumber(bill).toLowerCase().includes(q)
  })

  const handleSelectBill = (bill) => {
    setSelectedBill(bill)
    setSelectedItemIndex(Math.max(0, itemsOf(bill).findIndex((item) => remainingOf(bill, item) > 0)))
    setReturnQuantity(1)
    setCondition('sellable')
    // A bill with no customer has no khata, so its money can only go back in cash.
    setRefundType(bill.customerId ? 'khata' : 'cash')
    setSuccessMessage('')
    setErrorMessage('')
  }

  const handleProcessReturn = async (e) => {
    e.preventDefault()
    if (!selectedBill || !currentItem || saving) return

    const qty = Number(returnQuantity) || 1
    const today = localDateString()
    const lineId = currentItem.lineId || null
    setSaving(true)
    setErrorMessage('')
    try {
      const saved = await onReturnProcessed({ saleId: selectedBill.id, lineId, productId: currentItem.productId, code: currentItem.code, name: currentItem.name, quantity: qty, condition, refundType, date: today })
      if (!saved) throw new Error('Could not process this return.')
      const amount = `Rs. ${Math.round(Number(saved.amount || 0)).toLocaleString()}`
      setSuccessMessage(refundType === 'khata' ? `Return saved. ${amount} taken off the customer’s khata.` : `Return saved. Give ${amount} back in cash.`)
      setSelectedBill(null)
    } catch (error) {
      setErrorMessage(error.message || 'Could not process this return.')
    } finally {
      setSaving(false)
    }
  }

  const selectedItems = itemsOf(selectedBill)
  const currentItem = selectedItems[selectedItemIndex]
  const alreadyReturned = currentItem ? returnedOf(selectedBill, currentItem) : 0
  const remainingQuantity = currentItem ? remainingOf(selectedBill, currentItem) : 0

  return (
    <main className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-12 py-6 sm:py-8 lg:py-10">
      <p className="text-[#78716c] text-xs sm:text-[13px] font-bold tracking-[3px] uppercase mb-1">
        YOUR WHOLESALE WORKSPACE · <span dir="rtl">{'\u0622\u067e \u06a9\u06cc \u062f\u06a9\u0627\u0646'}</span>
      </p>
      <h1 className="text-[#1c1917] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
        Customer returns <span className="text-lg sm:text-xl lg:text-2xl font-semibold text-[#78716c]" dir="rtl">{'\u06af\u0627\u06c1\u06a9 \u0648\u0627\u067e\u0633\u06cc'}</span>
      </h1>
      <p className="mt-1 text-xs sm:text-sm text-[#78716c] mb-6 sm:mb-8">
        Search by customer name, phone, bill number or pad number. · <span dir="rtl">گاہک کا نام، فون، بل نمبر یا پیڈ نمبر تلاش کریں</span>
      </p>

      {/* Success banner */}
      {successMessage && (
        <div className="flex items-center justify-between p-4 rounded-xl bg-[#fff7ed] border border-[#e4d7ce] text-[#ea580c] text-sm font-medium mb-6" role="status" ref={messageRef}>
          <span>✓ {successMessage}</span>
          <button type="button" className="text-lg leading-none cursor-pointer" onClick={() => setSuccessMessage('')}>×</button>
        </div>
      )}

      {/* Selected Bill Return Processor Card */}
      {selectedBill && (
        <section ref={formRef} className="scroll-mt-28 p-4 sm:p-6 lg:p-7 rounded-2xl bg-white border border-[#ea580c]/30 shadow-panel mb-6">
          <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#f5f5f4] mb-5">
            <div>
              <h2 className="text-[#1c1917] text-lg sm:text-xl font-bold">Process return for {selectedBill.number}</h2>
              <p className="text-xs sm:text-sm text-[#78716c] mt-0.5">
                Customer: <strong className="text-[#1c1917]">{customerNameForBill(selectedBill)}</strong> · Purchased on {selectedBill.date}
              </p>
            </div>
            <button
              type="button"
              className="w-8 h-8 grid place-items-center rounded-lg text-xl text-[#78716c] hover:bg-[#fff7ed] hover:text-[#1c1917] cursor-pointer"
              onClick={() => setSelectedBill(null)}
              aria-label="Cancel return"
            >
              ×
            </button>
          </div>

          <form onSubmit={handleProcessReturn} className="space-y-5">
            <div>
              <label className="block text-[#1c1917] text-sm font-semibold mb-2">Choose item to return</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {selectedItems.map((item, index) => (
                  <button
                    key={item.lineId || item.id || index}
                    type="button"
                    disabled={remainingOf(selectedBill, item) < 1}
                    aria-pressed={selectedItemIndex === index}
                    className={`disabled:opacity-50 disabled:cursor-not-allowed p-3.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col gap-1 ${
                      selectedItemIndex === index
                        ? 'border-[#ea580c] bg-[#f5ede7] shadow-xs'
                        : 'border-[#e7e5e4] hover:border-[#d6d3d1] bg-white'
                    }`}
                    onClick={() => {
                      setSelectedItemIndex(index)
                      setReturnQuantity(1)
                    }}
                  >
                    <strong className="text-[#1c1917] text-sm font-semibold">{item.name}</strong>
                    {item.shade && <span className="text-xs text-[#78716c]">{item.shade}</span>}
                    <span className="text-xs text-[#ea580c] font-medium">
                      Purchased: {item.quantity} {item.productType === 'tan' ? 'Tan' : 'suits'} @ Rs. {Math.round(Number(item.price ?? item.unitPrice ?? 0)).toLocaleString()}{item.productType === 'tan' ? ` / meter · ${item.metersPerTan} m / Tan` : ''}
                    </span>
                    <span className="text-xs text-[#57534e]">Can be returned: {remainingOf(selectedBill, item)}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="flex flex-col gap-1.5 text-xs sm:text-sm font-semibold text-[#1c1917]">
                Return quantity
                <input
                  type="number"
                  min="1"
                  max={remainingQuantity}
                  value={returnQuantity}
                  onChange={(e) => setReturnQuantity(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl border border-[#e7e5e4] text-sm focus:outline-none focus:border-[#ea580c]"
                  required
                />
              </label>

              <label className="flex flex-col gap-1.5 text-xs sm:text-sm font-semibold text-[#1c1917]">
                Condition
                <select
                  value={condition}
                  onChange={(e) => setCondition(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl border border-[#e7e5e4] text-sm focus:outline-none focus:border-[#ea580c]"
                >
                  <option value="sellable">Good: put back in stock</option>
                  <option value="damaged">Damaged: keep out of stock</option>
                </select>
              </label>

              <label className="flex flex-col gap-1.5 text-xs sm:text-sm font-semibold text-[#1c1917]">
                How to return the money
                <select
                  value={refundType}
                  onChange={(e) => setRefundType(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl border border-[#e7e5e4] text-sm focus:outline-none focus:border-[#ea580c]"
                >
                  {selectedBill.customerId && <option value="khata">Take off the customer’s khata</option>}
                  <option value="cash">Give cash back</option>
                </select>
              </label>
            </div>

            {errorMessage && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800">{errorMessage}</p>}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-4 border-t border-[#f5f5f4]">
              <span className="text-sm text-[#1c1917]">
                Amount to return:{' '}
                <strong className="text-base sm:text-lg text-[#ea580c] font-bold">
                  Rs.{' '}
                  {(currentItem ? returnRefundAmount(selectedBill, currentItem, Number(returnQuantity) || 1, alreadyReturned) : 0).toLocaleString()}
                </strong>
              </span>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  className="flex-1 sm:flex-none px-4 py-2 rounded-xl border border-[#e7e5e4] text-xs sm:text-sm font-semibold hover:bg-[#fff7ed] cursor-pointer"
                  onClick={() => setSelectedBill(null)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 sm:flex-none px-5 py-2 rounded-xl bg-[#ea580c] hover:bg-[#c2410c] disabled:opacity-50 text-white text-xs sm:text-sm font-bold shadow-sm cursor-pointer"
                  disabled={saving || !currentItem || remainingQuantity < 1 || Number(returnQuantity) > remainingQuantity}
                >
                  Save return
                </button>
              </div>
            </div>
          </form>
        </section>
      )}

      {/* Find original bill search card */}
      <section className="p-4 sm:p-6 rounded-2xl bg-white border border-[#e7e5e4] shadow-panel mb-6">
        <label className="block text-[#1c1917] text-sm sm:text-base font-semibold mb-2" htmlFor="returns-bill-search-input">
          Find original bill
        </label>
        <input
          id="returns-bill-search-input"
          className="w-full max-w-lg h-11 sm:h-12 px-4 rounded-xl border border-[#e7e5e4] bg-white text-[#1c1917] text-sm sm:text-base placeholder:text-[#7b857e] focus:outline-none focus:border-[#ea580c] focus:ring-3 focus:ring-[#ea580c]/15"
          type="search"
          placeholder="Customer name, phone, bill number or pad number"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <p className="mt-2 text-xs sm:text-sm text-[#78716c]">
          Select a bill, then choose the item that came back.
        </p>
      </section>

      {/* Matching Bills Table */}
      <section className="w-full overflow-x-auto rounded-2xl border border-[#e7e5e4] bg-white shadow-panel mb-6">
        <table className="w-full text-left text-xs sm:text-sm min-w-[600px]">
          <thead className="bg-[#fafaf9] border-b border-[#e7e5e4] text-[#78716c] uppercase text-[11px] font-bold tracking-wider">
            <tr>
              <th className="px-4 sm:px-6 py-3.5">BILL</th>
              <th className="px-4 sm:px-6 py-3.5">PAD NO.</th>
              <th className="px-4 sm:px-6 py-3.5">CUSTOMER</th>
              <th className="px-4 sm:px-6 py-3.5">PURCHASE DATE</th>
              <th className="px-4 sm:px-6 py-3.5">TOTAL</th>
              <th className="px-4 sm:px-6 py-3.5 text-right" aria-label="Action"></th>
            </tr>
          </thead>
          <tbody data-keyboard-list className="divide-y divide-[#f5f5f4]">
            {filteredBills.length ? (
              filteredBills.map((bill) => (
                <tr key={bill.id} data-keyboard-row tabIndex={0} className="hover:bg-[#fafaf9] transition-colors">
                  <td className="px-4 sm:px-6 py-4 font-bold text-[#1c1917]">{bill.number}</td>
                  <td className="px-4 sm:px-6 py-4 font-medium" data-no-translate>{padNumber(bill) || '—'}</td>
                  <td className="px-4 sm:px-6 py-4 font-medium" data-no-translate>{customerNameForBill(bill)}</td>
                  <td className="px-4 sm:px-6 py-4 text-[#78716c]">{bill.date}</td>
                  <td className="px-4 sm:px-6 py-4 font-semibold text-[#1c1917]">
                    Rs. {Math.round(Number(bill.total || 0)).toLocaleString()}
                  </td>
                  <td className="px-4 sm:px-6 py-4 text-right">
                    {itemsOf(bill).some((item) => remainingOf(bill, item) > 0) ? <button
                      data-keyboard-primary
                      type="button"
                      className="px-3.5 py-1.5 rounded-lg bg-[#ea580c] hover:bg-[#c2410c] text-white text-xs font-semibold shadow-xs cursor-pointer active:scale-95"
                      onClick={() => handleSelectBill(bill)}
                    >
                      Select bill →
                    </button> : <span className="text-[#78716c]">Fully returned</span>}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="px-4 sm:px-6 py-8 text-center text-[#78716c]">
                  No bills match "{searchQuery}".
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>

      {/* Previous returns section */}
      <section className="mt-8">
        <h2 className="text-[#1c1917] text-xl font-bold mb-4">Previous returns</h2>
        <div className="w-full overflow-x-auto rounded-2xl border border-[#e7e5e4] bg-white shadow-panel">
          <table className="w-full text-left text-xs sm:text-sm min-w-[700px]">
            <thead className="bg-[#fafaf9] border-b border-[#e7e5e4] text-[#78716c] uppercase text-[11px] font-bold tracking-wider">
              <tr>
                <th className="px-4 sm:px-6 py-3.5">RETURN</th>
                <th className="px-4 sm:px-6 py-3.5">ORIGINAL BILL</th>
                <th className="px-4 sm:px-6 py-3.5">DATE</th>
                <th className="px-4 sm:px-6 py-3.5">CUSTOMER</th>
                <th className="px-4 sm:px-6 py-3.5">CREDIT</th>
                <th className="px-4 sm:px-6 py-3.5">REFUND</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f5f5f4]">
              {returns.length ? (
                returns.map((ret) => (
                  <tr key={ret.id} className="hover:bg-[#fafaf9]">
                    <td className="px-4 sm:px-6 py-4 font-bold text-[#1c1917]"><span data-no-translate>{ret.itemName || 'Suits'}</span> × {ret.quantity}</td>
                    <td className="px-4 sm:px-6 py-4 font-medium">{ret.saleNumber}</td>
                    <td className="px-4 sm:px-6 py-4 text-[#78716c]">{ret.date}</td>
                    <td className="px-4 sm:px-6 py-4">
                      {customerNameForId(ret.customerId) || customerNameForBill(bills.find((bill) => bill.id === ret.saleId))}
                    </td>
                    <td className="px-4 sm:px-6 py-4 font-semibold text-[#ea580c]">
                      {ret.refundType === 'khata' ? `Rs. ${Math.round(Number(ret.amount || 0)).toLocaleString()}` : 'Rs. 0'}
                    </td>
                    <td className="px-4 sm:px-6 py-4 font-semibold text-red-700">
                      {ret.refundType === 'cash' ? `Rs. ${Math.round(Number(ret.amount || 0)).toLocaleString()}` : 'Rs. 0'}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-4 sm:px-6 py-8 text-center text-[#78716c]">
                    No previous returns found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  )
}
