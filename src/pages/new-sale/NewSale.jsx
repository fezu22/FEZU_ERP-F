import { cartStockProblemMessage, cartStockProblems, refreshCartStock } from '../../data/cartStock.js'

import { returnRefundAmount } from '../../data/inputValidation.js'
import { useEffect, useRef, useState } from 'react'
import CustomerInvoice from '../../components/CustomerInvoice/CustomerInvoice.jsx'
import CurrentCart from '../../components/CurrentCart/CurrentCart.jsx'
import CreditCustomerDialog from '../../components/CreditCustomerDialog/CreditCustomerDialog.jsx'
import { isUsablePhone } from '../../data/customerSuggestions.js'
import AddItem from '../../components/AddItem/AddItem.jsx'
import Payment from '../../components/Payment/Payment.jsx'
import { calculatePaymentSummary } from '../../data/paymentCalculations.js'
import { bulkAmount, updateBulkItem } from '../../data/bulkItem.js'
import { markBulkSuits, prepareSaleDraft } from '../../data/saleDraft.js'
import { sellableProducts } from '../../data/sellableStock.js'

const paymentMethodForDraft = (draft) => {
  const values = ['cash', 'bank', 'cheque'].filter((method) => Number(draft?.payments?.[method === 'bank' ? 'bankTransfer' : method] ?? draft?.payments?.[method] ?? 0) > 0)
  return values.length > 1 ? 'split' : values[0] || 'cash'
}
const newSaleCheque = (values = {}) => ({ id: values.id || `sale-cheque-${Date.now()}-${Math.random()}`, number: values.number || values.chequeNumber || '', bank: values.bank || values.bankName || '', amount: String(values.amount ?? ''), issued: values.issued || values.chequeDate || '', expectedClearanceDate: values.expectedClearanceDate || values.dueDate || '' })

const loadSavedDraft = (draftKey) => {
  if (!draftKey) return null
  try { return markBulkSuits(JSON.parse(localStorage.getItem(`katasys-draft-${draftKey}`))) } catch { return null }
}

