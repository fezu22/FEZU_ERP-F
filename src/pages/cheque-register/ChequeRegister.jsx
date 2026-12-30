import { useState } from 'react'
import ChequeSeriesForm from '../../components/ChequeSeriesForm.jsx'
import DateDmyInput from '../../components/DateDmyInput.jsx'
import { ChequeSections, StatTile, money } from './ChequeList.jsx'
import { localDateString } from '../../data/businessLogic.js'
import { cashDate, chequeFilters, chequeLeft, chequeTotals, daysUntil, isWaiting } from '../../data/chequeList.js'
import { chequeSeriesSummaries } from '../../data/chequeSeries.js'
import { formatDmyDate } from '../../data/dateDmy.js'

export default function ChequeRegister({ cheques = [], customers = [], suppliers = [], banks = [], onStatusChange, onCreate, onCreateSeries, onDeleteSeries, onReplace, onSettleAndReplace, onUpdateDetails, onDelete }) {
  const today = localDateString()
  const [adding, setAdding] = useState(false)
  const [direction, setDirection] = useState('received')
  const [partyId, setPartyId] = useState('')
  const [message, setMessage] = useState('')
  const [issued, setIssued] = useState('')
  const [expectedClearanceDate, setExpectedClearanceDate] = useState('')
  const [activeTab, setActiveTab] = useState('overview')
  const [calendarDate, setCalendarDate] = useState(today)
  const [calendarMonth, setCalendarMonth] = useState(() => { const now = new Date(); return new Date(now.getFullYear(), now.getMonth(), 1) })
  const [filter, setFilter] = useState('waiting')
  const [query, setQuery] = useState('')
  const [seriesId, setSeriesId] = useState('')
  const [editingCheque, setEditingCheque] = useState(null)
  const [settlementDraft, setSettlementDraft] = useState(null)
  const [settlementError, setSettlementError] = useState('')
  const [replacementDraft, setReplacementDraft] = useState(null)
  const [replacementError, setReplacementError] = useState('')
  const parties = direction === 'received' ? customers : suppliers
  const monthStart = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), 1)
  const monthCells = Array.from({ length: 42 }, (_, index) => new Date(monthStart.getFullYear(), monthStart.getMonth(), 1 - monthStart.getDay() + index))
  const dateCheques = new Map()
  for (const cheque of cheques) {
    const key = isWaiting(cheque) && cashDate(cheque)
    if (key) dateCheques.set(key, [...(dateCheques.get(key) || []), cheque])
  }
  const selectedDayCheques = dateCheques.get(calendarDate) || []

  const submitCheque = async (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    try {
      const saved = await onCreate({
        direction: direction === 'received' ? 'received' : 'given',
        partyType: direction === 'received' ? 'customer' : 'supplier',
        partyId,
        amount: Number(form.get('amount')),
        number: form.get('number'),
        bank: form.get('bank'),
        issued,
        expectedClearanceDate,
      })
      if (!saved) return
      setAdding(false)
      setPartyId('')
      setIssued('')
      setExpectedClearanceDate('')
      setMessage('Cheque recorded.')
    } catch (error) {
      setMessage(error.message)
    }
  }

  const settleOutsideCheque = async (event) => {
    event.preventDefault()
    const bank = banks.find((entry) => entry.id === settlementDraft.bankId)
    const bankName = bank?.name || settlementDraft.bankName.trim()
    if (settlementDraft.method === 'bank' && !bankName) { setSettlementError('Choose a bank account or enter the bank name.'); return }
    const outstanding = Math.max(0, Number(settlementDraft.cheque.amount || 0) - Number(settlementDraft.cheque.paidOutsideChequeAmount || 0))
    if (settlementDraft.replaceRemaining && Number(settlementDraft.amount) >= outstanding - 0.005) { setSettlementError('Payment amount must be less than the outstanding amount so a balance remains for the new cheque.'); return }
    setSettlementError('')
    try {
      const paymentDetails = {
        settlementAmount: Number(settlementDraft.amount),
        paymentMethod: settlementDraft.method,
        paymentDate: settlementDraft.date,
        remarks: settlementDraft.remarks.trim(),
        ...(settlementDraft.method === 'bank' ? { bankDetails: { bankName, accountNumber: bank?.accountNumber || settlementDraft.accountNumber.trim(), ...(bank ? { bankAccountId: bank.id } : {}) } } : {}),
      }
      const saved = settlementDraft.replaceRemaining
        ? await onSettleAndReplace?.(settlementDraft.cheque.id, { ...paymentDetails, replacementCheque: { number: settlementDraft.replacementNumber.trim(), bank: settlementDraft.replacementBank.trim(), issued: settlementDraft.replacementIssued, expectedClearanceDate: settlementDraft.replacementExpectedClearanceDate, notes: settlementDraft.remarks.trim() } })
        : await onStatusChange?.(settlementDraft.cheque.id, 'Paid by other method', paymentDetails)
      if (!saved) throw new Error('Payment could not be recorded. Please check the error and retry.')
      const left = Math.max(0, Number(settlementDraft.cheque.amount || 0) - Number(settlementDraft.cheque.paidOutsideChequeAmount || 0) - Number(settlementDraft.amount || 0))
      setMessage(settlementDraft.replaceRemaining ? `${money(settlementDraft.amount)} payment recorded; old cheque cancelled and replacement cheque ${settlementDraft.replacementNumber} added for ${money(left)}.` : left > 0.005 ? `Partial payment of ${money(settlementDraft.amount)} recorded. ${money(left)} remains on cheque ${settlementDraft.cheque.number || ''}.` : `Cheque ${settlementDraft.cheque.number || ''} fully settled by ${settlementDraft.method}.`)
      setSettlementDraft(null)
    } catch (error) { setSettlementError(error.message || 'Payment could not be recorded.') }
  }

  const submitReplacementCheque = async (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setReplacementError('')
    try {
      const saved = await onReplace?.(replacementDraft.cheque.id, {
        number: String(form.get('number') || '').trim(),
        bank: String(form.get('bank') || '').trim(),
        issued: String(form.get('issued') || ''),
        expectedClearanceDate: String(form.get('expectedClearanceDate') || ''),
        notes: String(form.get('notes') || '').trim(),
      })
      if (!saved) throw new Error('Replacement cheque could not be saved. Please retry.')
      setMessage(`Cheque ${replacementDraft.cheque.number || ''} cancelled; replacement cheque for ${money(replacementDraft.remaining)} added. The account balance was not changed again.`)
      setReplacementDraft(null)
    } catch (error) { setReplacementError(error.message || 'Replacement cheque could not be saved.') }
  }

  const partyOf = (cheque) => (cheque.direction === 'given' ? suppliers : customers).find((entry) => entry.id === cheque.partyId)?.name || cheque.party || '\u2014'
  const actions = {
    edit: setEditingCheque,
    status: async (cheque, status) => {
      const saved = await onStatusChange?.(cheque.id, status)
      if (saved) setMessage(status === 'Cleared' ? `Cheque ${cheque.number || ''} marked as cleared.` : `Cheque ${cheque.number || ''} saved as ${status.toLowerCase()}.`)
    },
    pay: (cheque) => { setSettlementError(''); setSettlementDraft({ cheque, amount: String(chequeLeft(cheque)), date: today, method: 'cash', bankId: '', bankName: '', accountNumber: '', remarks: '', replaceRemaining: false, replacementNumber: '', replacementBank: '', replacementIssued: today, replacementExpectedClearanceDate: cashDate(cheque) || today }) },
    replace: (cheque) => { setReplacementError(''); setReplacementDraft({ cheque, remaining: chequeLeft(cheque), issued: today, expectedClearanceDate: cashDate(cheque) || today }) },
    remove: (cheque) => { if (window.confirm(`Delete cheque ${cheque.number || ''}?`)) onDelete?.(cheque.id) },
  }
  const openTab = (tab) => { setActiveTab(tab); setAdding(false); setMessage(''); setFilter('waiting'); setQuery(''); setSeriesId(''); if (tab !== 'overview') setDirection(tab === 'customer' ? 'received' : 'given') }
  const given = cheques.filter((row) => row.direction === 'given')
  const received = cheques.filter((row) => row.direction !== 'given')
  const tabCheques = activeTab === 'supplier' ? given : activeTab === 'customer' ? received : cheques
  const totals = chequeTotals(tabCheques, today)
  const words = query.trim().toLowerCase()
  const found = tabCheques.filter((cheque) => (!seriesId || cheque.seriesId === seriesId) && (!words || [partyOf(cheque), cheque.number, cheque.bank, cheque.amount].some((value) => String(value || '').toLowerCase().includes(words))))
  const shown = found.filter(chequeFilters.find(([key]) => key === filter)[2])
  const lateCheques = cheques.filter((cheque) => isWaiting(cheque) && cashDate(cheque) && daysUntil(cashDate(cheque), today) < 0)

  return (
    <main className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-12 py-6 sm:py-8 lg:py-10">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
      <p className="text-[#78716c] text-xs sm:text-[13px] font-bold tracking-[3px] uppercase mb-1">
        YOUR WHOLESALE WORKSPACE · <span dir="rtl">{'\u0622\u067e \u06a9\u06cc \u062f\u06a9\u0627\u0646'}</span>
      </p>
      <h1 className="text-[#1c1917] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
        Cheque register <span className="text-lg sm:text-xl lg:text-2xl font-semibold text-[#78716c]" dir="rtl">{'\u0686\u06cc\u06a9 \u0631\u062c\u0633\u0679\u0631'}</span>
      </h1>
      <p className="mt-1 text-xs sm:text-sm text-[#78716c]">
        Track pending, cleared and returned cheques. · <span dir="rtl">{'\u0686\u06cc\u06a9\u0648\u06ba \u06a9\u06cc \u062a\u0641\u0635\u06cc\u0644\u0627\u062a'}</span>
      </p>
        </div>
        {activeTab !== 'overview' && <button type="button" className={`h-11 rounded-xl px-5 text-sm font-semibold ${adding ? 'border border-[#e7e5e4] bg-white text-[#1c1917]' : 'bg-[#ea580c] text-white hover:bg-[#c2410c]'}`} onClick={() => { setMessage(''); setAdding((value) => !value) }}>
          {adding ? 'Close cheque form' : `Add ${activeTab} cheque`}
        </button>}
      </div>
      <div role="tablist" aria-label="Cheque register screens" className="mb-5 flex gap-1 overflow-x-auto border-b border-[#e7e5e4]">
        {[['overview', 'Overview', cheques], ['supplier', 'Supplier cheques', given], ['customer', 'Customer cheques', received]].map(([tab, label, rows]) => <button key={tab} type="button" role="tab" aria-selected={activeTab === tab} onClick={() => openTab(tab)} className={`-mb-px shrink-0 whitespace-nowrap border-b-2 px-3 py-3 text-sm font-semibold sm:px-4 ${activeTab === tab ? 'border-[#ea580c] text-[#ea580c]' : 'border-transparent text-[#57534e] hover:text-[#1c1917]'}`}>{label}<span className="ml-2 rounded-full bg-[#f5f5f4] px-2 py-0.5 text-xs text-[#57534e]">{rows.filter(isWaiting).length}</span></button>)}
      </div>
      {message && <div role="status" className="mb-5 flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900"><p>{message}</p><button type="button" aria-label="Close message" onClick={() => setMessage('')} className="h-8 w-8 shrink-0 rounded-lg text-lg leading-none hover:bg-emerald-100">×</button></div>}
        {adding && direction === 'given' && <ChequeSeriesForm suppliers={suppliers} bankNames={[...new Set(cheques.map((cheque) => cheque.bank).filter(Boolean))]} onSave={async (series) => {
          const saved = await onCreateSeries?.(series)
          if (saved) { setAdding(false); setMessage(`${saved.count} cheques saved. ${money(saved.amount)} taken off the supplier balance.`) }
          return saved
        }} />}
        {adding && direction === 'received' && (
          <form onSubmit={submitCheque} className="mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 p-4 rounded-xl bg-white border border-[#e7e5e4]">
            <label className="text-xs font-semibold text-[#1c1917]">Account
              <select value={partyId} onChange={(event) => setPartyId(event.target.value)} required className="mt-1 w-full h-10 px-3 rounded-lg border border-[#e7e5e4]">
                <option value="">Choose account</option>
                {parties.map((party) => <option key={party.id} value={party.id}>{party.name}</option>)}
              </select>
            </label>
            <label className="text-xs font-semibold text-[#1c1917]">Cheque number<input name="number" className="mt-1 w-full h-10 px-3 rounded-lg border border-[#e7e5e4]" /></label>
            <label className="text-xs font-semibold text-[#1c1917]">Bank<input name="bank" className="mt-1 w-full h-10 px-3 rounded-lg border border-[#e7e5e4]" /></label>
            <label className="text-xs font-semibold text-[#1c1917]">Amount<input name="amount" type="number" min="0.01" step="0.01" required className="mt-1 w-full h-10 px-3 rounded-lg border border-[#e7e5e4]" /></label>
            <label className="text-xs font-semibold text-[#1c1917]">Issued<DateDmyInput name="issued" required value={issued || calendarDate} onChange={(event) => setIssued(event.target.value)} className="mt-1 w-full h-10 px-3 rounded-lg border border-[#e7e5e4]" /></label>
            <label className="text-xs font-semibold text-[#1c1917]">Expected clearance<DateDmyInput name="expectedClearanceDate" value={expectedClearanceDate} onChange={(event) => setExpectedClearanceDate(event.target.value)} className="mt-1 w-full h-10 px-3 rounded-lg border border-[#e7e5e4]" /></label>
            <button className="self-end h-10 rounded-lg bg-[#ea580c] text-white text-sm font-semibold" type="submit">Save cheque</button>
          </form>
        )}

      {activeTab === 'overview' ? <>
        <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <StatTile label="We have to pay" {...chequeTotals(given, today).waiting} onClick={() => openTab('supplier')} />
          <StatTile label="We will receive" {...chequeTotals(received, today).waiting} onClick={() => openTab('customer')} />
          <StatTile label="Late" tone="late" {...totals.late} />
          <StatTile label="Next 7 days" {...totals.week} />
        </div>
        <section className="mb-8 grid items-start gap-5 xl:grid-cols-[minmax(0,420px)_minmax(0,1fr)]" aria-label="Cheque overview">
          <div className="rounded-2xl border border-[#e7e5e4] bg-white p-4">
            <div className="mb-3 flex items-center justify-between"><button type="button" aria-label="Previous month" onClick={() => setCalendarMonth(new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1, 1))} className="h-10 w-10 rounded-lg border border-[#e7e5e4]">‹</button><strong data-no-translate>{calendarMonth.toLocaleDateString('en', { month: 'long', year: 'numeric' })}</strong><button type="button" aria-label="Next month" onClick={() => setCalendarMonth(new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 1))} className="h-10 w-10 rounded-lg border border-[#e7e5e4]">›</button></div>
            <div data-no-translate className="grid grid-cols-7 gap-1 text-center text-xs">{['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => <div key={day} className="py-1 font-semibold text-[#78716c]">{day}</div>)}
              {monthCells.map((day) => {
                const key = localDateString(day)
                const rows = dateCheques.get(key) || []
                const out = rows.filter((row) => row.direction === 'given').length
                const chosen = calendarDate === key
                return <button key={key} type="button" aria-pressed={chosen} aria-label={`${formatDmyDate(key)}, ${rows.length} cheques`} onClick={() => setCalendarDate(key)} className={`flex h-12 flex-col items-center justify-center gap-0.5 rounded-lg text-sm ${chosen ? 'bg-[#1c1917] font-bold text-white' : day.getMonth() !== calendarMonth.getMonth() ? 'text-[#a8a29e]' : key === today ? 'border border-[#ea580c] font-bold text-[#ea580c]' : rows.length ? 'bg-[#fafaf9] font-bold text-[#1c1917]' : 'text-[#1c1917] hover:bg-[#fafaf9]'}`}>
                  <span>{day.getDate()}</span>
                  {rows.length > 0 && <span className="flex gap-0.5 text-[10px] font-bold leading-none text-white">{out > 0 && <span className="rounded bg-[#ea580c] px-1 py-0.5">{out}</span>}{rows.length > out && <span className="rounded bg-emerald-700 px-1 py-0.5">{rows.length - out}</span>}</span>}
                </button>
              })}
            </div>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#57534e]"><span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-sm bg-[#ea580c]" /><span>We pay</span></span><span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-sm bg-emerald-700" /><span>We receive</span></span></div>
          </div>
          <div className="min-w-0">
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2"><h2 className="text-lg font-bold text-[#1c1917]"><span>Cheques on</span> <span data-no-translate>{formatDmyDate(calendarDate)}</span></h2></div>
            {selectedDayCheques.length ? <ChequeSections cheques={selectedDayCheques} today={today} partyOf={partyOf} actions={actions} showSide titles={false} /> : <p className="rounded-2xl border border-dashed border-[#d6d3d1] p-6 text-center text-sm text-[#78716c]">No cheques expected on this date.</p>}
          </div>
        </section>
        {lateCheques.length > 0 && <ChequeSections cheques={lateCheques} today={today} partyOf={partyOf} actions={actions} showSide />}
      </> : <>
        <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-3">
          <div className="col-span-2 grid lg:col-span-1"><StatTile label="Still to be cashed" {...totals.waiting} /></div>
          <StatTile label="Next 7 days" {...totals.week} />
          <StatTile label="Late" tone="late" {...totals.late} />
        </div>
        {activeTab === 'supplier' && <SeriesList cheques={given} selected={seriesId} onSelect={(id) => { setSeriesId(id); setFilter(id ? 'all' : 'waiting') }} onDelete={async (id) => { const saved = await onDeleteSeries?.(id); if (saved) { setSeriesId(''); setFilter('waiting') } }} />}
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <div role="group" aria-label="Show cheques" className="flex max-w-full flex-wrap gap-2">
            {chequeFilters.map(([key, label, test]) => <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)} className={`h-10 rounded-full border px-3.5 text-xs font-semibold ${filter === key ? 'border-[#1c1917] bg-[#1c1917] text-white' : 'border-[#e7e5e4] bg-white text-[#57534e] hover:border-[#a8a29e]'}`}>{label}<span className="ml-1.5 opacity-70">{found.filter(test).length}</span></button>)}
          </div>
          <input type="search" aria-label="Search cheques" placeholder="Search name or number" value={query} onChange={(event) => setQuery(event.target.value)} className="h-10 w-full rounded-xl border border-[#e7e5e4] bg-white px-3 text-sm sm:ml-auto sm:w-80" />
        </div>
        {shown.length ? <ChequeSections cheques={shown} today={today} partyOf={partyOf} actions={actions} /> : <p className="rounded-2xl border border-dashed border-[#d6d3d1] p-8 text-center text-sm text-[#78716c]">No cheques here.</p>}
      </>}
      {editingCheque && <EditChequeDialog cheque={editingCheque} onClose={() => setEditingCheque(null)} onSave={async (details) => { const saved = await onUpdateDetails?.(editingCheque.id, details); if (saved) setEditingCheque(null); return saved }} />}
      {settlementDraft && <div className="fixed inset-0 z-[1000] grid place-items-center bg-black/40 p-4"><form role="dialog" aria-modal="true" aria-labelledby="settle-cheque-title" onSubmit={settleOutsideCheque} className="w-full max-w-lg space-y-4 rounded-2xl bg-white p-5 shadow-xl">
        <div><h2 id="settle-cheque-title" className="text-xl font-bold text-[#1c1917]">Record payment outside cheque</h2><p className="mt-1 text-sm text-[#78716c]">{settlementDraft.cheque.party || (settlementDraft.cheque.direction === 'given' ? 'Supplier' : 'Customer')} · {settlementDraft.cheque.number || 'Cheque'} · Original amount {money(settlementDraft.cheque.amount)}. Already paid {money(settlementDraft.cheque.paidOutsideChequeAmount)}; remaining {money(Math.max(0, Number(settlementDraft.cheque.amount || 0) - Number(settlementDraft.cheque.paidOutsideChequeAmount || 0)))}.</p></div>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="grid gap-1 text-sm font-semibold">Payment amount<input aria-label="Payment amount" required type="number" min="0.01" max={Math.max(0.01, Number(settlementDraft.cheque.amount || 0) - Number(settlementDraft.cheque.paidOutsideChequeAmount || 0) - (settlementDraft.replaceRemaining ? 0.01 : 0))} step="0.01" value={settlementDraft.amount} onChange={(event) => setSettlementDraft((current) => ({ ...current, amount: event.target.value }))} className="h-10 rounded-lg border px-3 font-normal" /></label>
          <label className="grid gap-1 text-sm font-semibold">Payment date<DateDmyInput required value={settlementDraft.date} onChange={(event) => setSettlementDraft((current) => ({ ...current, date: event.target.value }))} className="h-10 rounded-lg border px-3 font-normal" /></label>
          <label className="grid gap-1 text-sm font-semibold">Received / paid by<select value={settlementDraft.method} onChange={(event) => setSettlementDraft((current) => ({ ...current, method: event.target.value }))} className="h-10 rounded-lg border px-3 font-normal"><option value="cash">Cash</option><option value="bank">Bank / transfer</option></select></label>
          <label className="flex items-center gap-2 text-sm font-semibold sm:col-span-2"><input type="checkbox" checked={settlementDraft.replaceRemaining} onChange={(event) => setSettlementDraft((current) => ({ ...current, replaceRemaining: event.target.checked, amount: event.target.checked ? '' : current.amount }))} />Add a new cheque for the remaining amount and cancel the old cheque</label>
          {settlementDraft.replaceRemaining && <>
            <p className="text-xs text-[#78716c] sm:col-span-2">Enter the partial cash/bank amount above. The new cheque will be created for the outstanding balance after this payment.</p>
            <label className="grid gap-1 text-sm font-semibold">New cheque number<input required value={settlementDraft.replacementNumber} onChange={(event) => setSettlementDraft((current) => ({ ...current, replacementNumber: event.target.value }))} className="h-10 rounded-lg border px-3 font-normal" /></label>
            <label className="grid gap-1 text-sm font-semibold">New cheque bank<input required value={settlementDraft.replacementBank} onChange={(event) => setSettlementDraft((current) => ({ ...current, replacementBank: event.target.value }))} className="h-10 rounded-lg border px-3 font-normal" /></label>
            <label className="grid gap-1 text-sm font-semibold">Cheque issued<DateDmyInput required value={settlementDraft.replacementIssued} onChange={(event) => setSettlementDraft((current) => ({ ...current, replacementIssued: event.target.value }))} className="h-10 rounded-lg border px-3 font-normal" /></label>
            <label className="grid gap-1 text-sm font-semibold">Expected clearance<DateDmyInput required value={settlementDraft.replacementExpectedClearanceDate} onChange={(event) => setSettlementDraft((current) => ({ ...current, replacementExpectedClearanceDate: event.target.value }))} className="h-10 rounded-lg border px-3 font-normal" /></label>
          </>}
          {settlementDraft.method === 'bank' && <><label className="grid gap-1 text-sm font-semibold sm:col-span-2">Bank account<select value={settlementDraft.bankId} onChange={(event) => setSettlementDraft((current) => ({ ...current, bankId: event.target.value }))} className="h-10 rounded-lg border px-3 font-normal"><option value="">{banks.length ? 'Choose account or enter bank name' : 'Enter bank name below'}</option>{banks.filter((entry) => entry.active !== false).map((bank) => <option value={bank.id} key={bank.id}>{bank.name}</option>)}</select></label>{!settlementDraft.bankId && <label className="grid gap-1 text-sm font-semibold">Bank name<input required value={settlementDraft.bankName} onChange={(event) => setSettlementDraft((current) => ({ ...current, bankName: event.target.value }))} className="h-10 rounded-lg border px-3 font-normal" /></label>}{!settlementDraft.bankId && <label className="grid gap-1 text-sm font-semibold">Account / reference<input value={settlementDraft.accountNumber} onChange={(event) => setSettlementDraft((current) => ({ ...current, accountNumber: event.target.value }))} className="h-10 rounded-lg border px-3 font-normal" /></label>}</>}
          <label className="grid gap-1 text-sm font-semibold sm:col-span-2">Note (optional)<input value={settlementDraft.remarks} onChange={(event) => setSettlementDraft((current) => ({ ...current, remarks: event.target.value }))} className="h-10 rounded-lg border px-3 font-normal" /></label>
        </div>
        {settlementError && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{settlementError}</p>}
        <div className="flex justify-end gap-2"><button type="button" onClick={() => setSettlementDraft(null)} className="rounded-lg border px-4 py-2 text-sm">Cancel</button><button type="submit" className="rounded-lg bg-[#ea580c] px-4 py-2 text-sm font-semibold text-white">{settlementDraft.replaceRemaining ? 'Save payment & replace cheque' : 'Save payment'}</button></div>
      </form></div>}
      {replacementDraft && <div className="fixed inset-0 z-[1000] grid place-items-center bg-black/40 p-4"><form role="dialog" aria-modal="true" aria-labelledby="replace-cheque-title" onSubmit={submitReplacementCheque} className="w-full max-w-lg space-y-4 rounded-2xl bg-white p-5 shadow-xl">
        <div><h2 id="replace-cheque-title" className="text-xl font-bold text-[#1c1917]">Add replacement cheque</h2><p className="mt-1 text-sm text-[#78716c]">The old cheque will be cancelled. A new cheque for the remaining {money(replacementDraft.remaining)} will be added for {replacementDraft.cheque.party || 'this account'}. Payments already recorded stay in the customer or supplier khata.</p></div>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="grid gap-1 text-sm font-semibold">New cheque number<input name="number" required className="h-10 rounded-lg border px-3 font-normal" /></label>
          <label className="grid gap-1 text-sm font-semibold">Bank<input name="bank" required className="h-10 rounded-lg border px-3 font-normal" /></label>
          <label className="grid gap-1 text-sm font-semibold">Issued<DateDmyInput name="issued" required value={replacementDraft.issued} onChange={(event) => setReplacementDraft((current) => ({ ...current, issued: event.target.value }))} className="h-10 rounded-lg border px-3 font-normal" /></label>
          <label className="grid gap-1 text-sm font-semibold">Expected clearance<DateDmyInput name="expectedClearanceDate" required value={replacementDraft.expectedClearanceDate} onChange={(event) => setReplacementDraft((current) => ({ ...current, expectedClearanceDate: event.target.value }))} className="h-10 rounded-lg border px-3 font-normal" /></label>
          <label className="grid gap-1 text-sm font-semibold sm:col-span-2">Notes (optional)<input name="notes" className="h-10 rounded-lg border px-3 font-normal" /></label>
        </div>
        {replacementError && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{replacementError}</p>}
        <div className="flex justify-end gap-2"><button type="button" onClick={() => setReplacementDraft(null)} className="rounded-lg border px-4 py-2 text-sm">Cancel</button><button type="submit" className="rounded-lg bg-[#ea580c] px-4 py-2 text-sm font-semibold text-white">Cancel old & add new</button></div>
      </form></div>}
    </main>
  )
}

