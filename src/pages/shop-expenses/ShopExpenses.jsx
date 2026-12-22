import { useState } from 'react'
import FormDialog from '../../components/FormDialog/FormDialog.jsx'
import { localDateString } from '../../data/businessLogic.js'

export default function ShopExpenses({ expenses = [], financeEntries = [], onCreate }) {
  const entries = [...expenses, ...financeEntries]
  const [isAddingExpense, setAddingExpense] = useState(false)
  const today = localDateString()
  const todayDate = new Date(`${today}T00:00:00`)
  const dayOfWeek = todayDate.getDay() || 7
  const weekStartDate = new Date(todayDate)
  weekStartDate.setDate(todayDate.getDate() - dayOfWeek + 1)
  const weekStart = localDateString(weekStartDate)
  const monthStart = `${today.slice(0, 7)}-01`

  const [filterMode, setFilterMode] = useState('all')
  const [customFrom, setCustomFrom] = useState(today)
  const [customTo, setCustomTo] = useState(today)

  const activeRange = (() => {
    if (filterMode === 'today') return { from: today, to: today }
    if (filterMode === 'week') return { from: weekStart, to: today }
    if (filterMode === 'month') return { from: monthStart, to: today }
    if (filterMode === 'custom') {
      const from = customFrom || customTo || today
      const to = customTo || customFrom || today
      return from <= to ? { from, to } : { from: to, to: from }
    }
    return null
  })()

  const inRange = (entry) => {
    if (!activeRange) return true
    const date = String(entry.date || '').slice(0, 10)
    return date >= activeRange.from && date <= activeRange.to
  }

  const visibleEntries = entries
    .filter(inRange)
    .slice()
    .sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')))

  const expenseEntries = entries.filter((entry) => ['expense', 'drawing', 'family-drawing'].includes(entry.type) || Boolean(entry.category))
  const expenseTotalFor = (from, to) => expenseEntries.reduce((sum, entry) => {
    const date = String(entry.date || '').slice(0, 10)
    return date >= from && date <= to ? sum + Number(entry.amount || 0) : sum
  }, 0)
  const periodStats = [
    ['Today’s expenses', expenseTotalFor(today, today)],
    ['This week', expenseTotalFor(weekStart, today)],
    ['This month', expenseTotalFor(monthStart, today)],
  ]
  const total = visibleEntries.reduce((sum, entry) => sum + Number(entry.amount || 0), 0)
  const withdrawals = visibleEntries.filter((entry) => entry.category === 'Personal withdrawal').reduce((sum, entry) => sum + Number(entry.amount || 0), 0)
  const cashExpenses = visibleEntries.filter((entry) => entry.method === 'cash').reduce((sum, entry) => sum + Number(entry.amount || 0), 0)
  const stats = [
    ['Expenses & finance', `Rs. ${Math.round(total).toLocaleString()}`],
    ['Personal withdrawals', `Rs. ${Math.round(withdrawals).toLocaleString()}`],
    ['Cash expenses', `Rs. ${Math.round(cashExpenses).toLocaleString()}`],
    ['Entries', visibleEntries.length.toString()],
  ]

  const filterButtons = [
    { key: 'all', label: 'All' },
    { key: 'today', label: 'Today' },
    { key: 'week', label: 'This week' },
    { key: 'month', label: 'This month' },
    { key: 'custom', label: 'Custom' },
  ]

  const addExpense = async (expense) => {
    const created = await onCreate?.({ ...expense, method: String(expense.method).toLowerCase() })
    if (!created) return null
    setAddingExpense(false)
    return created
  }

  return (
    <main className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-12 py-6 sm:py-8 lg:py-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
        <div>
          <p className="text-[#78716c] text-xs sm:text-[13px] font-bold tracking-[3px] uppercase mb-1">
            YOUR WHOLESALE WORKSPACE · <span dir="rtl">{'\u0622\u067e \u06a9\u06cc \u062f\u06a9\u0627\u0646'}</span>
          </p>
          <h1 className="text-[#1c1917] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
            Shop expenses <span className="text-lg sm:text-xl lg:text-2xl font-semibold text-[#78716c]" dir="rtl">{'\u062f\u06a9\u0627\u0646 \u06a9\u06d2 \u0627\u062e\u0631\u0627\u062c\u0627\u062a'}</span>
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[#78716c]">
            Daily expenses and personal withdrawals. · <span dir="rtl">{'\u0631\u0648\u0632\u0627\u0646\u06c1 \u0627\u062e\u0631\u0627\u062c\u0627\u062a \u0627\u0648\u0631 \u0646\u06a9\u0627\u0633\u06cc'}</span>
          </p>
        </div>
        <button
          className="h-11 sm:h-12 px-5 rounded-xl bg-[#ea580c] hover:bg-[#c2410c] text-white text-xs sm:text-sm font-semibold transition-all shadow-sm cursor-pointer whitespace-nowrap active:scale-98"
          type="button"
          onClick={() => setAddingExpense(true)}
        >
          + Add expense
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 my-6">
        {periodStats.map(([label, value]) => <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#e7e5e4] shadow-panel flex flex-col gap-1" key={label}>
          <span className="text-xs sm:text-sm font-medium text-[#78716c]">{label}</span>
          <strong className="text-lg sm:text-xl lg:text-2xl font-bold text-[#1c1917]">Rs. {Math.round(Number(value)).toLocaleString()}</strong>
        </div>)}
      </div>

      <div className="my-6 p-4 sm:p-5 rounded-2xl bg-white border border-[#e7e5e4] shadow-panel flex flex-col gap-3 sm:gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs sm:text-sm font-semibold text-[#78716c] mr-1">Filter:</span>
          {filterButtons.map((btn) => (
            <button
              key={btn.key}
              type="button"
              onClick={() => setFilterMode(btn.key)}
              className={`px-3 h-9 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                filterMode === btn.key
                  ? 'bg-[#ea580c] text-white border-[#ea580c]'
                  : 'bg-white text-[#1c1917] border-[#e7e5e4] hover:bg-[#fff7ed]'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
        {filterMode === 'custom' && (
          <div className="flex flex-col sm:flex-row sm:items-end gap-3">
            <label className="flex flex-col gap-1 text-xs font-semibold text-[#1c1917]">
              <span>From</span>
              <input
                type="date"
                value={customFrom}
                onChange={(e) => setCustomFrom(e.target.value)}
                className="h-10 px-3 rounded-xl border border-[#e7e5e4] bg-white text-sm text-[#1c1917] focus:outline-none focus:border-[#ea580c]"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs font-semibold text-[#1c1917]">
              <span>To</span>
              <input
                type="date"
                value={customTo}
                onChange={(e) => setCustomTo(e.target.value)}
                className="h-10 px-3 rounded-xl border border-[#e7e5e4] bg-white text-sm text-[#1c1917] focus:outline-none focus:border-[#ea580c]"
              />
            </label>
            <button
              type="button"
              onClick={() => { setCustomFrom(today); setCustomTo(today) }}
              className="h-10 px-3 rounded-xl border border-[#e7e5e4] text-xs font-semibold text-[#1c1917] hover:bg-[#fff7ed] cursor-pointer"
            >
              Today only
            </button>
          </div>
        )}
        {activeRange && (
          <p className="text-xs text-[#78716c]">
            Showing <strong className="text-[#1c1917]">{visibleEntries.length}</strong> entries from <strong className="text-[#1c1917]">{activeRange.from}</strong> to <strong className="text-[#1c1917]">{activeRange.to}</strong>.
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 my-6">
        {stats.map(([label, value]) => (
          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#e7e5e4] shadow-panel flex flex-col gap-1" key={label}>
            <span className="text-xs sm:text-sm font-medium text-[#78716c]">{label}</span>
            <strong className="text-lg sm:text-xl lg:text-2xl font-bold text-[#1c1917]">{value}</strong>
          </div>
        ))}
      </div>

      <div className="w-full overflow-x-auto rounded-2xl border border-[#e7e5e4] bg-white shadow-panel">
        <table className="w-full text-left text-xs sm:text-sm min-w-[650px]">
          <thead className="bg-[#fafaf9] border-b border-[#e7e5e4] text-[#78716c] uppercase text-[11px] font-bold tracking-wider">
            <tr>
              <th className="px-4 sm:px-6 py-3.5">Date</th>
              <th className="px-4 sm:px-6 py-3.5">Category</th>
              <th className="px-4 sm:px-6 py-3.5">Paid to</th>
              <th className="px-4 sm:px-6 py-3.5">Description</th>
              <th className="px-4 sm:px-6 py-3.5">Method</th>
              <th className="px-4 sm:px-6 py-3.5 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f5f5f4]">
            {visibleEntries.length ? (
              visibleEntries.map((entry) => (
                <tr key={entry.id} className="hover:bg-[#fafaf9]">
                  <td className="px-4 sm:px-6 py-4 text-[#78716c]">{entry.date}</td>
                  <td className="px-4 sm:px-6 py-4 font-semibold text-[#1c1917]">{entry.category || entry.type}</td>
                  <td className="px-4 sm:px-6 py-4 font-medium">{entry.paidTo || '—'}</td>
                  <td className="px-4 sm:px-6 py-4 text-[#78716c]">{entry.description || '—'}</td>
                  <td className="px-4 sm:px-6 py-4 capitalize">{entry.method}</td>
                  <td className="px-4 sm:px-6 py-4 text-right font-bold text-[#ea580c]">
                    Rs. {Math.round(Number(entry.amount || 0)).toLocaleString()}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="px-4 sm:px-6 py-8 text-center text-[#78716c]">
                  No entries for this date range.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {isAddingExpense && (
        <FormDialog
          title="Add expense"
          fields={[
            { name: 'date', label: 'Date', type: 'date', defaultValue: localDateString() },
            {
              name: 'type',
              label: 'Entry type',
              options: [
                { value: 'expense', label: 'Shop expense' },
                { value: 'drawing', label: 'Personal drawing' },
                { value: 'family-drawing', label: 'Family drawing' },
                { value: 'capital', label: 'Capital' },
                { value: 'transfer', label: 'Account transfer' },
              ],
            },
            {
              name: 'category',
              label: 'Category',
              freeform: true,
              placeholder: 'Type a new category or pick one',
              options: [
                { value: 'Shop expense', label: 'Shop expense' },
                { value: 'Personal withdrawal', label: 'Personal withdrawal' },
                { value: 'Utilities', label: 'Utilities' },
                { value: 'Rent', label: 'Rent' },
                { value: 'Salaries', label: 'Salaries' },
                { value: 'Transport', label: 'Transport' },
                { value: 'Repairs', label: 'Repairs' },
                { value: 'Tea / Food', label: 'Tea / Food' },
                { value: 'Misc', label: 'Misc' },
              ],
            },
            { name: 'paidTo', label: 'Paid to', required: false },
            {
              name: 'method',
              label: 'Payment method',
              options: [
                { value: 'cash', label: 'Cash' },
                { value: 'bank', label: 'Bank transfer' },
              ],
            },
            { name: 'amount', label: 'Amount', type: 'number', min: '1' },
            { name: 'description', label: 'Description', required: false },
            { name: 'fromAccount', label: 'From account (transfers)', required: false },
            { name: 'toAccount', label: 'To account (transfers)', required: false },
          ]}
          onClose={() => setAddingExpense(false)}
          onSave={addExpense}
        />
      )}
    </main>
  )
}
