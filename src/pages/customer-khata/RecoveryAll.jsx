import { useEffect, useRef, useState } from 'react'
import { localDateString } from '../../data/businessLogic.js'
import { useKeyboardScope } from '../../keyboard/useKeyboardScope.js'
import { focusNextRecoveryField, normalizeRecoveryAmount, recoveryLines } from './recoveryAmount.js'

const money = (amount) => `Rs. ${Math.round(Number(amount || 0)).toLocaleString()}`

export default function RecoveryAll({ customers, onClose, onSave }) {
  const [search, setSearch] = useState('')
  const [cityFilter, setCityFilter] = useState('')
  const [amounts, setAmounts] = useState({})
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const savingRef = useRef(false)
  const keyboard = useKeyboardScope({ onEscape: () => { if (!savingRef.current) onClose() }, trapFocus: true })
  const cities = [...new Set(customers.map(c => c.city).filter(Boolean))].sort()
  const filtered = customers.filter((customer) => {
    const matchSearch = !search || `${customer.name} ${customer.phone || ''}`.toLowerCase().includes(search.toLowerCase())
    const matchCity = !cityFilter || customer.city === cityFilter
    return matchSearch && matchCity
  })
  const recoverable = customers.filter((customer) => Number(customer.balance || 0) > 0)
  const totalBalance = recoverable.reduce((sum, customer) => sum + Number(customer.balance), 0)
  const lines = recoveryLines(recoverable, amounts)
  const totalRecovery = lines.reduce((sum, line) => sum + line.amount, 0)
  const invalid = recoverable.some((customer) => Number(amounts[customer.id] || 0) > Number(customer.balance))

  useEffect(() => {
    const opener = document.activeElement
    keyboard.ref.current?.querySelector('[data-recovery-amount]')?.focus()
    return () => { if (opener?.isConnected) opener.focus() }
  }, [])

  const nextRecovery = (event) => focusNextRecoveryField(event, keyboard.ref.current)

  const submit = async (event) => {
    event.preventDefault()
    if (savingRef.current) return
    if (invalid) return setError('A cash recovery exceeds the customer outstanding balance.')
    if (!lines.length) return setError('Enter a cash recovery for at least one customer.')
    savingRef.current = true
    setSaving(true)
    setError('')
    try {
      const saved = await onSave({ items: lines, method: 'cash', date: localDateString() })
      if (saved) onClose()
      else setError('Could not save the recoveries. Please review the amounts and try again.')
    } catch (issue) {
      setError(issue.message || 'Could not save the recoveries.')
    } finally {
      savingRef.current = false
      setSaving(false)
    }
  }

  return <div className="fixed inset-0 z-50 bg-[#382a20]/40 flex items-center justify-center p-3 sm:p-6" onMouseDown={(event) => { if (event.target === event.currentTarget && !savingRef.current) onClose() }}>
    <section ref={keyboard.ref} onKeyDown={keyboard.onKeyDown} role="dialog" aria-modal="true" aria-label="Recovery All" className="w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl border border-[#e7e5e4] bg-white shadow-2xl">
      <header className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#e7e5e4] bg-white px-4 py-4 sm:px-6">
        <div><h2 className="text-xl font-bold text-[#1c1917]">Recovery All</h2><p className="text-xs text-[#78716c]">Cash recovery for multiple customers in one save.</p></div>
        <button type="button" onClick={onClose} disabled={saving} aria-label="Close Recovery All" className="h-9 w-9 rounded-lg text-2xl text-[#78716c] hover:bg-[#fff7ed] disabled:opacity-50">×</button>
      </header>
      <form onSubmit={submit} className="p-4 sm:p-6">
        <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
          <input type="text" placeholder="Search by name or phone..." value={search} onChange={(e) => setSearch(e.target.value)} className="h-10 flex-1 rounded-lg border border-[#e7e5e4] bg-white px-3 text-sm text-[#1c1917] placeholder:text-[#a69f9a]" />
          <select value={cityFilter} onChange={(e) => setCityFilter(e.target.value)} className="h-10 rounded-lg border border-[#e7e5e4] bg-white px-3 text-sm text-[#1c1917]">
            <option value="">All cities</option>
            {cities.map(city => <option key={city} value={city}>{city}</option>)}
          </select>
        </div>
        {error && <p role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        <div className="hidden grid-cols-[minmax(0,2fr)_1fr_1fr_1fr] gap-4 border-b border-[#e7e5e4] pb-2 text-xs font-bold uppercase text-[#78716c] sm:grid">
          <span>Customer</span><span>Current balance</span><span>Cash recovery</span><span>Remaining balance</span>
        </div>
        <div className="divide-y divide-[#f5f5f4]">
          {filtered.map((customer) => {
            const balance = Number(customer.balance || 0)
            const amount = Number(amounts[customer.id] || 0)
            const canRecover = balance > 0
            return <div key={customer.id} className="grid grid-cols-1 gap-2 py-3 sm:grid-cols-[minmax(0,2fr)_1fr_1fr_1fr] sm:items-center sm:gap-4">
              <strong className="text-sm text-[#1c1917]">{customer.name}</strong>
              <div><span className="block text-xs text-[#78716c] sm:hidden">Current balance</span><span className="text-sm text-[#44403c]">{money(balance)}{balance < 0 ? ' advance' : ''}</span></div>
              <div>
                <label className="block text-xs text-[#78716c] sm:sr-only" htmlFor={`recovery-${customer.id}`}>Cash recovery for {customer.name}</label>
                <input id={`recovery-${customer.id}`} data-recovery-amount={canRecover ? '' : undefined} data-keyboard-native type="number" inputMode="decimal" min="0" max={canRecover ? balance : 0} step="0.01" disabled={!canRecover} value={amounts[customer.id] ?? '0'} onFocus={() => setAmounts((current) => Number(current[customer.id] ?? 0) === 0 ? { ...current, [customer.id]: '' } : current)} onBlur={() => setAmounts((current) => current[customer.id] === '' ? { ...current, [customer.id]: '0' } : current)} onChange={(event) => setAmounts((current) => ({ ...current, [customer.id]: normalizeRecoveryAmount(event.target.value) }))} onKeyDown={nextRecovery} className="h-10 w-full rounded-lg border border-[#e7e5e4] bg-white px-3 text-sm text-[#1c1917] disabled:bg-[#fff7ed] disabled:text-[#a69f9a]" />
              </div>
              <div><span className="block text-xs text-[#78716c] sm:hidden">Remaining balance</span><span className={`text-sm font-semibold ${amount > balance && canRecover ? 'text-red-700' : 'text-[#ea580c]'}`}>{canRecover ? money(balance - amount) : balance < 0 ? 'Advance · no recovery' : 'Settled · no recovery'}</span></div>
            </div>
          })}
          {!filtered.length && <p className="py-6 text-sm text-[#78716c]">No customers recorded yet.</p>}
        </div>
        <div className="mt-4 grid gap-2 rounded-xl border border-[#e7e5e4] bg-[#fafaf9] p-4 text-sm font-semibold text-[#1c1917] sm:grid-cols-3 sm:gap-4">
          <div><span className="block text-xs text-[#78716c]">Total Current Recoverable Balance</span>{money(totalBalance)}</div>
          <div><span className="block text-xs text-[#78716c]">Total Cash Recovery Entered</span>{money(totalRecovery)}</div>
          <div><span className="block text-xs text-[#78716c]">Total Remaining Balance</span>{money(totalBalance - totalRecovery)}</div>
        </div>
        <div className="mt-5 flex justify-end">
          <button type="submit" disabled={saving || invalid || !lines.length} className="h-11 rounded-xl bg-[#ea580c] px-5 text-sm font-bold text-white disabled:opacity-50">{saving ? 'Saving…' : 'Save All Recoveries'}</button>
        </div>
      </form>
    </section>
  </div>
}