// Pressing a card shows only its cheques in the list below; pressing it again shows them all.
function SeriesList({ cheques, selected, onSelect, onDelete }) {
  const series = chequeSeriesSummaries(cheques).filter((entry) => entry.waiting || entry.id === selected)
  if (!series.length) return null
  return <section className="mb-6" aria-labelledby="cheque-series-title">
    <h2 id="cheque-series-title" className="mb-2 px-1 text-sm font-bold text-[#1c1917]">Cheques given together</h2>
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{series.map((entry) => <article key={entry.id} className={`flex flex-col rounded-2xl border bg-white ${selected === entry.id ? 'border-[#ea580c] ring-2 ring-[#ea580c]/20' : 'border-[#e7e5e4]'}`}>
      <button type="button" aria-pressed={selected === entry.id} onClick={() => onSelect(selected === entry.id ? '' : entry.id)} className="w-full flex-1 rounded-2xl p-4 text-left">
        <span className="flex items-start justify-between gap-3">
          <span data-no-translate className="min-w-0"><strong className="block truncate text-[15px] text-[#1c1917]">{entry.party}</strong><span className="block text-xs text-[#78716c]">{`# ${entry.numbers} \u00b7 ${String(entry.bank || '').toUpperCase()}`}</span></span>
          <strong data-no-translate className="shrink-0 text-base tabular-nums text-[#1c1917]">{money(entry.waitingAmount)}</strong>
        </span>
        <span className="mt-3 flex gap-1" aria-hidden="true">{Array.from({ length: entry.count }, (_, index) => <i key={index} className={`h-2 flex-1 rounded-full ${index < entry.cleared ? 'bg-emerald-600' : 'bg-[#e7e5e4]'}`} />)}</span>
        <span className="mt-2 flex flex-wrap justify-between gap-x-3 gap-y-1 text-xs text-[#57534e]"><span>{`${entry.cleared} of ${entry.count} cleared`}</span>{entry.nextDate && <span><span>Next</span> <strong data-no-translate>{formatDmyDate(entry.nextDate)}</strong></span>}</span>
      </button>
      {selected === entry.id && entry.canDelete && <div className="border-t border-[#f5f5f4] px-4 py-2.5"><button type="button" onClick={() => { if (window.confirm(`Delete all ${entry.count} cheques? Their amount goes back on the supplier balance.`)) onDelete(entry.id) }} className="text-xs font-semibold text-red-700 hover:underline">Delete all</button></div>}
    </article>)}</div>
  </section>
}

