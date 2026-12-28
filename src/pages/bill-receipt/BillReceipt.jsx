import { useEffect } from 'react'
import { useKeyboardScope } from '../../keyboard/useKeyboardScope.js'
import { formatDmyDate } from '../../data/dateDmy.js'

export default function BillReceipt({ bill, products = [], onClose, onEdit, closeLabel = 'Close', secondaryActionLabel, onSecondaryAction, hidePrint = false, modal = false }) {
  const keyboard = useKeyboardScope({ onEscape: onClose, trapFocus: modal })
  useEffect(() => { keyboard.ref.current?.querySelector('[aria-label="Close receipt"]')?.focus() }, [])
  useEffect(() => {
    if (!bill) return undefined
    const handleAfterPrint = () => onClose?.()
    window.addEventListener('afterprint', handleAfterPrint)
    return () => window.removeEventListener('afterprint', handleAfterPrint)
  }, [bill, onClose])
  if (!bill) return null

  const customer = bill.customerDetails ?? {
    name: bill.customer || 'Walk-in customer',
    phone: bill.customerPhone,
    address: bill.customerAddress,
    city: bill.customerCity,
  }

  const num = (value) => Number(value || 0)
  const plainMoney = (value) => Math.round(num(value)).toLocaleString()
  const receiptDate = (value) => {
    if (!value) return '—'
    const parts = String(value).slice(0, 10).split('-')
    return parts.length === 3 ? `${parts[2]}-${parts[1]}-${parts[0]}` : value
  }
  const isReturnRow = (item) => Boolean(item.isReturn || item.returnQuantity)
  const soldItems = (bill.items || []).filter((item) => !isReturnRow(item))
  const returnRows = (bill.items || []).filter(isReturnRow)
  const subtotal = bill.subtotal ?? (bill.items && soldItems.reduce((sum, item) => sum + num(item.lineTotal ?? num(item.quantity) * num(item.price) * (item.productType === 'tan' ? num(item.metersPerTan) : 1)), 0)) ?? bill.total ?? 0
  const discount = num(bill.discount)
  const total = num(bill.total ?? (subtotal - discount))
  const cash = num(bill.payments?.cash ?? bill.paid)
  const bank = num(bill.payments?.bank)
  const cheque = Math.max(
    num(bill.payments?.cheque ?? bill.cheque?.amount),
    (bill.cheques || []).reduce((sum, entry) => sum + num(entry.amount), 0),
  )
  const paid = cash + bank + cheque
  const paymentRows = [['Cash', cash], ['Bank', bank], ['Cheque', cheque]].filter(([, amount]) => amount > 0)
  const due = num(bill.due ?? Math.max(0, total - paid))
  // An uncleared cheque is still owed, so it is listed as a payment but not taken off here.
  const settled = Math.max(0, total - due)
  const previousBalance = num(bill.previousBalance ?? bill.customerPreviousBalance ?? bill.openingBalance)
  // More came back than was bought: the difference is owed to the customer.
  const refund = num(bill.refund)
  const remaining = num(bill.totalRemaining ?? bill.remainingBalance ?? (previousBalance + due - (bill.refundType === 'khata' ? refund : 0)))
  const returnQty = returnRows.reduce((sum, item) => sum + Math.abs(num(item.quantity)), 0)
  const returnAmount = (item) => Math.abs(num(item.lineTotal ?? num(item.quantity) * num(item.price ?? item.unitPrice) * (item.productType === 'tan' ? num(item.metersPerTan) : 1)))
  const returnTotal = num(bill.returnTotal) || returnRows.reduce((sum, item) => sum + returnAmount(item), 0)
  const totalQty = soldItems.reduce((sum, item) => sum + Math.abs(num(item.quantity)), 0)
  const rows = bill.items?.length ? soldItems : [{ name: `${bill.customer || 'Customer'} purchase`, quantity: 1, price: total }]
  const articleFor = (item) => {
    const product = products.find((entry) => entry.id === item.productId)
    const isSku = (v) => /^sku-/i.test(v)
    const raw = item.articleName || item.articleNumber || item.article || product?.articleName || product?.articleNumber || product?.article || product?.code || item.code || ''
    const name = item.name || product?.name || ''
    return isSku(raw) ? (name || raw) : (raw || name)
  }
  const chequeDetails = bill.payments?.chequeDetails || bill.chequeDetails || bill.cheque || {}
  const chequeRows = bill.cheques?.length
    ? bill.cheques
    : cheque > 0 && (chequeDetails.chequeNumber || chequeDetails.number || chequeDetails.bankName || chequeDetails.bank)
      ? [{ number: chequeDetails.chequeNumber || chequeDetails.number, bank: chequeDetails.bankName || chequeDetails.bank, amount: chequeDetails.amount ?? cheque, issued: chequeDetails.chequeDate || chequeDetails.issued, dueDate: chequeDetails.dueDate || chequeDetails.expectedClearanceDate, status: chequeDetails.status || 'Pending' }]
      : []
  const emptyRows = 3
  const invoiceNo = bill.number || '—'
  const padInvoiceNo = bill.padInvoiceNumber || bill.paidInvoiceNumber || ''
  const shopName = 'Fazal Clothes'
  const address = 'Fazal Cloth Center, Mingora, Swat'
  const phones = 'Inam Khan 0344-9624088'

  return (
    <main ref={keyboard.ref} onKeyDown={keyboard.onKeyDown} id="invoice-receipt" className="invoice-shell">
      <style>{`
        @page {
          size: A4 portrait;
          margin: 10mm;
        }
        .invoice-shell { width:100%; max-width:820px; margin:0 auto; background:#fff; color:#111; font-family:Roboto,Arial,sans-serif; box-sizing:border-box; }
        .receipt-controls { display:flex; align-items:center; justify-content:space-between; padding:14px 18px; border-bottom:1px solid #ddd; }
        .receipt-controls h1 { margin:0; font-size:18px; }
        .close-btn { border:0; background:transparent; font-size:22px; cursor:pointer; }
        .invoice-page { width:100%; padding:28px 30px 24px; box-sizing:border-box; background:#fff; }
        .inv-top { display:grid; grid-template-columns:1fr auto; align-items:center; gap:16px; min-height:54px; }
        .brand { display:flex; flex-direction:column; align-items:flex-start; gap:2px; min-width:0; line-height:1.15; }
        .logo-image { width:48px; height:48px; border-radius:50%; object-fit:contain; display:block; flex:0 0 auto; }
        .brand-name { font-family:inherit; font-weight:700; font-size:22px; white-space:nowrap; }
        .since { font-family:inherit; font-size:9px; font-weight:500; }
        .invoice-number { font-weight:700; font-size:15px; white-space:nowrap; }
        .company-rule { border-top:2px solid #111; margin-top:7px; }
        .company-contact { text-align:center; padding:7px 4px 6px; border-bottom:1px solid #555; font-size:10px; font-weight:500; line-height:1.55; }
        .customer-block { display:grid; grid-template-columns:1fr 1fr; border-bottom:1px solid #777; min-height:72px; margin-bottom:8px; }
        .customer-left, .customer-right { padding:7px 8px; font-size:12px; line-height:1.65; }
        .customer-left { border-right:1px solid #777; }
        .customer-block strong { font-weight:700; }
        .items-wrap { position:relative; break-inside:auto; page-break-inside:auto; }
        .watermark { position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); width:210px; height:210px; pointer-events:none; }
        .watermark-image { width:100%; height:100%; display:block; object-fit:contain; opacity:.07; }
        .invoice-table { width:100%; border-collapse:collapse; table-layout:fixed; font-size:11px; position:relative; z-index:1; break-inside:auto; page-break-inside:auto; }
        .invoice-table th,.invoice-table td { border:1px solid #666; height:25px; padding:3px 6px; box-sizing:border-box; }
        .invoice-table th { font-size:10px; font-weight:700; text-align:left; border-top:2px solid #111; }
        .invoice-table .sr { width:7%; text-align:center; }
        .invoice-table .item { width:62%; }
        .invoice-table .qty { width:13%; text-align:right; }
        .invoice-table .amount { width:18%; text-align:right; }
        .invoice-table .subtotal-row td { height:30px; font-weight:700; border-bottom:2px solid #111; }
        .summary { display:grid; grid-template-columns:1fr 1.05fr; gap:12px; margin-top:10px; font-size:12px; }
        .summary-row { display:flex; justify-content:space-between; align-items:center; min-height:29px; border-bottom:1px solid #aaa; gap:12px; font-weight:500; }
        .remaining span:last-child { white-space:nowrap; }
        .bill-left { font-weight:700; border-bottom:2px solid #111; }
        .summary-row strong { font-weight:700; white-space:nowrap; }
        .cheque-details { margin-top:8px; border:1px solid #777; break-inside:avoid; page-break-inside:avoid; font-size:10px; }
        .cheque-details-title { padding:5px 7px; font-size:11px; font-weight:700; border-bottom:1px solid #777; }
        .cheque-table { width:100%; border-collapse:collapse; }
        .cheque-table th,.cheque-table td { border:1px solid #888; padding:4px 5px; text-align:left; }
        .cheque-table th { font-weight:700; }
        .footer-meta { margin-top:18px; display:flex; justify-content:space-between; align-items:center; gap:18px; padding:2px 0; background:#fff; font-size:8px; color:#555; }
        .remaining { gap:10px; margin-top:5px; border:1.5px solid #555; min-height:42px; padding:0 9px; display:flex; align-items:center; justify-content:space-between; font-size:14px; font-weight:700; }
        .invoice-footer { margin-top:68px; border-top:2px solid #111; padding-top:24px; display:flex; justify-content:space-between; align-items:flex-end; font-size:11px; }
        .signature { display:flex; align-items:flex-end; gap:10px; font-weight:700; font-size:13px; }
        .signature-line { width:170px; border-bottom:1.5px solid #111; height:18px; }
        .thanks { font-size:9px; }
        .action-bar { display:flex; justify-content:flex-end; gap:10px; padding:14px 18px; border-top:1px solid #ddd; }
        .action-bar button { padding:8px 14px; border-radius:8px; border:1px solid #ccc; background:#fff; cursor:pointer; font-weight:600; }
        .action-bar .print-btn { background:#ea580c; color:#fff; border-color:#ea580c; }
        @media (max-width:700px) { .invoice-page{padding:18px 14px}.brand-name{font-size:18px}.invoice-number{font-size:12px}.customer-left,.customer-right{font-size:11px}.invoice-table{font-size:10px} }
        @media print {
          /* Only the receipt takes up room, so a short bill is one sheet and a long one continues. */
          html, body, body *:has(#invoice-receipt) { display:block !important; position:static !important; width:auto !important; max-width:none !important; height:auto !important; min-height:0 !important; max-height:none !important; margin:0 !important; padding:0 !important; border:0 !important; overflow:visible !important; transform:none !important; background:#fff !important; box-shadow:none !important; backdrop-filter:none !important; }
          body *:not(:has(#invoice-receipt)):not(#invoice-receipt):not(#invoice-receipt *) { display:none !important; }
          #invoice-receipt { width:100%; max-width:none; margin:0; }
          .remaining, .signature, .thanks { white-space:nowrap; }
          .footer-meta { position:fixed; left:10mm; right:10mm; bottom:6mm; margin:0; }
          .receipt-controls,.action-bar { display:none !important; }
          .invoice-page { padding:0; width:100%; }
          .invoice-page { orphans:3; widows:3; }
          .brand-name { font-size:34px; }
          .since { font-size:15px; }
          .invoice-number { font-size:25px; }
          .company-contact { font-size:17px; line-height:1.2; }
          .customer-left, .customer-right { font-size:21px; line-height:24px; }
          .invoice-table { font-size:18px; }
          .invoice-table th { font-size:17px; }
          .summary { font-size:18px; }
          .cheque-details { font-size:15px; }
          .cheque-details-title { font-size:16px; }
          .cheque-table th,.cheque-table td { padding:3px 4px; }
          .remaining { font-size:17px; }
          .invoice-footer { font-size:17px; }
          .signature { font-size:22px; }
          .thanks { font-size:13px; }
          .inv-top { min-height:44px; }
          .company-rule { margin-top:4px; }
          .company-contact { padding:4px 4px 3px; line-height:1.35; }
          .customer-block { min-height:58px; margin-bottom:4px; }
          .customer-left, .customer-right { padding:5px 8px; line-height:1.45; }
          .invoice-table th, .invoice-table td { height:22px; padding:2px 5px; }
          .invoice-table thead { display:table-header-group; }
          .invoice-table tbody { display:table-row-group; }
          .invoice-table tr { break-inside:avoid; page-break-inside:avoid; }
          .invoice-table .subtotal-row { break-inside:avoid; page-break-inside:avoid; }
          .summary { break-inside:avoid; page-break-inside:avoid; }
          .invoice-table .subtotal-row td { height:26px; }
          .summary { margin-top:6px; }
          .summary-row { min-height:25px; }
          .remaining { min-height:36px; margin-top:3px; }
          .invoice-footer { break-inside:avoid; page-break-inside:avoid; margin-top:18mm; padding-top:16px; }
          .signature-line { height:14px; }
        }
      `}</style>

      <div className="receipt-controls">
        <h1>Bill receipt</h1>
        <button className="close-btn" type="button" aria-label="Close receipt" onClick={onClose}>×</button>
      </div>

      <article className="invoice-page">
        <header>
          <div className="inv-top">
            <div className="brand">
              <div className="brand-name" data-no-translate>{shopName}</div>
              <div className="since">Fezu ERP</div>
            </div>
            <div className="invoice-number">
              <div>INVOICE No. {invoiceNo}</div>
              <small className="block mt-1 text-[10px] font-semibold">Pad invoice No. {padInvoiceNo || '—'}</small>
            </div>
          </div>
          <div className="company-rule" />
          <div className="company-contact">
            <div data-no-translate>{address}</div>
            <div data-no-translate>{phones}</div>
          </div>
        </header>

        <section className="customer-block">
          <div className="customer-left">
            <div>C.Name: <strong data-no-translate>{customer.name || bill.customer || '—'}</strong></div>
            <div>Contact: {customer.phone || '—'}</div>
            <div>Address: {[customer.address, customer.city].filter(Boolean).join(', ') || '—'}</div>
          </div>
          <div className="customer-right">Date: {bill.date || '—'}</div>
        </section>

        <div className="items-wrap">
          <table className="invoice-table">
            <thead>
              <tr><th className="sr">SR</th><th className="item">ITEM NAME</th><th className="qty">QTY</th><th className="amount">AMOUNT</th></tr>
            </thead>
            <tbody>
              {rows.map((item, index) => (
                <tr key={item.id || index}>
                  <td className="sr">{index + 1}</td>
                  <td className="item" data-no-translate>{articleFor(item)}{(item.shade || item.colour || item.color || item.variant || item.description) ? ` ${item.shade || item.colour || item.color || item.variant || item.description}` : ''}{item.productType === 'tan' ? <small className="block">{item.tanType} · {item.batchNumber}</small> : null}</td>
                  <td className="qty">{Math.abs(num(item.quantity))}{item.productType === 'tan' ? ' Tan' : ''}{item.productType === 'tan' ? <small className="block">{item.metersPerTan} m / Tan</small> : null}</td>
                  <td className="amount">{plainMoney(item.lineTotal ?? num(item.quantity) * num(item.price ?? item.unitPrice) * (item.productType === 'tan' ? num(item.metersPerTan) : 1))}</td>
                </tr>
              ))}
              {Array.from({ length: emptyRows }).map((_, index) => <tr key={`empty-${index}`}><td className="sr">&nbsp;</td><td/><td/><td/></tr>)}
              <tr className="subtotal-row"><td></td><td>SUB TOTAL</td><td className="qty">{totalQty}</td><td className="amount">{plainMoney(subtotal)}</td></tr>
              {returnRows.map((item, index) => (
                <tr key={item.id || item.lineId || `return-${index}`}><td></td><td>{item.name}</td><td className="qty">−{Math.abs(num(item.quantity))}</td><td className="amount">−{plainMoney(returnAmount(item))}</td></tr>
              ))}
            </tbody>
          </table>
        </div>

        <section className="summary">
          <div>
            <div className="summary-row"><span>Total Suit</span><strong>{totalQty}</strong></div>
            {returnRows.length > 0 && <div className="summary-row"><span>Return Suit</span><strong>−{returnQty}</strong></div>}
            {paymentRows.length ? paymentRows.map(([method, amount]) => <div className="summary-row" key={method}><span>{method}</span><strong>Rs. {plainMoney(amount)}</strong></div>) : <div className="summary-row"><span>Paid</span><strong>Rs. {plainMoney(paid)}</strong></div>}
          </div>
          <div>
            <div className="summary-row"><span>Total Amount</span><strong>Rs. {plainMoney(subtotal)}</strong></div>
            {discount > 0 && <div className="summary-row"><span>Discount</span><strong>−Rs. {plainMoney(discount)}</strong></div>}
            {returnRows.length > 0 && <div className="summary-row"><span>Return</span><strong>−Rs. {plainMoney(returnTotal)}</strong></div>}
            {(discount > 0 || returnRows.length > 0) && !refund && <div className="summary-row"><span>Bill Total</span><strong>Rs. {plainMoney(total)}</strong></div>}
            {refund > 0
              ? <div className="summary-row bill-left"><span>{bill.refundType === 'cash' ? 'Cash Refunded' : 'Taken Off Khata'}</span><strong>Rs. {plainMoney(refund)}</strong></div>
              : <>
                <div className="summary-row"><span>Paid</span><strong>{settled > 0 ? '−' : ''}Rs. {plainMoney(settled)}</strong></div>
                <div className="summary-row bill-left"><span>Remaining</span><strong>Rs. {plainMoney(due)}</strong></div>
              </>}
            <div className="summary-row"><span>{previousBalance < 0 ? 'Khata Advance' : 'Previous Khata'}</span><strong>{previousBalance < 0 ? '−' : '+'} Rs. {plainMoney(Math.abs(previousBalance))}</strong></div>
            <div className="remaining"><span>{remaining < 0 ? 'Customer Advance' : 'Grand Total'}</span><span>Rs. {plainMoney(Math.abs(remaining))}</span></div>
          </div>
        </section>

        {cheque > 0 && <section className="cheque-details">
          <div className="cheque-details-title">Cheque Details · {chequeRows.length || 'Details unavailable'}</div>
          {chequeRows.length ? <table className="cheque-table">
            <thead><tr><th>#</th><th>Cheque No.</th><th>Bank</th><th>Amount</th><th>Cheque Date</th><th>Due Date</th><th>Status</th></tr></thead>
            <tbody>{chequeRows.map((entry, index) => <tr key={entry.id || `${entry.number || 'cheque'}-${index}`}>
              <td>{index + 1}</td><td>{entry.number || entry.chequeNumber || '—'}</td><td>{entry.bank || entry.bankName || '—'}</td><td>Rs. {plainMoney(entry.amount ?? (chequeRows.length === 1 ? cheque : 0))}</td><td>{formatDmyDate(entry.issued || entry.date || entry.chequeDate)}</td><td>{formatDmyDate(entry.dueDate || entry.expectedClearanceDate)}</td><td>{entry.status || 'Pending'}</td>
            </tr>)}</tbody>
          </table> : <div className="p-2">Cheque payment: Rs. {plainMoney(cheque)} · Individual cheque information was not saved.</div>}
        </section>}

        <footer className="invoice-footer">
          <div className="signature"><span>Signature:</span><span className="signature-line" /></div>
          <div className="thanks">Thank you for your business</div>
        </footer>
        <div className="footer-meta"><span>Software by Crown Software House · 03197794021</span><span>Page 1</span></div>
      </article>

      <div className="action-bar receipt-controls">
        <button type="button" onClick={onClose}>{closeLabel}</button>
        {onSecondaryAction && <button type="button" onClick={onSecondaryAction}>{secondaryActionLabel || 'Cancel'}</button>}
        {onEdit && <button type="button" className="edit-btn" onClick={() => { onClose?.(); onEdit(bill) }}>Edit</button>}
        {!hidePrint && <button type="button" className="print-btn" onClick={() => window.print()}>Print receipt</button>}
      </div>
    </main>
  )
}
