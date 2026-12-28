import { ChevronDown, Eye, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import BulkReturnForm from './BulkReturnForm.jsx'
import OldItemReturn from './OldItemReturn.jsx'
import { bulkAmount } from '../../data/bulkItem.js'
import { cartNeededByProduct } from '../../data/cartStock.js'
import { cartCost, costIncomplete, lineCost } from './costView.js'

// Long enough to read a figure, short enough that it is gone again before the customer on the
// other side of the counter leans over.
const COST_VISIBLE_MS = 10000

export default function CurrentCart({ items, discount, discountInput, onDiscountChange, onAddReturn, onAddOldReturn, suppliers = [], onReturnAdded, onRemoveItem, onUpdateItem, onSaveBill, onHoldBill, onClear, purchasedItems = [], saleSubtotal: saleSubtotalProp, returnTotal: returnTotalProp, refundType = 'cash', canUseKhata = true, onRefundTypeChange, saving = false, products = [], canSeeCost = false, pricingMode = 'unit' }) {
  const [costOpen, setCostOpen] = useState(false)
  const [oldReturnOpen, setOldReturnOpen] = useState(false)
  const [returnItem, setReturnItem] = useState({ itemCode: '', quantity: 1, condition: 'Return' })
  const [returnError, setReturnError] = useState('')
  const [suggestionsOpen, setSuggestionsOpen] = useState(false)
  const saleItems = items.filter((item) => !item.isReturn && !item.returnQuantity)
  useEffect(() => {
    if (!costOpen) return undefined
    const timer = setTimeout(() => setCostOpen(false), COST_VISIBLE_MS)
    return () => clearTimeout(timer)
  }, [costOpen])
  const neededByProduct = cartNeededByProduct(items)
  const returnItems = items.filter((item) => item.isReturn || item.returnQuantity)
  const subtotal = Number(saleSubtotalProp ?? saleItems.reduce((sum, item) => sum + Number(item.quantity || 0) * Number(item.price || 0) * (item.productType === 'tan' ? Number(item.metersPerTan || 0) : 1), 0))
  const returnTotal = Number(returnTotalProp ?? returnItems.reduce((sum, item) => sum + Number(item.quantity || 0) * Math.abs(Number(item.price || 0)) * (item.productType === 'tan' ? Number(item.metersPerTan || 0) : 1), 0))
  const settlementBalance = subtotal - Number(discount || 0) - returnTotal
  const buyingTotal = cartCost(items, products)
  const costUnknown = costIncomplete(items, products)
  const total = Math.max(0, settlementBalance)
  const itemCount = saleItems.reduce((sum, item) => sum + item.quantity, 0)
  const [selectedPurchasedItem, setSelectedPurchasedItem] = useState(null)

  const handleChange = (field, value) => {
    setReturnItem((previous) => ({ ...previous, [field]: value }))
    if (field === 'itemCode') setSelectedPurchasedItem(null)
    if (returnError) setReturnError('')
  }
  const itemSuggestions = purchasedItems.filter((item) => {
    const query = returnItem.itemCode.trim().toLowerCase()
    if (!query) return false
    const code = item.code || item.articleNumber || item.article || item.name || ''
    return `${code} ${item.name || ''}`.toLowerCase().includes(query)
  }).slice(0, 8)
  const handleReturn = (event) => {
    event.preventDefault()
    const code = returnItem.itemCode.trim()
    const quantity = Number(returnItem.quantity)
    if (!code) {
      setReturnError('')
      onReturnAdded?.()
      return
    }
    if (!Number.isInteger(quantity) || quantity <= 0) {
      setReturnError('')
      onReturnAdded?.()
      return
    }
    const codeMatches = (item) => [item.code, item.articleNumber, item.id, item.name]
      .filter(Boolean)
      .some((value) => String(value).trim().toLowerCase() === code.toLowerCase())
    const matchingPurchases = purchasedItems.filter((item) => codeMatches(item))
    const purchasedItem = selectedPurchasedItem && codeMatches(selectedPurchasedItem)
      ? selectedPurchasedItem
      : matchingPurchases.length === 1 ? matchingPurchases[0] : null
    if (!purchasedItem) {
      setReturnError('Choose the exact previous sale and item from the suggestions.')
      return
    }
    const alreadyAddedHere = returnItems.filter((item) => item.originalSaleId === purchasedItem.originalSaleId && item.originalSaleLineId === purchasedItem.lineId)
      .reduce((sum, item) => sum + Number(item.returnQuantity ?? item.quantity ?? 0), 0)
    const remainingReturnQuantity = Math.max(0, Number(purchasedItem.remainingReturnQuantity || 0) - alreadyAddedHere)
    if (quantity > remainingReturnQuantity) {
      setReturnError(`Only ${remainingReturnQuantity} item(s) remain returnable from ${purchasedItem.originalSaleNumber || 'that sale'}.`)
      return
    }
    const added = onAddReturn({
      code,
      quantity,
      condition: returnItem.condition,
      originalSaleId: purchasedItem.originalSaleId,
      originalSaleLineId: purchasedItem.lineId,
    })
    if (added === false) return
    setReturnItem((previous) => ({ ...previous, itemCode: '', quantity: 1 }))
    setSelectedPurchasedItem(null)
    setReturnError('')
    onReturnAdded?.()
  }

  return (
    <section className="p-3 sm:p-4 lg:p-5 rounded-2xl bg-white border border-[#e7e5e4] shadow-panel hover:border-[#ea580c]/20 hover:shadow-panel-hover transition-all flex flex-col">
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#f5f5f4]">
        <h2 className="text-[#1c1917] text-lg sm:text-xl lg:text-2xl font-semibold leading-tight">
          Current cart
        </h2>
        <span className="px-3 py-1 rounded-lg bg-[#ffedd5] text-[#9a3412] text-xs sm:text-sm font-semibold whitespace-nowrap">
          {itemCount} items
        </span>
        {canSeeCost && <button
          type="button"
          onClick={() => setCostOpen((open) => !open)}
          aria-pressed={costOpen}
          aria-label={costOpen ? 'Hide buying prices' : 'Show buying prices'}
          title="Buying price"
          className={`ml-1 shrink-0 rounded-lg border p-1.5 cursor-pointer ${costOpen ? 'border-[#ea580c] bg-[#fff7ed] text-[#ea580c]' : 'border-transparent text-[#cdc7c3] hover:text-[#78716c]'}`}
        >
          <Eye size={15} />
        </button>}
      </div>

      {saleItems.length ? (
        <div data-keyboard-scope className="divide-y divide-[#f5f5f4] my-3">
          {saleItems.map((item) => (
            <div className="py-3 flex flex-col gap-3 text-sm" key={item.id}>
              <div className="flex-1 min-w-0">
                <strong className="block whitespace-normal break-words text-[#1c1917] font-semibold text-sm sm:text-base">{item.productType === 'tan' ? item.name : (() => { const raw = item.articleNumber || item.article || item.code || ''; return /^sku-/i.test(raw) ? (item.name || raw) : (raw || item.name) })()} {item.productType === 'tan' && <span className="ml-1 rounded bg-[#f3ead7] px-2 py-0.5 text-[10px] text-[#765a30]">Tan</span>}</strong>
                {item.productType === 'tan' ? <small className="block text-[#78716c] text-xs">Type: {item.tanType} · Batch: {item.batchNumber} · {item.metersPerTan} m / Tan</small> : <small className="block whitespace-normal break-words text-[#78716c] text-xs font-medium">Brand Name: {item.name}</small>}
                {item.stockUnavailable
                  ? <small className="mt-0.5 block text-xs font-semibold text-red-700">No longer in stock — remove this item to save the bill.</small>
                  : item.availableQuantity == null ? null
                  : Number(neededByProduct.get(item.productId) || 0) > Number(item.availableQuantity)
                    ? <small className="mt-0.5 block text-xs font-semibold text-red-700">Only {Number(item.availableQuantity)} available, cart has {Number(neededByProduct.get(item.productId))}.</small>
                    : <small className="mt-0.5 block text-xs text-[#78716c]">Available: {Number(item.availableQuantity)}{item.productType === 'tan' ? ' Tan' : ''}</small>}
                {costOpen && <small className="mt-0.5 block text-xs font-semibold text-[#8a5a12]">Bought for Rs. {lineCost(item, products).toLocaleString()}</small>}
              </div>

              <div className="flex flex-wrap items-center justify-start gap-3 self-start max-w-full">
                <label className="flex items-center gap-1.5 text-xs text-[#78716c] font-semibold">
                  {item.productType === 'tan' ? 'Qty (Tan)' : 'Qty'}
                  <input
                    type="number"
                    min="1"
                    step={item.productType === 'tan' ? '1' : undefined}
                    max={item.productType === 'tan' ? item.availableQuantity : undefined}
                    className="w-14 h-8 px-1.5 text-center rounded-lg border border-[#e7e5e4] text-sm text-[#1c1917] font-medium focus:outline-none focus:border-[#ea580c]"
                    value={item.quantity}
                    onFocus={() => { if (Number(item.quantity) === 1) onUpdateItem(item.id, 'quantity', '') }}
                    onKeyDown={(event) => {
                      if (['ArrowUp', 'ArrowDown'].includes(event.key)) event.preventDefault()
                    }}
                    onChange={(event) => onUpdateItem(item.id, 'quantity', event.target.value)}
                    onBlur={() => { if (item.quantity === '') onUpdateItem(item.id, 'quantity', '1') }}
                  />
                </label>

                <label className="flex items-center gap-1.5 text-xs text-[#78716c] font-semibold">
                  {item.productType === 'tan' ? 'Per meter (Rs.)' : item.bulkItem ? 'Total (Rs.)' : 'Rate'}
                  <input
                    type="number"
                    min="0"
                    className="w-20 h-8 px-1.5 text-center rounded-lg border border-[#e7e5e4] text-sm text-[#1c1917] font-medium focus:outline-none focus:border-[#ea580c]"
                    value={(item.bulkItem ? bulkAmount(item) : item.price) || ''}
                    placeholder="0"
                    onChange={(event) => onUpdateItem(item.id, item.bulkItem ? 'amount' : 'price', event.target.value)}
                  />
                </label>

                <div className="text-right min-w-[70px]">
                  <strong className="block text-[#1c1917] text-sm sm:text-base font-bold">
                    Rs. {((Number(item.quantity) || 0) * (Number(item.price) || 0) * (item.productType === 'tan' ? Number(item.metersPerTan || 0) : 1)).toLocaleString()}
                  </strong>
                </div>

                <button
                  type="button"
                  aria-label={`Remove ${item.name}`}
                  className="w-8 h-8 grid place-items-center rounded-lg border border-[#e7e5e4] text-[#78716c] hover:text-red-600 hover:border-red-200 hover:bg-red-50 transition-colors cursor-pointer"
                  onClick={() => onRemoveItem(item.id)}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="py-6 text-center text-[#7b857e] text-sm sm:text-base font-normal">
          Your added items will appear here.
        </p>
      )}

      {/* Return section */}
      {<section className="mt-4 p-4 rounded-xl bg-[#f8faf4] border border-[#e7e5e4]" aria-labelledby="return-customer-heading">
        <div className="flex items-center justify-between gap-3 mb-2">
          <h3 id="return-customer-heading" className="text-[#1c1917] text-sm sm:text-base font-semibold leading-snug">
            {pricingMode === 'total' ? 'Return suits (total)' : 'Return item from this customer'}
          </h3>
          <span className="px-2.5 py-0.5 rounded-md bg-[#ffedd5] text-[#9a3412] text-xs font-semibold whitespace-nowrap">
            {returnItems.length} {returnItems.length === 1 ? 'return' : 'returns'}
          </span>
        </div>
        {pricingMode === 'total' ? <BulkReturnForm onAdd={(item) => { onAddOldReturn(item); onReturnAdded?.() }} disabled={saving} /> : <>
        <p className="text-xs text-[#7b746f] mb-3">
          Select an item from the customer’s previous sale to add it to this return or exchange.
        </p>

        <button type="button" disabled={saving} onClick={() => setOldReturnOpen(true)} className="mb-4 w-full rounded-lg border-2 border-[#ea580c] bg-white p-3 text-sm font-bold text-[#ea580c]">+ Return old item</button>
        {oldReturnOpen && <OldItemReturn suppliers={suppliers} onClose={() => setOldReturnOpen(false)} onAdd={onAddOldReturn} />}
        <form className="space-y-3" onSubmit={handleReturn}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <label className="relative flex flex-col gap-1 text-xs font-semibold text-[#1c1917]">
              Item code
              <input
                id="sale-return-code"
                name="returnCode"
                type="text"
                autoComplete="off"
                placeholder="Scan / type code"
                className="w-full h-10 px-3 rounded-lg border border-[#e0dcd9] bg-white text-xs sm:text-sm text-[#1c1917] focus:outline-none focus:border-[#ea580c]"
                value={returnItem.itemCode}
                onChange={(event) => { handleChange('itemCode', event.target.value); setSuggestionsOpen(true) }}
              />
              {suggestionsOpen && itemSuggestions.length > 0 && <div className="absolute z-40 left-0 right-0 top-full mt-1 max-h-44 overflow-y-auto rounded-lg border border-[#e7e5e4] bg-white shadow-lg">
                {itemSuggestions.map((item) => {
                  const code = item.code || item.articleNumber || item.article || item.name
                  return code ? <button key={`${item.originalSaleId}-${item.lineId || code}`} type="button" className="block w-full px-3 py-2 text-left text-xs text-[#1c1917] hover:bg-[#ffedd5]" onMouseDown={(event) => event.preventDefault()} onClick={() => { setReturnItem((previous) => ({ ...previous, itemCode: code })); setSelectedPurchasedItem(item); setSuggestionsOpen(false) }}><strong>{code}</strong>{item.name && item.name !== code ? <span className="ml-2 text-[#78716c]">{item.name}</span> : null}<small className="ml-2 text-[#78716c]">Bill {item.originalSaleNumber} · {item.remainingReturnQuantity} returnable</small></button> : null
                })}
              </div>}
            </label>
            <label className="flex flex-col gap-1 text-xs font-semibold text-[#1c1917]">
              Quantity
              <input
                name="returnQuantity"
                type="number"
                min="1"
                step="1"
                className="w-full h-10 px-3 rounded-lg border border-[#e0dcd9] bg-white text-xs sm:text-sm text-[#1c1917] focus:outline-none focus:border-[#ea580c]"
                value={returnItem.quantity}
                placeholder="1"
                onFocus={() => { if (Number(returnItem.quantity) === 1) handleChange('quantity', '') }}
                onBlur={() => { if (returnItem.quantity === '') handleChange('quantity', '1') }}
                onKeyDown={(event) => {
                      if (['ArrowUp', 'ArrowDown'].includes(event.key)) event.preventDefault()
                    }}
                    onChange={(event) => handleChange('quantity', event.target.value)}
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-2.5 items-end">
            <label className="flex flex-col gap-1 text-xs font-semibold text-[#1c1917]">
              Condition
              <div className="relative">
                <select
                  name="condition"
                  className="w-full h-10 pl-3 pr-8 rounded-lg border border-[#e0dcd9] bg-white text-xs sm:text-sm text-[#1c1917] appearance-none focus:outline-none focus:border-[#ea580c]"
                  value={returnItem.condition}
                  onChange={(event) => handleChange('condition', event.target.value)}
                >
                  <option>Replace</option>
                  <option>Defective</option>
                  <option>Return</option>
                  <option>Suits</option>
                  <option>Value</option>
                </select>
                <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#78716c] pointer-events-none" />
              </div>
            </label>

            <button
              className="w-full sm:w-auto h-10 px-4 rounded-lg bg-[#ea580c] hover:bg-[#c2410c] text-white text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap shadow-xs active:scale-98"
              type="submit"
            >
              Add return
            </button>
          </div>
        </form>

        {returnError && (
          <p className="mt-2 text-xs text-red-600 font-medium" role="alert">
            {returnError}
          </p>
        )}
        </>}
      </section>}

      {returnItems.length > 0 && (
        <ul className="mt-3 divide-y divide-[#f5f5f4] border border-[#e5e9df] rounded-xl p-2 bg-white" aria-label="Added return items">
          {returnItems.map((item) => (
            <li className="py-2 px-1 flex items-center justify-between gap-2 text-xs sm:text-sm text-[#1c1917]" key={item.id}>
              <div>
                <strong className="block font-semibold">{item.returnCode || item.name}</strong>
                <small className="text-[#78716c]">
                  {item.quantity} {item.bulkItem ? 'suits' : item.quantity === 1 ? 'item' : 'items'} · {item.returnLabel || (item.returnCondition === 'sellable' ? 'Return' : item.returnCondition === 'damaged' ? 'Defective' : 'Replace')}
                </small>
              </div>
              <div className="flex items-center gap-3">
                <strong className="text-red-700">Rs. {(item.quantity * Math.abs(item.price)).toLocaleString()}</strong>
                <button
                  type="button"
                  aria-label={`Remove return ${item.returnCode || item.name}`}
                  className="w-7 h-7 grid place-items-center rounded-md border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 transition-colors"
                  onClick={() => onRemoveItem(item.id)}
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Totals Calculation */}
      <div className="mt-6 space-y-3 pt-4 border-t border-[#f5f5f4]">
        <div className="flex justify-between items-center text-sm sm:text-base text-[#44403c]">
          <span>Sale subtotal</span>
          <strong className="font-bold">Rs. {Math.round(subtotal).toLocaleString()}</strong>
        </div>

        {costOpen && <div className="rounded-lg bg-[#fdf8ef] px-3 py-2 text-xs font-semibold text-[#8a5a12]">
          <div className="flex justify-between"><span>Bought for</span><strong>Rs. {buyingTotal.toLocaleString()}</strong></div>
          {/* What the bill earns if it is settled as it stands, discount and returns included. */}
          <div className="flex justify-between mt-0.5"><span>Profit at this price</span><strong>Rs. {(settlementBalance - buyingTotal).toLocaleString()}</strong></div>
          {costUnknown && <p className="mt-1 font-medium">An item has no buying price recorded, so the profit is higher than it looks.</p>}
        </div>}

        <div className="flex flex-col gap-1.5">
          <label className="text-xs sm:text-sm font-semibold text-[#44403c]">
            Discount (Rs.) <span dir="rtl" className="text-[10px] font-medium text-[#78716c]">{'\u0631\u0639\u0627\u06cc\u062a'}</span>
          </label>
          <input
            type="number"
            className="w-full h-10 sm:h-11 px-3.5 rounded-xl border border-[#e7e5e4] text-sm sm:text-base text-[#44403c] focus:outline-none focus:border-[#ea580c] focus:ring-2 focus:ring-[#ea580c]/15"
            id="sale-discount"
            value={discountInput ?? String(discount || '')}
            placeholder="0"
            onKeyDown={(event) => {
              if (event.isComposing || event.ctrlKey || event.altKey || event.metaKey) return
              if (!['Enter', 'PageUp', 'PageDown', 'ArrowUp', 'ArrowDown'].includes(event.key)) return
              event.preventDefault()
              const root = event.currentTarget.closest('main')
              if (event.key === 'Enter') {
                event.stopPropagation()
                if (!event.repeat && !event.shiftKey) root?.querySelector('#sale-save-preview:not(:disabled)')?.click()
                return
              }
              if (event.key === 'ArrowUp' || event.key === 'PageUp') root?.querySelector('#sale-return-code')?.focus()
              if (event.key === 'ArrowDown') root?.querySelector('#sale-save-preview:not(:disabled)')?.focus()
            }}
            onChange={(event) => onDiscountChange(event.target.value)}
            min="0"
            max={Math.max(0, subtotal)}
          />
        </div>
        {returnItems.length > 0 && <div className="flex justify-between items-center text-sm text-[#44403c]">
          <span>Returned goods value</span>
          <strong className="font-bold">− Rs. {returnTotal.toLocaleString()}</strong>
        </div>}
      </div>

      {settlementBalance < 0 && <div className="mb-3 p-3 rounded-xl bg-blue-50 border border-blue-200 text-blue-900 text-sm font-semibold">
        Refund Payable to Customer: Rs. {Math.abs(settlementBalance).toLocaleString()}
        <label className="mt-3 grid gap-1.5 text-xs font-medium">
          Refund method
          <select value={refundType} onChange={(event) => onRefundTypeChange?.(event.target.value)} className="h-10 w-full min-w-0 px-2 rounded-lg border border-blue-200 bg-white">
            <option value="khata" disabled={!canUseKhata}>Take off the customer’s khata</option>
            <option value="cash">Cash refund</option>
          </select>
        </label>
        {!canUseKhata && <p className="mt-2 text-xs font-medium">Enter the customer name to take it off the khata.</p>}
      </div>}
      {settlementBalance > 0 && returnItems.length > 0 && <p className="mb-3 p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-sm font-semibold">
        Additional Payment Due from Customer: Rs. {settlementBalance.toLocaleString()}
      </p>}
      {settlementBalance === 0 && returnItems.length > 0 && <p className="mb-3 p-3 rounded-xl bg-[#fff7ed] border border-[#e4d7ce] text-[#ea580c] text-sm font-semibold">
        No Additional Payment or Refund Required.
      </p>}

      <div className="my-3 p-3 sm:p-4 rounded-xl bg-[#f7efe9] border border-[#ebdfd7] flex justify-between items-center">
        <span className="text-xs sm:text-sm font-semibold text-[#1c1917] uppercase tracking-wider">{settlementBalance < 0 ? 'Refund amount' : 'Amount due'}</span>
        <strong className="shrink-0 whitespace-nowrap pl-2 text-xl sm:text-2xl lg:text-3xl font-bold text-[#ea580c]">
          Rs. {Math.round(Math.abs(settlementBalance)).toLocaleString()}
        </strong>
      </div>

      {/* Actions */}
      <div className="space-y-3 mt-auto">
        <button
          className="w-full h-12 sm:h-14 rounded-xl bg-[#ea580c] hover:bg-[#c2410c] disabled:opacity-50 disabled:cursor-not-allowed text-white text-base sm:text-lg font-bold transition-all shadow-md active:scale-98 cursor-pointer flex items-center justify-center gap-2"
          type="button"
          disabled={!items.length || saving}
          id="sale-save-preview"
          onClick={() => onSaveBill({ subtotal, discount, total, items, refundType })}
        >
          {saving ? <>{'\u0645\u062d\u0641\u0648\u0638 \u06c1\u0648 \u0631\u06c1\u0627 \u06c1\u06d2'} Saving…</> : <>Save & preview bill · <span dir="rtl">{'\u0628\u0644 \u0645\u062d\u0641\u0648\u0638 \u06a9\u0631\u06cc\u06ba'}</span> →</>}
        </button>

        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            className="h-11 rounded-xl border border-[#e7e5e4] bg-white hover:bg-[#fff7ed] disabled:opacity-50 disabled:cursor-not-allowed text-[#1c1917] text-xs sm:text-sm font-semibold transition-all cursor-pointer active:scale-98"
            disabled={!items.length || saving}
            onClick={() => onHoldBill('held')}
          >
            Hold bill <span dir="rtl" className="text-[9px]">{'\u0631\u0648\u06a9\u06cc\u06ba'}</span>
          </button>
          <button
            type="button"
            className="h-11 rounded-xl border border-[#e7e5e4] bg-white hover:bg-[#fff7ed] disabled:opacity-50 disabled:cursor-not-allowed text-[#1c1917] text-xs sm:text-sm font-semibold transition-all cursor-pointer active:scale-98"
            disabled={!items.length || saving}
            onClick={() => onHoldBill('quotation')}
          >
            Save quote <span dir="rtl" className="text-[9px]">{'\u06a9\u0648\u0679\u06cc\u0634\u0646'}</span>
          </button>
          <button
            type="button"
            className="h-11 rounded-xl border border-[#e7e5e4] bg-white hover:bg-red-50 hover:text-red-700 hover:border-red-200 disabled:opacity-50 disabled:cursor-not-allowed text-[#1c1917] text-xs sm:text-sm font-semibold transition-all cursor-pointer active:scale-98"
            disabled={!items.length || saving}
            onClick={onClear}
          >
            Clear
          </button>
        </div>
      </div>
    </section>
  )
}
