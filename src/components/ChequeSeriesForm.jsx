import { useMemo, useRef, useState } from 'react'
import DateDmyInput from './DateDmyInput.jsx'
import { localDateString } from '../data/businessLogic.js'
import { chequeSeriesRows } from '../data/chequeSeries.js'

const money = (amount) => `Rs. ${Math.round(Number(amount || 0)).toLocaleString()}`
const field = 'mt-1 w-full h-10 px-3 rounded-lg border border-[#e7e5e4] bg-white'
const dayKey = (day) => `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, '0')}-${String(day.getDate()).padStart(2, '0')}`

// Several cheques of one cheque book given to a supplier: the first number and how many there
// are make the list, and the days picked on the calendar are shared out over them in order.
export default function ChequeSeriesForm({ suppliers = [], bankNames = [], onSave }) {
  const today = localDateString()
  const [partyId, setPartyId] = useState('')
  const [firstNumber, setFirstNumber] = useState('')
  const [count, setCount] = useState('5')
  const [amount, setAmount] = useState('')
  const [bank, setBank] = useState('')
  const [issued, setIssued] = useState(today)
  const [dates, setDates] = useState([])
  const [changes, setChanges] = useState({})
  const [month, setMonth] = useState(() => { const now = new Date(); return new Date(now.getFullYear(), now.getMonth(), 1) })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const key = useRef(globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random()}`)

  const rows = useMemo(() => chequeSeriesRows({ firstNumber, count, amount, dates, changes }), [firstNumber, count, amount, dates, changes])
  const total = rows.reduce((sum, row) => sum + Number(row.amount || 0), 0)
  const supplier = suppliers.find((entry) => entry.id === partyId)
  const change = (index, name, value) => setChanges((current) => ({ ...current, [index]: { ...current[index], [name]: value } }))
  const pickDate = (date) => {
    setError('')
    if (!dates.includes(date) && dates.length >= rows.length) { setError('Every cheque already has a date. Remove a date first or add more cheques.'); return }
    setDates((current) => current.includes(date) ? current.filter((entry) => entry !== date) : [...current, date].sort())
    // The dates are shared out again, so dates typed in the list no longer apply.
    setChanges((current) => Object.fromEntries(Object.entries(current).map(([index, { date: _date, ...kept }]) => [index, kept])))
  }

  const submit = async (event) => {
    event.preventDefault()
    if (saving) return
    if (dates.length > rows.length) { setError('There are more dates than cheques. Remove some dates.'); return }
    if (rows.some((row) => !row.date)) { setError('Choose a cash date for every cheque.'); return }
    setSaving(true)
    setError('')
    try {
      const saved = await onSave({ partyId, bank: bank.trim(), issued, idempotencyKey: key.current, cheques: rows.map((row) => ({ number: row.number.trim(), date: row.date, amount: Number(row.amount) })) })
      if (!saved) throw new Error('The cheques could not be saved. Please retry.')
    } catch (issue) {
      setError(issue.message)
      setSaving(false)
    }
  }

  const blanks = month.getDay()
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  return (
    <form onSubmit={submit} className="mb-8 grid gap-5 rounded-2xl border border-[#e7e5e4] bg-white p-4 sm:p-5">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <label className="text-xs font-semibold text-[#1c1917]">Supplier
          <select required value={partyId} onChange={(event) => setPartyId(event.target.value)} className={field}>
            <option value="">Choose supplier</option>
            {suppliers.map((entry) => <option key={entry.id} value={entry.id} data-no-translate>{entry.name}</option>)}
          </select>
        </label>
        <label className="text-xs font-semibold text-[#1c1917]">First cheque number (serial)<input name="firstNumber" required value={firstNumber} onChange={(event) => setFirstNumber(event.target.value)} className={field} /></label>
        <label className="text-xs font-semibold text-[#1c1917]">How many cheques
          <input name="count" type="number" min="1" max="100" step="1" required value={count} onChange={(event) => setCount(event.target.value)} className={field} />
        </label>
        <label className="text-xs font-semibold text-[#1c1917]">Amount of each cheque<input name="amount" type="number" min="1" step="0.01" required value={amount} onChange={(event) => setAmount(event.target.value)} className={field} /></label>
        <label className="text-xs font-semibold text-[#1c1917]">Bank<input name="bank" required list="cheque-series-banks" value={bank} onChange={(event) => setBank(event.target.value)} className={field} /></label>
        <datalist id="cheque-series-banks">{bankNames.map((name) => <option key={name} value={name} />)}</datalist>
        <label className="text-xs font-semibold text-[#1c1917]">Date given<DateDmyInput required value={issued} onChange={(event) => setIssued(event.target.value)} className={field} /></label>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(280px,360px)_minmax(0,1fr)]">
        <div className="rounded-xl border border-[#e7e5e4] p-3">
          <p className="text-sm font-bold text-[#1c1917]">Choose the cash dates</p>
          <p className="mt-0.5 mb-2 text-xs text-[#78716c]">{`${dates.length} of ${rows.length} dates chosen`}</p>
          <div className="mb-2 flex items-center justify-between">
            <button type="button" aria-label="Previous month" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))} className="h-9 w-9 rounded-lg border">‹</button>
            <strong className="text-sm">{month.toLocaleDateString('en', { month: 'long', year: 'numeric' })}</strong>
            <button type="button" aria-label="Next month" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))} className="h-9 w-9 rounded-lg border">›</button>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center" data-no-translate>
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => <span key={day} className="py-1 text-[11px] font-semibold text-[#78716c]">{day}</span>)}
            {Array.from({ length: blanks }, (_, index) => <span key={`blank-${index}`} />)}
            {Array.from({ length: days }, (_, index) => {
              const date = dayKey(new Date(month.getFullYear(), month.getMonth(), index + 1))
              const chosen = dates.includes(date)
              return <button key={date} type="button" data-date={date} aria-pressed={chosen} onClick={() => pickDate(date)} className={`h-10 rounded-lg text-sm ${chosen ? 'bg-[#ea580c] font-bold text-white' : date === today ? 'border border-[#ea580c] text-[#ea580c]' : 'hover:bg-[#ffedd5]'}`}>{index + 1}</button>
            })}
          </div>
          <p className="mt-2 text-xs text-[#78716c]">With fewer dates than cheques, the cheques are shared equally over them.</p>
        </div>

        <div className="min-w-0 rounded-xl border border-[#e7e5e4]">
          <div className="max-h-[420px] overflow-auto">
            <table className="w-full text-left text-sm">
              <thead className="sticky top-0 bg-[#fafaf9] text-[11px] font-bold uppercase text-[#78716c]"><tr><th className="px-2 py-2 sm:px-3">Cheque number</th><th className="px-2 py-2 sm:px-3">Cash date</th><th className="px-2 py-2 sm:px-3">Amount</th></tr></thead>
              <tbody className="divide-y divide-[#f5f5f4]">
                {rows.map((row, index) => <tr key={index}>
                  <td className="px-2 py-1.5 sm:px-3"><input aria-label={`Number of cheque ${index + 1}`} required value={row.number} onChange={(event) => change(index, 'number', event.target.value)} className="h-9 w-full min-w-16 rounded-lg border border-[#e7e5e4] px-2" /></td>
                  <td className="px-2 py-1.5 sm:px-3"><DateDmyInput aria-label={`Date of cheque ${index + 1}`} value={row.date} onChange={(event) => change(index, 'date', event.target.value)} className="h-9 w-full min-w-24 rounded-lg border border-[#e7e5e4] px-2" /></td>
                  <td className="px-2 py-1.5 sm:px-3"><input aria-label={`Amount of cheque ${index + 1}`} type="number" min="1" step="0.01" required value={row.amount} onChange={(event) => change(index, 'amount', event.target.value)} className="h-9 w-full min-w-20 rounded-lg border border-[#e7e5e4] px-2" /></td>
                </tr>)}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#f7efe9] p-4">
        <div className="text-sm">
          <p className="font-bold text-[#1c1917]">{`${rows.length} cheques · ${money(total)}`}</p>
          {supplier && <p className="mt-1 text-[#57534e]">{`Supplier balance: ${money(supplier.balance)} now, ${money(Number(supplier.balance || 0) - total)} after these cheques`}</p>}
        </div>
        <button type="submit" disabled={saving} className="h-11 rounded-xl bg-[#ea580c] px-6 text-sm font-semibold text-white disabled:opacity-50">{saving ? 'Saving…' : 'Save cheques'}</button>
      </div>
      {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
    </form>
  )
}
