import { useEffect, useRef, useState } from 'react'
import { cashDate, chequeLeft, chequeSections, daysUntil, isWaiting } from '../../data/chequeList.js'
import { formatDmyDate } from '../../data/dateDmy.js'

export const money = (amount) => `Rs. ${Math.round(Number(amount || 0)).toLocaleString()}`
const monthName = (key) => new Date(`${key}-01T00:00:00`).toLocaleDateString('en', { month: 'long', year: 'numeric' })
const sectionTitles = { late: 'Late', week: 'Next 7 days', undated: 'No cash date', finished: 'Finished' }

const statusTone = (status) => ['Cleared', 'Paid by other method'].includes(status) ? 'bg-emerald-50 text-emerald-800'
  : ['Returned', 'Bounced'].includes(status) ? 'bg-red-50 text-red-700'
    : status === 'Cancelled' ? 'bg-[#f5f5f4] text-[#57534e]' : 'bg-amber-50 text-amber-800'

function dueText(days) {
  if (days === 0) return 'Today'
  if (days === 1) return 'Tomorrow'
  return days < 0 ? `${-days} ${days === -1 ? 'day' : 'days'} late` : `${days} days left`
}

export function StatTile({ label, amount, count, tone = 'plain', onClick }) {
  const Tag = onClick ? 'button' : 'div'
  return (
    <Tag {...(onClick ? { type: 'button', onClick } : {})} className={`rounded-2xl border p-4 text-left ${tone === 'late' && count ? 'border-red-200 bg-red-50' : 'border-[#e7e5e4] bg-white'} ${onClick ? 'transition hover:border-[#ea580c]' : ''}`}>
      <span className="block text-xs font-semibold text-[#57534e]">{label}</span>
      <strong className={`mt-1.5 block text-lg sm:text-2xl font-bold tabular-nums ${tone === 'late' && count ? 'text-red-700' : 'text-[#1c1917]'}`}>{money(amount)}</strong>
      <span className="mt-0.5 block text-xs text-[#78716c]">{`${count} ${count === 1 ? 'cheque' : 'cheques'}`}</span>
    </Tag>
  )
}

function MoreMenu({ cheque, items }) {
  const [open, setOpen] = useState(false)
  const box = useRef(null)
  useEffect(() => {
    if (!open) return undefined
    const close = (event) => { if (event.type === 'keydown' ? event.key === 'Escape' : !box.current?.contains(event.target)) setOpen(false) }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', close)
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', close) }
  }, [open])
  return (
    <div ref={box} className="relative">
      <button type="button" aria-haspopup="menu" aria-expanded={open} aria-label={`More actions for cheque ${cheque.number || ''}`} onClick={() => setOpen((value) => !value)} className="h-10 whitespace-nowrap rounded-lg border border-[#e7e5e4] bg-white px-3 text-xs font-semibold text-[#1c1917] hover:bg-[#fafaf9]">More</button>
      {open && <div role="menu" className="absolute right-0 top-11 z-30 w-72 rounded-xl border border-[#e7e5e4] bg-white p-1.5 shadow-xl">
        {items.map(([label, run, danger]) => <button key={label} type="button" role="menuitem" onClick={() => { setOpen(false); run() }} className={`block w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium ${danger ? 'text-red-700 hover:bg-red-50' : 'text-[#1c1917] hover:bg-[#fafaf9]'}`}>{label}</button>)}
      </div>}
    </div>
  )
}

