import { BANK_OPTIONS } from '../../components/Payment/Payment.jsx'
import { dailyBankReceipts } from '../../data/dailyBankReceipts.js'
import { useEffect, useState } from 'react'
import { Wallet, Landmark, TrendingUp, TrendingDown, Banknote, ArrowRightLeft, ReceiptText, History } from 'lucide-react'
import { calculateBankBalanceSummary, calculateDailyProfit } from '../../data/businessLogic.js'
import DailyClosingForm from '../../components/DailyClosingForm/DailyClosingForm.jsx'
import SavedDailyRecords from '../../components/SavedDailyRecords/SavedDailyRecords.jsx'
import FinanceClosingDashboard from './FinanceClosingDashboard.jsx'
import { calculateDailyClosing, localDateString } from '../../data/businessLogic.js'
import { hasModulePermission } from '../../permissions.js'
import { canEditDailyOpening } from '../../data/dailyClosingAccess.js'

export default function DailyClosing({ database, onSave, onDelete, user, branchId = 'default', onAddBank, onUpdateBank, onSaveBankBalances, onRecordBankTransaction, onCreateCheque, onUpdateChequeStatus, onUpdateChequeDetails }) {
  const [date, setDate] = useState(localDateString())
  const [activeTab, setActiveTab] = useState('overview')
  const [editingOpening, setEditingOpening] = useState(false)
  const [opening, setOpening] = useState('')
  const [note, setNote] = useState('')
  const movement = calculateDailyClosing(database, date)
  const bankSummary = calculateBankBalanceSummary(database, date)
  const profit = calculateDailyProfit(database, date)
  const bankReceipts = dailyBankReceipts(database, date, BANK_OPTIONS.map(bank => bank.name))
  const formatMoney = (value) => `Rs. ${Math.round(Number(value || 0)).toLocaleString()}`
  const matchesBranch = (entry) => String(entry.branchId || 'default') === String(branchId || 'default')
  const openingRecord = database.dailyClosings.find((entry) => entry.date === date && entry.type === 'opening' && matchesBranch(entry))
  const closingRecord = database.dailyClosings.find((entry) => entry.date === date && entry.type === 'closing' && matchesBranch(entry))
  const canDaily = (action) => user?.role === 'admin' || hasModulePermission(user?.permissions, 'dailyClosing', action)
  const canEditOpening = canEditDailyOpening(user)
  const canViewCash = ['cashManagement', 'dailyOpeningCreate', 'dailyOpeningEdit', 'dailyClosingCreate', 'dailyClosingEdit', 'dailyHistory'].some((action) => canDaily(action))
  const canChangeOpening = openingRecord ? canEditOpening : canDaily('dailyOpeningCreate')
  useEffect(() => {
    setEditingOpening(false)
    setOpening('')
    setNote(openingRecord?.note || '')
  }, [date, openingRecord?.id, openingRecord?.updatedAt])
  const onDate = (entry) => String(entry.date || '').slice(0, 10) === date
  const bankLedgerIn = database.payments.filter((entry) => onDate(entry) && entry.type === 'customer-payment' && ['bank', 'cheque-cleared'].includes(entry.method)).reduce((sum, entry) => sum + Number(entry.amount || 0), 0)
  const bankIn = Number(movement.bankSales || 0) + database.payments.filter((entry) => onDate(entry) && entry.type === 'customer-payment' && ['bank', 'cheque-cleared'].includes(entry.method) && !(database.sales || []).some((sale) => sale.id === entry.referenceId)).reduce((sum, entry) => sum + Number(entry.amount || 0), 0)
  const bankOut = database.payments.filter((entry) => onDate(entry) && entry.type === 'supplier-payment' && ['bank', 'cheque-cleared'].includes(entry.method)).reduce((sum, entry) => sum + Number(entry.amount || 0), 0)
  const bankTransfers = database.financeEntries.filter((entry) => onDate(entry) && entry.type === 'transfer').reduce((sum, entry) => sum + Number(entry.amount || 0), 0)
  const bankCapital = database.financeEntries.filter((entry) => onDate(entry) && entry.type === 'capital').reduce((sum, entry) => sum + Number(entry.amount || 0), 0)
  const bankNet = bankIn + bankCapital - bankOut - bankTransfers - Number(movement.bankExpenses || 0)
  const closingRecords = database.dailyClosings.filter(matchesBranch).map((entry) => ({
    id: entry.id,
    date: entry.date,
    type: entry.type,
    expected: Number(entry.amount || 0),
    actual: Number(entry.counted ?? entry.amount ?? 0),
    difference: Number(entry.counted ?? entry.amount ?? 0) - Number(entry.amount || 0),
    note: entry.note || '',
    finalized: Boolean(entry.finalized),
  }))
  const openingRecords = closingRecords.filter((entry) => entry.type === 'opening')
  const savedClosingRecords = closingRecords.filter((entry) => entry.type === 'closing')
  const saveOpening = async () => {
    if (!canChangeOpening || opening === '' || !(Number(opening) >= 0)) return
    if (await onSave({ type: 'opening', date, branchId, amount: Number(opening), note })) setEditingOpening(false)
  }
  const movements = [
    ['Opening cash', movement.opening],
    ['Cash sales', movement.cashSales],
    ['Customer cash received', movement.customerPayments],
    ['Other cash received', movement.cashOtherReceipts],
    ['Supplier cash paid', 0 - movement.supplierPayments],
    ['Cash refunds', 0 - movement.cashRefunds],
    ['Cash expenses', 0 - movement.cashExpenses],
    ['Cash from bank', movement.cashWithdrawals],
    ['Cash put in bank', 0 - movement.cashDeposits],
  ]
  const saleBreakdown = [
    ['Cash sales', movement.cashSales],
    ['Bank sales', movement.bankSales],
    ['Cheque sales', movement.chequeSales],
    ['Credit / khata sales', movement.creditSales],
  ]
  const expenseBreakdown = [
    ['Total expenses', movement.expenseTotal],
    ['Cash expenses', movement.cashExpenses],
    ['Bank expenses', movement.bankExpenses],
    ['Cheque expenses', movement.chequeExpenses],
  ]

  const navTabs = [
    ['overview', 'Overview', Wallet],
    ['closing', 'Cash count', Banknote],
    ...(canDaily('bankBalances') || canDaily('cashManagement') ? [['summary', 'Banks & Wallets', Landmark]] : []),
    ...(canDaily('chequeRecords') ? [['cheques', 'Cheques', ReceiptText]] : []),
    ...(canDaily('withdrawals') ? [['withdrawals', 'Withdrawals & Transfers', ArrowRightLeft]] : []),
    ...(canDaily('dailyHistory') ? [['history', 'Financial History', History]] : []),
  ]
  const financeTabs = ['summary', 'cheques', 'withdrawals', 'history']
  return (
    <main className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8 min-h-screen bg-[#f9f8f7] text-[#3c2819]">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 sm:mb-8">
        <div>
          <p className="text-[#78716c] text-xs sm:text-[13px] font-bold tracking-[3px] uppercase mb-1">
            KATASYS / FINANCIAL MANAGEMENT · <span dir="rtl">{'\u0645\u0627\u0644\u06cc \u0627\u0646\u062a\u0638\u0627\u0645'}</span>
          </p>
          <h1 className="text-[#1c1917] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
            Daily cash <span className="text-lg sm:text-xl lg:text-2xl font-semibold text-[#78716c]" dir="rtl">روزانہ نقدی</span>
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[#78716c]">
            See today’s cash, banks and cheques. Counting the drawer is optional. · <span dir="rtl">آج کی نقدی، بینک اور چیک دیکھیں۔ نقدی گننا ضروری نہیں۔</span>
          </p>
        </div>

        <label className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1c1917]">
          Business date
          <input
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            className="h-11 px-3.5 rounded-xl border border-[#e7e5e4] bg-white text-sm text-[#1c1917] focus:outline-none focus:border-[#ea580c]"
          />
        </label>
      </div>

      <nav className="flex items-center gap-1.5 overflow-x-auto border-b border-[#e9e4e0] mb-7 pb-px" aria-label="Financial management pages">
        {navTabs.map(([value, label, Icon]) => {
          return <button key={value} type="button" onClick={() => setActiveTab(value)} aria-current={activeTab === value ? 'page' : undefined}
            className={`inline-flex shrink-0 items-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold border-b-[3px] transition-colors ${activeTab === value ? 'border-orange-700 text-orange-800 bg-white rounded-t-lg' : 'border-transparent text-[#78716c] hover:text-orange-800'}`}>
            <Icon size={16} />{label}</button>
        })}
      </nav>
      {activeTab === 'overview' && <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-xl font-bold">Financial Overview</h2><p className="text-sm text-[#857c75] mt-1">Live figures from saved financial records · {date}</p></div><span className={`rounded-full px-3 py-1.5 text-xs font-bold ${closingRecord ? 'bg-orange-100 text-orange-800' : 'bg-[#f5f5f4] text-[#57534e]'}`}>{closingRecord ? 'Cash counted' : 'Cash not counted'}</span></div>
        <section className="grid grid-cols-2 xl:grid-cols-5 gap-3 sm:gap-4" aria-label="Daily finance overview">
          {[
            ['Opening Cash', formatMoney(movement.opening), openingRecord ? 'Entered by hand' : 'Carried over from the day before', 'bg-[#f7efe9]', Wallet],
            ['Current Cash Balance', formatMoney(movement.expectedCash), 'Calculated from ledger', 'bg-[#eaf3ff]', Banknote],
            ['Total Bank Balance', canDaily('bankBalances') ? formatMoney(bankSummary.currentTotal) : 'Restricted', 'Saved bank accounts', 'bg-[#f1efff]', Landmark],
            ['Total Profit', formatMoney(profit.netProfit), `Gross ${formatMoney(profit.grossProfit)}`, 'bg-[#f8eee7]', TrendingUp],
            ['Total Expenses', formatMoney(movement.expenseTotal), 'Today’s expenses', 'bg-[#fff0ed]', TrendingDown],
          ].map(([label, value, detail, tone, Icon]) => <article key={label} className={`rounded-2xl border border-[#eae6e3] p-4 sm:p-5 ${tone}`}>
            <div className="flex items-center justify-between gap-2"><p className="text-xs text-[#746860] font-semibold">{label}</p><Icon size={18} className="text-[#6a5647] shrink-0" /></div>
            <strong className="block text-lg sm:text-2xl text-[#3f2818] mt-4 break-words">{value}</strong><span className="block text-xs text-[#81766e] mt-1">{detail}</span>
          </article>)}
        </section>
        {canDaily('bankBalances') && <section className="rounded-2xl border border-[#eae6e3] bg-white p-5 sm:p-6 shadow-sm" aria-label="Saved bank balances">
          <div className="mb-5"><h2 className="text-lg font-bold">Banks &amp; Wallets</h2><p className="text-xs text-[#857c75] mt-1">Money received on {date}</p></div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {bankReceipts.accounts.map((row) => <article key={row.name} className="rounded-xl border border-[#eae6e4] bg-[#fdfcfb] p-4">
              <div className="flex items-center gap-2"><Landmark size={18} className="text-orange-800" /><p className="text-sm font-semibold text-[#473a31]">{row.name}</p></div>
              <strong className="block mt-4 text-lg text-orange-800">{formatMoney(row.amount)}</strong><p className="text-[11px] text-[#938b85] mt-1">Received today</p>
            </article>)}
          </div>
          {bankReceipts.unassigned > 0 && <p className="mt-3 text-xs text-[#78716c]">Bank not specified: {formatMoney(bankReceipts.unassigned)}</p>}
          <div className="mt-5 pt-4 border-t border-[#ece8e5] flex justify-between items-center"><span className="text-sm font-semibold text-[#72655c]">Total received in banks today</span><strong className="text-xl text-orange-800">{formatMoney(bankReceipts.total)}</strong></div>
        </section>}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <section className="rounded-2xl bg-white border border-[#eae6e3] p-5 sm:p-6 shadow-sm"><h3 className="text-lg font-bold mb-4">Cash Position</h3><div className="space-y-3">{[['Opening Cash', movement.opening], ['Cash Sales', movement.cashSales], ['Customer Recoveries', movement.customerPayments], ['Cash Refunds', -movement.cashRefunds], ['Cash Expenses', -movement.cashExpenses], ['Supplier Payments', -movement.supplierPayments]].map(([label, amount]) => <div key={label} className="flex justify-between gap-3 text-sm"><span className="text-[#78716c]">{label}</span><strong className={amount < 0 ? 'text-rose-700' : 'text-[#4c3524]'}>{formatMoney(amount)}</strong></div>)}</div><div className="border-t mt-4 pt-4 flex justify-between gap-3"><strong>Expected Cash</strong><strong className="text-orange-800">{formatMoney(movement.expectedCash)}</strong></div></section>
          <section className="rounded-2xl bg-white border border-[#eae6e3] p-5 sm:p-6 shadow-sm"><h3 className="text-lg font-bold mb-4">Today’s Financial Summary</h3><div className="space-y-3">{[['Cash Sales', movement.cashSales], ['Bank Sales', movement.bankSales], ['Cheque Sales', movement.chequeSales], ['Credit Sales', movement.creditSales], ['Gross Profit', profit.grossProfit], ['Total Expenses', movement.expenseTotal]].map(([label, amount]) => <div key={label} className="flex justify-between gap-3 text-sm"><span className="text-[#78716c]">{label}</span><strong>{formatMoney(amount)}</strong></div>)}</div><div className="border-t mt-4 pt-4 flex justify-between gap-3"><strong>Net Profit</strong><strong className="text-orange-800">{formatMoney(profit.netProfit)}</strong></div></section>
        </div>
      </div>}
      {activeTab === 'closing' ? (
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {canViewCash && <section className="p-5 sm:p-7 rounded-2xl bg-white border border-[#e7e5e4] shadow-panel space-y-4">
              <h2 className="text-[#1c1917] text-lg sm:text-xl font-bold pb-3 border-b border-[#f5f5f4]">
                Cash today
              </h2>
              <div className="space-y-3">
                {movements.map(([label, amount]) => (
                  <div key={label} className="flex justify-between items-center text-xs sm:text-sm text-[#44403c]">
                    <span>{label}</span>
                    <strong className={amount < 0 ? 'text-red-700' : 'text-[#ea580c]'}>
                      Rs. {Math.round(amount).toLocaleString()}
                    </strong>
                  </div>
                ))}
              </div>
              <div className="pt-4 border-t border-[#e7e5e4] flex justify-between items-center text-sm sm:text-base">
                <strong className="text-[#1c1917]">Expected drawer cash</strong>
                <strong className="text-lg sm:text-xl text-[#ea580c] font-bold">
                  Rs. {Math.round(movement.expectedCash).toLocaleString()}
                </strong>
              </div>
              {canChangeOpening && !editingOpening && <button type="button" onClick={() => setEditingOpening(true)} className="cursor-pointer text-sm font-semibold text-orange-800 underline">Change opening cash</button>}
              {editingOpening && <div className="space-y-3 rounded-xl border border-[#e7e5e4] p-4">
                <p className="text-sm text-[#57534e]">Opening cash is carried over by itself. Change it only if the drawer started with a different amount.</p>
                <label className="block text-sm font-semibold text-[#1c1917]">Opening cash in drawer
                  <input type="number" min="0" placeholder={String(Math.round(movement.opening))} value={opening} onChange={(event) => setOpening(event.target.value)} className="mt-1.5 h-11 w-full rounded-xl border border-[#e7e5e4] bg-white px-3.5 text-sm focus:border-[#ea580c] focus:outline-none" />
                </label>
                <label className="block text-sm font-semibold text-[#1c1917]">Note (optional)
                  <input value={note} onChange={(event) => setNote(event.target.value)} className="mt-1.5 h-11 w-full rounded-xl border border-[#e7e5e4] bg-white px-3.5 text-sm focus:border-[#ea580c] focus:outline-none" />
                </label>
                <div className="flex gap-3">
                  <button type="button" disabled={opening === ''} onClick={saveOpening} className="h-11 flex-1 cursor-pointer rounded-xl bg-[#ea580c] text-sm font-bold text-white disabled:opacity-50">Save opening cash</button>
                  <button type="button" onClick={() => setEditingOpening(false)} className="h-11 cursor-pointer rounded-xl border border-[#e7e5e4] px-4 text-sm font-semibold">Cancel</button>
                </div>
              </div>}
            </section>}

            {canViewCash && <DailyClosingForm
              expectedCash={movement.expectedCash}
              canSave={closingRecord ? canDaily('dailyClosingEdit') : canDaily('dailyClosingCreate')}
              canEdit={closingRecord ? canDaily('dailyClosingEdit') : canDaily('dailyClosingCreate')}
              existingRecord={closingRecord}
              onSave={({ expected, actual, note: closingNote, correctionReason }) =>
                onSave({ type: 'closing', date, branchId, amount: expected, counted: actual, note: closingNote, correctionReason })
              }
            />}
          </div>

          {canViewCash && <section className="mb-6 p-5 sm:p-7 rounded-2xl bg-white border border-[#e7e5e4] shadow-panel">
            <h2 className="text-[#1c1917] text-lg sm:text-xl font-bold pb-3 border-b border-[#f5f5f4]">Today’s sales by payment type</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-4 text-xs sm:text-sm">
              {saleBreakdown.map(([label, amount]) => <div key={label} className="p-3 rounded-lg bg-[#fafbf8] border border-[#f5f5f4]"><span className="block text-[#78716c]">{label}</span><strong className="text-[#ea580c]">Rs. {Math.round(Number(amount || 0)).toLocaleString()}</strong></div>)}
            </div>
          </section>}

          {canViewCash && <section className="mb-6 p-5 sm:p-7 rounded-2xl bg-white border border-[#e7e5e4] shadow-panel">
            <h2 className="text-[#1c1917] text-lg sm:text-xl font-bold pb-3 border-b border-[#f5f5f4]">Today’s expenses</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-4 text-xs sm:text-sm">
              {expenseBreakdown.map(([label, amount]) => <div key={label} className="p-3 rounded-lg bg-[#fffaf8] border border-[#f0e3df]"><span className="block text-[#78716c]">{label}</span><strong className="text-red-700">Rs. {Math.round(Number(amount || 0)).toLocaleString()}</strong></div>)}
            </div>
          </section>}

          {canDaily('bankBalances') && <section className="mt-6 p-5 sm:p-7 rounded-2xl bg-white border border-[#e7e5e4] shadow-panel">
            <h2 className="text-[#1c1917] text-lg sm:text-xl font-bold pb-3 border-b border-[#f5f5f4]">Bank movement · {date}</h2>
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mt-4 text-xs sm:text-sm">
              {[['Money in', bankIn], ['Capital', bankCapital], ['Supplier payments', -bankOut], ['Transfers', -bankTransfers], ['Net bank movement', bankNet]].map(([label, amount]) => <div key={label} className="p-3 rounded-lg bg-[#fafbf8] border border-[#f5f5f4]"><span className="block text-[#78716c]">{label}</span><strong className="text-[#1c1917]">Rs. {Math.round(Number(amount)).toLocaleString()}</strong></div>)}
            </div>
          </section>}



        </div>
      ) : financeTabs.includes(activeTab) ? (
        <FinanceClosingDashboard
          database={database} date={date} movement={movement} user={user} permissions={user?.permissions || {}}
          externalTab={activeTab} onAddBank={onAddBank} onUpdateBank={onUpdateBank}
          onSaveBankBalances={onSaveBankBalances} onRecordBankTransaction={onRecordBankTransaction}
          onUpdateChequeStatus={onUpdateChequeStatus} onUpdateChequeDetails={onUpdateChequeDetails}
          onCreateCheque={onCreateCheque}
        />
      ) : null}
    </main>
  )
}