function EditChequeDialog({ cheque, onClose, onSave }) {
  const [dueDate, setDueDate] = useState(cheque.expectedClearanceDate || cheque.dueDate || '')
  const [notes, setNotes] = useState(cheque.notes || '')
  const [reason, setReason] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const submit = async (event) => {
    event.preventDefault()
    if (saving) return
    setSaving(true)
    setError('')
    try {
      const saved = await onSave({ expectedClearanceDate: dueDate, notes, remarks: reason })
      if (!saved) throw new Error('Cheque details could not be saved. Please retry.')
    } catch (issue) {
      setError(issue.message || 'Cheque details could not be saved.')
    } finally {
      setSaving(false)
    }
  }
  return <div className="fixed inset-0 z-[1000] grid place-items-center bg-black/40 p-4"><form role="dialog" aria-modal="true" aria-labelledby="edit-cheque-title" onSubmit={submit} className="w-full max-w-lg space-y-4 rounded-2xl bg-white p-5 shadow-xl"><div className="flex justify-between"><h2 id="edit-cheque-title" className="text-lg font-bold">Edit cheque details</h2><button type="button" disabled={saving} onClick={onClose} aria-label="Close">×</button></div>{error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}<label className="block text-sm font-semibold">Expected clearance<DateDmyInput required value={dueDate} onChange={(event) => setDueDate(event.target.value)} className="mt-1 h-10 w-full rounded-lg border px-3" /></label><label className="block text-sm font-semibold">Notes<input value={notes} onChange={(event) => setNotes(event.target.value)} className="mt-1 h-10 w-full rounded-lg border px-3" /></label>{dueDate !== (cheque.expectedClearanceDate || cheque.dueDate || '') && <label className="block text-sm font-semibold">Reason for rescheduling<input required value={reason} onChange={(event) => setReason(event.target.value)} className="mt-1 h-10 w-full rounded-lg border px-3" /></label>}<div className="flex justify-end gap-2"><button type="button" disabled={saving} onClick={onClose} className="rounded-lg border px-4 py-2 disabled:opacity-50">Cancel</button><button type="submit" disabled={saving} className="rounded-lg bg-[#ea580c] px-4 py-2 font-semibold text-white disabled:opacity-50">{saving ? 'Saving…' : 'Save'}</button></div></form></div>
}