export default function NewSale({ customers, suppliers = [], products = [], bills = [], returns = [], selectedCustomerId, onCustomerChange, onNewCustomer, onSaveBill, onHoldBill, initialDraft, onDraftLoaded, businessDate, editingBillId, canSeeCost = false, draftKey, onDraftChange }) {
  const draft = initialDraft || loadSavedDraft(draftKey)
  const [items, setItems] = useState(() => prepareSaleDraft(draft).items)
  const [discount, setDiscount] = useState(() => String(draft?.discount ?? ''))
  const [refundType, setRefundType] = useState(() => draft?.refundType || '')
  const [payments, setPayments] = useState(() => ({
    cash: String(draft?.payments?.cash ?? ''),
    bank: String(draft?.payments?.bankTransfer ?? draft?.payments?.bank ?? ''),
    cheque: String(draft?.payments?.cheque ?? ''),
  }))
  const [chequeDetails, setChequeDetails] = useState(() => ({
    chequeNumber: draft?.payments?.chequeDetails?.chequeNumber ?? draft?.chequeDetails?.chequeNumber ?? draft?.cheque?.chequeNumber ?? draft?.cheque?.number ?? '',
    bankName: draft?.payments?.chequeDetails?.bankName ?? draft?.chequeDetails?.bankName ?? draft?.cheque?.bankName ?? draft?.cheque?.bank ?? '',
    chequeDate: draft?.payments?.chequeDetails?.chequeDate ?? draft?.chequeDetails?.chequeDate ?? draft?.cheque?.chequeDate ?? draft?.cheque?.issued ?? '',
    dueDate: draft?.payments?.chequeDetails?.dueDate ?? draft?.chequeDetails?.dueDate ?? draft?.cheque?.dueDate ?? draft?.cheque?.expectedClearanceDate ?? '',
  }))
  const [cheques, setCheques] = useState(() => {
    const saved = draft?.cheques ?? draft?.payments?.cheques
    if (Array.isArray(saved) && saved.length) return saved.map((entry) => newSaleCheque(entry))
    const legacy = draft?.payments?.chequeDetails ?? draft?.chequeDetails ?? draft?.cheque ?? {}
    return [newSaleCheque({ ...legacy, amount: draft?.payments?.cheque ?? '' })]
  })
  const [bankDetails, setBankDetails] = useState(() => draft?.payments?.bankDetails ?? draft?.bankDetails ?? { bankName: '', accountNumber: '' })
  const [paymentMethod, setPaymentMethod] = useState(() => paymentMethodForDraft(draft))
  const [saleMessage, setSaleMessage] = useState('')
  const [paidInvoiceNumber, setPaidInvoiceNumber] = useState(() => draft?.padInvoiceNumber ?? draft?.paidInvoiceNumber ?? '')
  const [customerName, setCustomerName] = useState(() => draft?.walkInCustomerDetails?.name ?? draft?.customerDetails?.name ?? draft?.customerName ?? draft?.customer ?? '')
  const [phone, setPhone] = useState(() => draft?.customerPhone ?? '')
  const [address, setAddress] = useState(() => draft?.customerAddress ?? '')
  const [saving, setSaving] = useState(false)
  // Empty means today, so a page left open overnight does not keep yesterday's date.
  const [chosenDate, setChosenDate] = useState(() => editingBillId ? initialDraft?.date || '' : initialDraft ? '' : draft?.saleDate || '')
  const saleDate = chosenDate || businessDate
  const [creditBill, setCreditBill] = useState(null)
  const [pricingMode, setPricingMode] = useState('unit')
  const savingRef = useRef(false)
  const idempotencyRef = useRef(null)
  const sectionEnterRef = useRef(null)
  const saleRootRef = useRef(null)
  const draftTimerRef = useRef(null)
  const filledCustomerRef = useRef(draft && !initialDraft ? draft.customerId || 'walk-in' : null)

  useEffect(() => {
    if (editingBillId || !draftKey) return
    clearTimeout(draftTimerRef.current)
    draftTimerRef.current = setTimeout(() => {
      const hasContent = items.length > 0 || discount || payments.cash || payments.bank || payments.cheque || customerName.trim() || phone.trim() || address.trim() || paidInvoiceNumber.trim() || (selectedCustomerId && selectedCustomerId !== 'walk-in')
      if (hasContent) {
        try {
          localStorage.setItem(`katasys-draft-${draftKey}`, JSON.stringify({
            items, discount, payments: { cash: payments.cash, bank: payments.bank, cheque: payments.cheque, bankDetails, chequeDetails },
            cheques, paymentMethod, refundType, padInvoiceNumber: paidInvoiceNumber,
            customerId: selectedCustomerId, customerPhone: phone, customerAddress: address, customerName, saleDate: chosenDate,
          }))
        } catch {}
      } else {
        try { localStorage.removeItem(`katasys-draft-${draftKey}`) } catch {}
      }
      onDraftChange?.(draftKey, hasContent)
    }, 600)
    return () => clearTimeout(draftTimerRef.current)
  }, [items, discount, payments, cheques, bankDetails, chequeDetails, paymentMethod, refundType, paidInvoiceNumber, selectedCustomerId, phone, address, customerName, chosenDate, draftKey, editingBillId])

  // A tab's draft brings its own customer back.
  useEffect(() => {
    if (!initialDraft && draftKey) onCustomerChange(draft?.customerId || selectedCustomerId || 'walk-in')
  }, [])

  useEffect(() => {
    const focusCustomer = () => {
      const customer = saleRootRef.current?.querySelector('#customer-select')
      customer?.focus({ preventScroll: true })
    }
    focusCustomer()
    const recoverSaleFocus = (event) => {
      if (!['PageDown', 'PageUp'].includes(event.key) || event.isComposing || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return
      if (document.querySelector('[aria-modal="true"]')) return
      if (saleRootRef.current?.contains(event.target) && event.target.closest?.('[data-sale-step]')) return
      event.preventDefault()
      event.stopPropagation()
      focusCustomer()
    }
    document.addEventListener('keydown', recoverSaleFocus, true)
    return () => document.removeEventListener('keydown', recoverSaleFocus, true)
  }, [])

  const handleSectionNavigation = (event) => {
    if (event.isComposing || event.ctrlKey || event.altKey || event.metaKey) return
    const section = event.target.closest?.('[data-sale-step]')
    if (!section) return
    if (section.dataset?.saleStep === 'article' && event.key === 'Tab' && !event.shiftKey) {
      event.preventDefault()
      event.stopPropagation()
      sectionEnterRef.current = null
      const payment = event.currentTarget.querySelector('[data-sale-step="payment"]')
      const method = payment?.querySelector('input[name="sale-payment-method"]:checked')
        || payment?.querySelector('input[name="sale-payment-method"]')
      method?.focus({ preventScroll: true })
      return
    }
    if (section.dataset?.saleStep === 'customer' && event.target.id === 'address' && event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      event.stopPropagation()
      sectionEnterRef.current = null
      const search = event.currentTarget.querySelector('#sale-item-search')
      search?.focus({ preventScroll: true })
      return
    }
    if (event.target.id === 'sale-discount' && event.key === 'Enter') {
      sectionEnterRef.current = null
      return
    }
    const backward = event.key === 'PageUp' || event.shiftKey && event.key === 'Backspace'
    const pageForward = event.key === 'PageDown'
    const doubleEnterStart = section.dataset?.saleStep === 'customer' && event.target.id === 'customer-select'
    if (!backward && !pageForward && (event.key !== 'Enter' || event.shiftKey)) {
      sectionEnterRef.current = null
      return
    }
    if (event.repeat) {
      event.preventDefault()
      return
    }
    const now = event.timeStamp
    const previous = sectionEnterRef.current
    if (event.key === 'Enter' && !doubleEnterStart) {
      sectionEnterRef.current = null
      return
    }
    if (section.dataset?.saleStep === 'article' && (backward || pageForward)) {
      const form = section.querySelector('form')
      const fields = [...form.querySelectorAll('#sale-item-search, input[name="quantity"], input[name="price"], button[type="submit"]')]
      const index = fields.indexOf(event.target)
      if (index >= 0 && (pageForward && index === 0 || backward && index > 0)) {
        sectionEnterRef.current = null
        // Let AddItem handle movement between its own controls. The capture
        // handler only owns jumps from the item section into payment.
        return
      }
      if (pageForward && index > 0 || backward && index === 0) {
        sectionEnterRef.current = null
      }
    }
    if (!backward && !pageForward && (!previous || previous.section !== section || now - previous.time > 500)) {
      sectionEnterRef.current = { section, time: now }
      return
    }
    sectionEnterRef.current = null
    event.preventDefault()
    event.stopPropagation()
    if (section.dataset?.saleStep === 'cart' && ['PageUp', 'PageDown'].includes(event.key)) {
      let selector = null
      if (event.key === 'PageUp' && event.target.id === 'sale-discount') selector = '#sale-return-code'
      if (event.key === 'PageUp' && event.target.id === 'sale-save-preview') selector = '#sale-discount'
      if (event.key === 'PageDown' && event.target.id !== 'sale-discount' && event.target.id !== 'sale-save-preview') selector = '#sale-discount'
      if (event.key === 'PageDown' && event.target.id === 'sale-discount') selector = '#sale-save-preview:not(:disabled)'
      if (selector) {
        const target = section.querySelector(selector)
        target?.focus({ preventScroll: true })
        if (selector === '#sale-discount' && target) target.select?.()
        return
      }
    }
    const sections = [...event.currentTarget.querySelectorAll('[data-sale-step]')]
    const next = sections[sections.indexOf(section) + (backward ? -1 : 1)]
    if (!next) return
    if (!backward && !pageForward && event.target.matches?.('button[type="submit"]')) {
      const form = event.target.closest('form')
      if (form && !form.reportValidity()) return
      form?.requestSubmit(event.target)
    }
    const targets = {
      customer: '#customer-select',
      article: '#sale-item-search',
      payment: 'input[name="sale-payment-method"]:checked',
      cart: 'input[max]',
    }
    const control = next.querySelector(targets[next.dataset?.saleStep] || 'input, select')
    control?.focus({ preventScroll: true })
  }

  useEffect(() => {
    if (initialDraft) {
      document.getElementById('customer-select')?.focus()
      onDraftLoaded?.()
    }
  }, [initialDraft, onDraftLoaded])

  useEffect(() => {
    const customer = customers.find((entry) => entry.id === selectedCustomerId)
    if (initialDraft) {
      filledCustomerRef.current = selectedCustomerId
      setCustomerName(initialDraft.walkInCustomerDetails?.name ?? initialDraft.customerDetails?.name ?? initialDraft.customer ?? customer?.name ?? '')
      setPhone(initialDraft.customerPhone ?? customer?.phone ?? customer?.mobile ?? customer?.mobileNumber ?? customer?.phoneNumber ?? customer?.customerPhone ?? customer?.contact ?? '')
      setAddress(initialDraft.customerAddress ?? customer?.address ?? customer?.addressLine ?? customer?.customerAddress ?? customer?.location ?? customer?.city ?? '')
      return
    }
    // Customers are reloaded in the background, so only a newly chosen customer may refill these fields.
    if (filledCustomerRef.current === selectedCustomerId || (selectedCustomerId && selectedCustomerId !== 'walk-in' && !customer)) return
    filledCustomerRef.current = selectedCustomerId
    if (customer) setCustomerName(customer.name || '')
    else if (selectedCustomerId !== 'walk-in') setCustomerName('')
    setPhone(customer?.phone ?? customer?.mobile ?? customer?.mobileNumber ?? customer?.phoneNumber ?? customer?.customerPhone ?? customer?.contact ?? '')
    setAddress(customer?.address ?? customer?.addressLine ?? customer?.customerAddress ?? customer?.location ?? customer?.city ?? '')
  }, [customers, selectedCustomerId])

  const handleCustomerNameChange = (value) => {
    setCustomerName(value)
    const exactMatch = customers.find((customer) => customer.active !== false && customer.name.trim().toLowerCase() === value.trim().toLowerCase())
    onCustomerChange(exactMatch ? exactMatch.id : 'walk-in')
  }

  const saleSubtotal = items.filter((item) => !item.isReturn && !item.returnQuantity).reduce((sum, item) => sum + Number(item.quantity || 0) * Number(item.price || 0) * (item.productType === 'tan' ? Number(item.metersPerTan || 0) : 1), 0)
  const returnTotal = items.filter((item) => item.isReturn || item.returnQuantity).reduce((sum, item) => sum + Number(item.quantity || 0) * Math.abs(Number(item.price || 0)), 0)
  const total = Math.max(0, saleSubtotal - Number(discount || 0) - returnTotal)
  const normalizedDiscount = Number(discount) || 0
  const hasCustomer = Boolean(selectedCustomerId && selectedCustomerId !== 'walk-in') || Boolean(customerName.trim() && !/^walk-?in customer$/i.test(customerName.trim()))
  // A known customer's refund lowers their khata unless cash is chosen. Without a name there is no khata.
  const refundMethod = hasCustomer ? refundType || 'khata' : 'cash'
  const restoredSaleItems = editingBillId ? (bills.find((bill) => bill.id === editingBillId)?.items || initialDraft?.items || []) : []
  const restoredQuantities = restoredSaleItems.reduce((quantities, item) => {
    if (item.productId && !item.isReturn && !item.returnQuantity) quantities.set(item.productId, (quantities.get(item.productId) || 0) + Number(item.quantity || 0))
    return quantities
  }, new Map())
  const availableProducts = sellableProducts(products.map((product) => restoredQuantities.has(product.id)
    ? { ...product, stockQuantity: Number(product.stockQuantity || 0) + restoredQuantities.get(product.id) }
    : product))
  const customerProducts = (() => {
    if (!selectedCustomerId || selectedCustomerId === 'walk-in') return []
    const selectedCustomer = customers.find((customer) => String(customer.id) === String(selectedCustomerId))
    const selectedCustomerName = String(selectedCustomer?.name || '').trim().toLowerCase()
    const customerBills = bills.filter((bill) => {
      const idMatches = String(bill.customerId || '') === String(selectedCustomerId)
      const nameMatches = !bill.customerId && selectedCustomerName && String(bill.customer || bill.customerName || '').trim().toLowerCase() === selectedCustomerName
      return idMatches || nameMatches
    })
    return customerBills
      .flatMap((bill) => (bill.items || []).filter((item) => !item.isReturn).map((item) => {
        const alreadyReturned = returns.filter((entry) => entry.saleId === bill.id && (entry.lineId
          ? entry.lineId === item.lineId
          : entry.productId === item.productId)).reduce((sum, entry) => sum + Number(entry.quantity || 0), 0)
        const product = products.find((entry) => entry.id === item.productId)
        return {
          ...(product || {}),
          ...item,
          originalSaleId: bill.id,
          originalSaleNumber: bill.number,
          purchasedAt: bill.date,
          remainingReturnQuantity: Math.max(0, Number(item.quantity || 0) - alreadyReturned),
          salePrice: Number(item.unitPrice ?? item.price ?? product?.salePrice ?? 0),
        }
      }))
      .filter((item) => item.remainingReturnQuantity > 0)
      .sort((left, right) => String(right.purchasedAt || '').localeCompare(String(left.purchasedAt || '')))
  })()

  useEffect(() => { setItems((current) => refreshCartStock(current, products, restoredSaleItems)) }, [products, editingBillId, initialDraft])

  const clearSale = () => {
    idempotencyRef.current = null
    setItems([])
    setDiscount('')

    setRefundType('')
    setPayments({ cash: '', bank: '', cheque: '' })
    setChequeDetails({ chequeNumber: '', bankName: '', chequeDate: '', dueDate: '' })
    setCheques([newSaleCheque()])
    setBankDetails({ bankName: '', accountNumber: '' })
    setPaymentMethod('cash')
    if (draftKey) try { localStorage.removeItem(`katasys-draft-${draftKey}`) } catch {}
    onDraftChange?.(draftKey, false)
  }

  const finishBill = () => {
    clearSale()
    setPaidInvoiceNumber('')
    setCustomerName('')
    setPhone('')
    setAddress('')
    setChosenDate('')
    onCustomerChange('walk-in')
  }

  const changePayment = (method, value) => {
    const sanitizedValue = value !== '' && Number(value) < 0 ? '0' : value
    setPayments((currentPayments) => ({ ...currentPayments, [method]: sanitizedValue }))
  }

  const changeCheques = (nextCheques) => {
    const rows = typeof nextCheques === 'function' ? nextCheques(cheques) : nextCheques
    const totalChequeAmount = rows.reduce((sum, cheque) => sum + Number(cheque.amount || 0), 0)
    setCheques(rows)
    setPayments((current) => ({ ...current, cheque: totalChequeAmount ? String(totalChequeAmount) : '' }))
    const first = rows[0]
    setChequeDetails(first ? { chequeNumber: first.number, bankName: first.bank, chequeDate: first.issued, dueDate: first.expectedClearanceDate } : { chequeNumber: '', bankName: '', chequeDate: '', dueDate: '' })
  }

  const changePaymentMethod = (method) => {
    setPaymentMethod(method)
    if (method !== 'split') {
      setPayments((currentPayments) => ({
        cash: method === 'cash' ? currentPayments.cash : '',
        bank: method === 'bank' ? currentPayments.bank : '',
        cheque: method === 'cheque' ? (cheques.reduce((sum, cheque) => sum + Number(cheque.amount || 0), 0) || '') : '',
      }))
    } else {
      setPayments((currentPayments) => ({ ...currentPayments, cheque: cheques.reduce((sum, cheque) => sum + Number(cheque.amount || 0), 0) || '' }))
    }
  }

  const addItem = (item) => {
    if (item.productType === 'tan') {
      const inCart = items.filter((current) => current.productId === item.productId && !current.isReturn).reduce((sum, current) => sum + Number(current.quantity || 0), 0)
      if (!Number.isInteger(Number(item.quantity)) || Number(item.quantity) <= 0 || inCart + Number(item.quantity) > Number(item.availableQuantity || 0)) {
        setSaleMessage(`Tan quantity must be a whole number and cannot exceed the ${item.availableQuantity || 0} available Tan.`)
        return
      }
    }
    setItems((currentItems) => {
      const sameItem = currentItems.find((currentItem) => {
        if (currentItem.isReturn || currentItem.returnQuantity) return false
        if (Boolean(currentItem.bulkItem) !== Boolean(item.bulkItem)) return false
        if (item.productId != null && currentItem.productId != null) {
          return currentItem.productId === item.productId
        }
        const identity = (entry) => String(entry.code || entry.name || '').trim().toLowerCase()
        return identity(currentItem) === identity(item) && Number(currentItem.price) === Number(item.price)
      })

      if (sameItem) {
        return currentItems.map((currentItem) => currentItem.id === sameItem.id
          ? { ...currentItem, quantity: Number(currentItem.quantity || 0) + Number(item.quantity || 1), ...(item.bulkItem ? { amount: Number(bulkAmount(currentItem)) + Number(bulkAmount(item)) } : {}) }
          : currentItem)
      }

      return [...currentItems, { ...item, id: `${Date.now()}-${Math.random()}` }]
    })
    setSaleMessage('')
  }

  const updateItem = (id, field, value) => {
    setItems((currentItems) => currentItems.map((item) => item.id !== id ? item : item.bulkItem ? updateBulkItem(item, field, value) : {
      ...item,
      [field]: value === '' ? '' : field === 'quantity' ? Math.max(1, item.productType === 'tan' ? Math.min(Number(item.availableQuantity || 0), Math.floor(Number(value) || 1)) : Number(value) || 1) : Math.max(0, Number(value) || 0),
    }))
  }

  const addReturn = ({ code, quantity, condition, originalSaleId, originalSaleLineId }) => {
    const normalizedCode = code.trim().toLowerCase()
    const matchesCode = (item) => [item.code, item.articleNumber, item.id, item.name]
      .filter(Boolean)
      .some((value) => String(value).trim().toLowerCase() === normalizedCode)
    const originalSale = bills.find((bill) => bill.id === originalSaleId && bill.customerId === selectedCustomerId)
      || bills.find((bill) => bill.customerId === selectedCustomerId && bill.items?.some(matchesCode))
    const billedItem = originalSale?.items.find((item) => originalSaleLineId
      ? item.lineId === originalSaleLineId
      : matchesCode(item))
    if (!billedItem) {
      setSaleMessage('Item not found.')
      return false
    }
    const amount = returnRefundAmount(originalSale, billedItem, quantity) / quantity
    const returnCondition = condition === 'Return' ? 'sellable' : condition === 'Defective' ? 'damaged' : 'replace'

    setItems((currentItems) => [...currentItems, {
      id: `${Date.now()}-${Math.random()}`,
      name: `Return · ${code} (${condition})`,
      returnCode: code,
      returnLabel: condition,
      returnCondition,
      productId: billedItem.productId,
      originalSaleId: originalSale.id,
      originalSaleLineId: billedItem.lineId,
      quantity,
      price: -amount,
      returnQuantity: quantity,
      isReturn: true,
    }])
    if (!amount) setSaleMessage('Return added; the item rate was not found, so no amount was deducted.')
    return true
  }

  const focusDiscount = () => {
    const discountField = saleRootRef.current?.querySelector('#sale-discount')
    discountField?.focus({ preventScroll: true })
    discountField?.select?.()
  }

  const saveBill = async (bill, creditCustomer = null) => {
    if (savingRef.current) return
    if (saleDate > businessDate) { setSaleMessage('The bill date cannot be in the future.'); return }
    const currentStock = refreshCartStock(items, products, restoredSaleItems)
    const changedPrices = currentStock.filter((item) => item.stockPriceChanged)
    if (changedPrices.length) {
      if (window.confirm('Stock price or tan length changed. Apply current stock prices to the affected cart rows? Review the total and save again.')) setItems(currentStock.map((item) => item.stockPriceChanged ? { ...item, price: item.nextStockPrice, configuredSalePrice: item.nextStockPrice, metersPerTan: item.nextMetersPerTan, stockPriceChanged: false } : item))
      setSaleMessage('Review the updated stock prices and save again.')
      return
    }
    const stockProblems = cartStockProblems(currentStock)
    if (stockProblems.length) { setSaleMessage(cartStockProblemMessage(stockProblems)); return }
    const invalidChequeDate = ['#sale-cheque-date', '#sale-cheque-due-date'].map((selector) => saleRootRef.current?.querySelector(selector)).find((field) => field && !field.validity.valid)
    if (invalidChequeDate) { invalidChequeDate.reportValidity(); setSaleMessage('Enter cheque dates as a real day/month/year date.'); return }
    if (editingBillId && returnTotal > saleSubtotal - normalizedDiscount + 0.005) { setSaleMessage('The return is more than this bill, so it cannot be saved. Lower the return amount.'); return }
    const paymentSummary = calculatePaymentSummary(bill.total, payments)
    if (paymentSummary.excessPayment > 0) {
      setSaleMessage(`Payment exceeds bill total by Rs. ${Math.round(paymentSummary.excessPayment).toLocaleString()}.`)
      return
    }
    if (paymentSummary.bank > 0 && !bankDetails.bankName.trim()) {
      setSaleMessage('Enter a bank name for the bank payment.')
      return
    }
    const activeCheques = cheques.filter((cheque) => cheque.number || cheque.bank || cheque.amount || cheque.issued || cheque.expectedClearanceDate)
    if (paymentSummary.cheque > 0 && (!activeCheques.length || activeCheques.some((cheque) => !cheque.number.trim() || !cheque.bank.trim() || !Number.isFinite(Number(cheque.amount)) || Number(cheque.amount) <= 0 || !cheque.issued || cheque.expectedClearanceDate && !/^\d{4}-\d{2}-\d{2}$/.test(cheque.expectedClearanceDate)) || Math.abs(activeCheques.reduce((sum, cheque) => sum + Number(cheque.amount || 0), 0) - paymentSummary.cheque) > 0.005)) {
      setSaleMessage('Each cheque needs a number, bank, issue date and positive amount. Cheque amounts must match the cheque total.')
      return
    }
    const selectedCustomer = creditCustomer?.customer || customers.find((customer) => customer.id === selectedCustomerId)
    const billPhone = (creditCustomer?.phone || phone).trim()
    const billName = selectedCustomer?.name || (creditCustomer?.name || customerName).trim()
    if (paymentSummary.uncoveredBalance > 0 && (!billName || /^walk-?in customer$/i.test(billName) || !isUsablePhone(billPhone || selectedCustomer?.phone))) {
      setCreditBill({ bill, due: paymentSummary.uncoveredBalance })
      return
    }
    savingRef.current = true
    setSaving(true)
    setSaleMessage('')
    try {
      const chequeRows = paymentSummary.cheque > 0 ? activeCheques.map(({ number, bank, amount, issued, expectedClearanceDate }) => ({ number: number.trim(), bank: bank.trim(), amount: Number(amount), issued, expectedClearanceDate: expectedClearanceDate || '' })) : []
      const signature = JSON.stringify({ bill, refundType: refundMethod, payments, cheques: chequeRows, bankDetails, customerId: selectedCustomer?.id || null, billName, billPhone, address, saleDate })
      if (idempotencyRef.current?.signature !== signature) {
        idempotencyRef.current = {
          signature,
          key: globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`,
        }
      }
      const savedCustomerName = billName || 'Walk-in customer'
      const walkInCustomerDetails = selectedCustomer ? null : { name: savedCustomerName, phone: billPhone, address: address.trim() }
      const saved = await onSaveBill({ ...bill, refundType: refundMethod, idempotencyKey: idempotencyRef.current.key, payments: { ...paymentSummary, bankTransfer: paymentSummary.bank, chequeDetails, cheques: chequeRows, bankDetails }, bankDetails, cheque: chequeRows[0] ? { ...chequeRows[0], chequeNumber: chequeRows[0].number, bankName: chequeRows[0].bank, chequeDate: chequeRows[0].issued, dueDate: chequeRows[0].expectedClearanceDate } : chequeDetails, cheques: chequeRows, due: paymentSummary.uncoveredBalance, paymentDue: chequeDetails.dueDate, previousBalance: Number(selectedCustomer?.balance ?? selectedCustomer?.openingBalance ?? 0), date: saleDate, customerId: selectedCustomer?.id || null, customer: savedCustomerName, customerDetails: walkInCustomerDetails, walkInCustomerDetails, paidInvoiceNumber, padInvoiceNumber: paidInvoiceNumber, customerPhone: billPhone, customerAddress: address.trim() })
      if (!saved) return
      setCreditBill(null)
      finishBill()
    } catch (error) {
      setCreditBill(null)
      setSaleMessage(error.message || 'Could not save this sale.')
    } finally {
      savingRef.current = false
      setSaving(false)
    }
  }

  const holdBill = async (kind = 'held') => {
    if (savingRef.current) return
    savingRef.current = true
    setSaving(true)
    try {
      const held = await onHoldBill({ items, discount: normalizedDiscount, total, payments, chequeDetails, cheques, bankDetails, paymentMethod, refundType, customerId: selectedCustomerId, customer: customerName.trim(), customerPhone: phone.trim(), customerAddress: address.trim(), padInvoiceNumber: paidInvoiceNumber.trim(), kind })
      if (!held) return
      setSaleMessage('Bill held.')
      finishBill()
    } catch (error) {
      setSaleMessage(error.message || 'Could not hold this bill.')
    } finally {
      savingRef.current = false
      setSaving(false)
    }
  }

  const handleClear = () => {
    if (window.confirm('Clear all items and payment amounts from this sale?')) {
      clearSale()
      setSaleMessage('Sale cleared.')
    }
  }

  return (
    <main ref={saleRootRef} onKeyDownCapture={handleSectionNavigation} className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-12 py-6 sm:py-8 lg:py-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 sm:mb-8">
        <div>
          <p className="text-[#78716c] text-xs sm:text-[13px] font-bold tracking-[3px] uppercase mb-1">
            YOUR WHOLESALE WORKSPACE · <span dir="rtl">{'\u0622\u067e \u06a9\u06cc \u062f\u06a9\u0627\u0646'}</span>
          </p>
          <h1 className="text-[#1c1917] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
            New sale <span className="text-lg sm:text-xl lg:text-2xl font-semibold text-[#78716c]" dir="rtl">{'\u0646\u0626\u06cc \u0641\u0631\u0648\u062e\u062a'}</span>
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm text-[#78716c] flex items-center flex-wrap gap-1">
            Search <span className="text-[#9aa19b]">→</span> Enter <span className="text-[#9aa19b]">→</span> quantity <span className="text-[#9aa19b]">→</span> Enter <span className="text-[#9aa19b]">→</span> price <span className="text-[#9aa19b]">→</span> Enter
          </p>
        </div>
        <label className={`flex items-center gap-3 rounded-xl border px-3.5 py-2 text-sm font-semibold shadow-xs ${saleDate !== businessDate ? 'border-[#ea580c] bg-[#fff7ed] text-[#9a3412]' : 'border-[#e7e5e4] bg-white text-[#1c1917]'}`}>
          <span>Bill date <span dir="rtl">بل کی تاریخ</span></span>
          <input id="sale-date" type="date" max={businessDate} value={saleDate} onChange={(event) => setChosenDate(event.target.value === businessDate ? '' : event.target.value)} className="h-9 rounded-lg border border-[#e7e5e4] bg-white px-2 text-sm font-medium text-[#1c1917] focus:border-[#ea580c] focus:outline-none" />
        </label>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_420px] 2xl:grid-cols-[1fr_460px] gap-6 lg:gap-8 items-start">
        <div className="rounded-2xl bg-white border border-[#e7e5e4] shadow-panel divide-y divide-[#f0eeec]">
          <div data-sale-step="customer">
          <CustomerInvoice
            customers={customers}
            bills={bills}
            selectedCustomerId={selectedCustomerId}
            customerName={customerName}
            onCustomerNameChange={handleCustomerNameChange}
            onCustomerChange={onCustomerChange}
            onNewCustomer={onNewCustomer}
            paidInvoiceNumber={paidInvoiceNumber}
            onPaidInvoiceNumberChange={setPaidInvoiceNumber}
            phone={phone}
            onPhoneChange={setPhone}
            address={address}
            onAddressChange={setAddress}
          />
          </div>
          <div data-sale-step="article">
          <AddItem products={availableProducts} onAddItem={addItem} onSkipEmptyItem={focusDiscount} pricingMode={pricingMode} onPricingModeChange={setPricingMode} />
          </div>
          <div data-sale-step="payment">
          <Payment
            total={total}
            payments={payments}
            method={paymentMethod}
            onMethodChange={changePaymentMethod}
            onChange={changePayment}
            bankDetails={bankDetails}
            onBankDetailsChange={setBankDetails}
            chequeDetails={chequeDetails}
            onChequeDetailsChange={setChequeDetails}
            cheques={cheques}
            onChequesChange={changeCheques}
          />
          </div>
        </div>

        <div data-sale-step="cart" className="space-y-4 lg:sticky lg:top-28">
          {saleMessage && (
            <p className="p-3.5 rounded-xl bg-[#fff7ed] border border-[#e4d7ce] text-[#ea580c] text-xs sm:text-sm font-medium shadow-xs" role="status">
              {saleMessage}
            </p>
          )}
        <CurrentCart
          pricingMode={pricingMode}
          products={products}
          canSeeCost={canSeeCost}
            suppliers={suppliers}
            onAddOldReturn={(item) => { setItems((current) => [...current, item]); setSaleMessage('') }}
            saving={saving}
            items={items}
            discount={normalizedDiscount}
            discountInput={discount}
            onDiscountChange={setDiscount}

            onAddReturn={addReturn} onReturnAdded={focusDiscount}
            refundType={refundMethod}
            canUseKhata={hasCustomer}
            onRefundTypeChange={setRefundType}
            saleSubtotal={saleSubtotal}
            returnTotal={returnTotal}
            onRemoveItem={(id) => setItems((currentItems) => currentItems.filter((item) => item.id !== id))}
            onUpdateItem={updateItem}
            onSaveBill={(bill) => saveBill({ ...bill, paidInvoiceNumber, customerPhone: phone, customerAddress: address })}
            onHoldBill={holdBill}
            onClear={handleClear}
            purchasedItems={customerProducts}
          />
        </div>
      </div>
      {creditBill && <CreditCustomerDialog due={creditBill.due} name={customers.find((entry) => entry.id === selectedCustomerId)?.name || customerName} nameLocked={customers.some((entry) => entry.id === selectedCustomerId)} phone={phone} customers={customers} saving={saving} onCancel={() => setCreditBill(null)} onConfirm={(creditCustomer) => { setPhone(creditCustomer.phone); saveBill(creditBill.bill, creditCustomer) }} />}
    </main>
  )
}