function ChequeRow({ cheque, today, party, showSide, actions }) {
  const date = cashDate(cheque)
  const waiting = isWaiting(cheque)
  const days = daysUntil(date, today)
  const paid = Number(cheque.paidOutsideChequeAmount || 0)
  const late = waiting && days !== null && days < 0
  const day = date ? new Date(`${date}T00:00:00`) : null
  const items = [
    ['Change date or note', () => actions.edit(cheque)],
    ...(waiting && chequeLeft(cheque) > 0.005 ? [['Paid by cash or bank', () => actions.pay(cheque)], ['Replace with a new cheque', () => actions.replace(cheque)]] : []),
    ...(waiting || cheque.status === 'Cleared' ? [['Mark returned', () => actions.status(cheque, 'Returned'), true], ['Mark bounced', () => actions.status(cheque, 'Bounced'), true]] : []),
    ...(waiting ? [['Cancel cheque', () => actions.status(cheque, 'Cancelled'), true]] : []),
    ...(cheque.status === 'Pending' ? [['Delete cheque', () => actions.remove(cheque), true]] : []),
  ]
  return (
    <li data-keyboard-row data-cheque={cheque.id} tabIndex={0} className="flex flex-wrap items-center gap-x-3 gap-y-3 px-3 py-3 sm:px-5">
      <div data-no-translate title={formatDmyDate(date)} className={`grid h-14 w-14 shrink-0 place-content-center rounded-xl text-center leading-none ${late ? 'bg-red-50 text-red-700' : waiting ? 'bg-[#fff7ed] text-[#9a3412]' : 'bg-[#f5f5f4] text-[#78716c]'}`}>
        {day ? <><strong className="text-xl font-bold tabular-nums">{day.getDate()}</strong><span className="mt-1 text-[11px] font-semibold">{day.toLocaleDateString('en', { month: 'short' })}</span></> : <span>—</span>}
      </div>
      <div className="min-w-0 flex-1 basis-16">
        <strong data-no-translate className="block truncate text-[15px] text-[#1c1917]">{party}</strong>
        <span data-no-translate className="block truncate text-xs text-[#78716c]">{[cheque.number && `# ${cheque.number}`, cheque.bank && String(cheque.bank).toUpperCase()].filter(Boolean).join(' · ') || '—'}</span>
        {showSide && <span className="block whitespace-nowrap text-xs text-[#78716c]">{cheque.direction === 'given' ? 'We pay' : 'We receive'}</span>}
        {paid > 0 && waiting && <span className="block text-xs text-[#78716c]">{`${money(paid)} already paid`}</span>}
      </div>
      <div className="flex flex-col items-end gap-1.5 sm:flex-row sm:items-center sm:gap-4">
        <strong className="text-right text-base font-bold tabular-nums text-[#1c1917] sm:w-28">{money(waiting ? chequeLeft(cheque) : cheque.amount)}</strong>
        <span className={`whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-semibold sm:w-40 sm:py-1.5 sm:text-center ${waiting && days !== null ? late ? 'bg-red-50 text-red-700' : 'bg-amber-50 text-amber-800' : statusTone(cheque.status)}`}>{waiting && days !== null ? dueText(days) : cheque.status || 'Pending'}</span>
      </div>
      <div className="flex w-full items-center justify-end gap-2 sm:w-[260px]">
        {waiting && <button type="button" onClick={() => actions.status(cheque, 'Cleared')} className="h-10 flex-1 whitespace-nowrap rounded-lg bg-[#ea580c] px-3 text-xs font-semibold text-white hover:bg-[#c2410c]">Mark cleared</button>}
        <MoreMenu cheque={cheque} items={items} />
      </div>
    </li>
  )
}

export function ChequeSections({ cheques, today, partyOf, actions, showSide = false, titles = true }) {
  return (
    <div data-keyboard-list className="space-y-6">
      {chequeSections(cheques, today).map(({ key, rows }) => <section key={key}>
        {titles && <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2 px-1">
          {sectionTitles[key] ? <h3 className={`text-sm font-bold ${key === 'late' ? 'text-red-700' : 'text-[#1c1917]'}`}>{sectionTitles[key]}</h3> : <h3 data-no-translate className="text-sm font-bold text-[#1c1917]">{monthName(key)}</h3>}
          {key !== 'finished' && <span data-no-translate className="text-sm font-semibold tabular-nums text-[#57534e]">{money(rows.reduce((sum, row) => sum + chequeLeft(row), 0))}</span>}
        </div>}
        <ul className="divide-y divide-[#f5f5f4] rounded-2xl border border-[#e7e5e4] bg-white">
          {rows.map((cheque) => <ChequeRow key={cheque.id} cheque={cheque} today={today} party={partyOf(cheque)} showSide={showSide} actions={actions} />)}
        </ul>
      </section>)}
    </div>
  )
}
