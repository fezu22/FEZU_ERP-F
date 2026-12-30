import { periodFigures, standingBalances } from './reportSummary.js'

const money = (value) => `Rs. ${Math.round(Number(value || 0)).toLocaleString()}`

// Each card carries one figure for today and one for the month. The page shows them in two
// separate sections: today at the top, the month at the bottom.
export function reportCards(database, today, monthStart) {
  const day = periodFigures(database, today, today)
  const month = periodFigures(database, monthStart, today)
  const standing = standingBalances(database)
  const split = (figures) => `Cash ${money(figures.cash)} · Bank ${money(figures.bank)}`
  const cashSources = (cash) => `From sales ${money(cash.sales)} · Recovery ${money(cash.recovery)}${cash.refunded ? ` · Refunded ${money(cash.refunded)}` : ''}`
  return [
    {
      key: 'expected-cash', label: 'Expected cash', labelUr: '\u0645\u062a\u0648\u0642\u0639 \u0646\u0642\u062f\u06cc', tone: 'green',
      day: money(day.expectedCash.total), month: money(month.expectedCash.total),
      dayNote: cashSources(day.expectedCash),
      monthNote: cashSources(month.expectedCash),
      hint: 'Cash from bills and khata recovery, less cash refunds. Bank, cheques and shop expenses are not counted here.',
    },
    {
      key: 'suits', label: 'Suits sold', labelUr: '\u0633\u0648\u0679 \u0641\u0631\u0648\u062e\u062a', tone: 'green',
      day: `${day.totalSuits.toLocaleString()} suits`, month: `${month.totalSuits.toLocaleString()} suits`,
      dayNote: `${day.billCount} ${day.billCount === 1 ? 'bill' : 'bills'} · ${money(day.salesBeforeReturns)}${day.returnedSuits ? ` · ${day.returnedSuits.toLocaleString()} returned` : ''}`,
      monthNote: `${month.billCount} ${month.billCount === 1 ? 'bill' : 'bills'} · ${money(month.salesBeforeReturns)}${month.returnedSuits ? ` · ${month.returnedSuits.toLocaleString()} returned` : ''}`,
    },
    {
      key: 'sales', label: 'Sales', labelUr: '\u0641\u0631\u0648\u062e\u062a', tone: 'green',
      day: money(day.salesBeforeReturns), month: money(month.salesBeforeReturns),
      dayNote: `${day.billCount} ${day.billCount === 1 ? 'bill' : 'bills'}`,
      monthNote: `${month.billCount} ${month.billCount === 1 ? 'bill' : 'bills'}`,
      hint: 'Goods sold only. Returns are not taken off here, they are in the Customer returns card.',
    },
    {
      key: 'expenses', label: 'Shop expenses', labelUr: '\u062f\u06a9\u0627\u0646 \u06a9\u06d2 \u0627\u062e\u0631\u0627\u062c\u0627\u062a', tone: 'amber',
      day: money(day.expenses), month: money(month.expenses),
      dayNote: `Left after expenses ${money(day.netResult)}`,
      monthNote: `Left after expenses ${money(month.netResult)}`,
    },
    {
      key: 'received', label: 'Received from customers', labelUr: '\u06af\u0627\u06c1\u06a9\u0648\u06ba \u0633\u06d2 \u0648\u0635\u0648\u0644\u06cc', tone: 'green',
      day: money(day.customerIn.total), month: money(month.customerIn.total),
      dayNote: split(day.customerIn),
      monthNote: split(month.customerIn),
      hint: 'Cash and bank only, taken on the bill or later against the khata. Refunds are already taken off.',
    },
    {
      key: 'paid', label: 'Paid to suppliers', labelUr: '\u0633\u067e\u0644\u0627\u0626\u0631\u0632 \u06a9\u0648 \u0627\u062f\u0627\u0626\u06cc\u06af\u06cc', tone: 'amber',
      day: money(day.supplierOut.total), month: money(month.supplierOut.total),
      dayNote: split(day.supplierOut),
      monthNote: split(month.supplierOut),
    },
    {
      key: 'credit', label: 'Credit given', labelUr: '\u0627\u062f\u06be\u0627\u0631 \u062f\u06cc\u0627', tone: 'amber',
      day: money(day.creditGiven), month: money(month.creditGiven),
      dayNote: `On ${day.creditBills} ${day.creditBills === 1 ? 'bill' : 'bills'}`,
      monthNote: `On ${month.creditBills} ${month.creditBills === 1 ? 'bill' : 'bills'}`,
      hint: 'The unpaid part of the bills. Returns are not added here.',
    },
    {
      key: 'cheques-in', label: 'Cheques from customers', labelUr: '\u06af\u0627\u06c1\u06a9\u0648\u06ba \u06a9\u06d2 \u0686\u06cc\u06a9', tone: 'blue',
      day: money(day.chequesIn.total), month: money(month.chequesIn.total),
      dayNote: `${money(day.chequesIn.pending)} still to clear`,
      monthNote: `${money(month.chequesIn.pending)} still to clear`,
      hint: 'A cheque is not counted as money received until it clears.',
    },
    {
      key: 'cheques-out', label: 'Cheques given to suppliers', labelUr: '\u0633\u067e\u0644\u0627\u0626\u0631\u0632 \u06a9\u0648 \u0686\u06cc\u06a9', tone: 'blue',
      day: money(day.chequesOut.total), month: money(month.chequesOut.total),
      dayNote: `${money(day.chequesOut.pending)} still to clear`,
      monthNote: `${money(month.chequesOut.pending)} still to clear`,
    },
    {
      key: 'stock-in', label: 'Stock received', labelUr: '\u0627\u0633\u0679\u0627\u06a9 \u0648\u0635\u0648\u0644\u06cc', tone: 'blue',
      day: money(day.stockIn.total), month: money(month.stockIn.total),
      dayNote: `${money(day.stockIn.due)} added to the supplier khata`,
      monthNote: `${money(month.stockIn.due)} added to the supplier khata`,
      hint: 'What the goods were worth as they arrived. The part paid on the spot is already counted under money paid to suppliers.',
    },
    {
      key: 'returns', label: 'Customer returns', labelUr: '\u06af\u0627\u06c1\u06a9 \u0648\u0627\u067e\u0633\u06cc', tone: 'amber',
      day: money(day.returns.total), month: money(month.returns.total),
      dayNote: `${money(day.returns.cash)} refunded in cash · ${money(day.returns.khata)} off the khata`,
      monthNote: `${money(month.returns.cash)} refunded in cash · ${money(month.returns.khata)} off the khata`,
    },
    {
      key: 'discounts', label: 'Discount given', labelUr: '\u0631\u0639\u0627\u06cc\u062a', tone: 'amber',
      day: money(day.discounts), month: money(month.discounts),
      dayNote: `On ${day.billCount} ${day.billCount === 1 ? 'bill' : 'bills'}`,
      monthNote: `On ${month.billCount} ${month.billCount === 1 ? 'bill' : 'bills'}`,
    },
    // Profit is read last in both sections.
    {
      key: 'profit', label: 'Profit', labelUr: '\u0645\u0646\u0627\u0641\u0639', tone: 'green',
      day: money(day.grossProfit), month: money(month.grossProfit),
      dayNote: `Goods cost ${money(day.costOfGoods)}`,
      monthNote: `Goods cost ${money(month.costOfGoods)}`,
      hint: 'Sales less returns and what the goods cost. Shop expenses are not taken off here.',
    },
    // The last two are not a period at all. A balance is whatever it is right now, so these
    // carry one figure instead of today and the month.
    {
      key: 'receivable', label: 'Customers owe the shop', labelUr: '\u06af\u0627\u06c1\u06a9\u0648\u06ba \u067e\u0631 \u0628\u0627\u0642\u06cc', tone: 'amber', standing: true,
      value: money(standing.receivable),
      note: `${standing.receivableFrom} ${standing.receivableFrom === 1 ? 'customer' : 'customers'} with a balance`,
      hint: 'As things stand right now, not for a day or a month.',
    },
    {
      key: 'payable', label: 'The shop owes suppliers', labelUr: '\u0633\u067e\u0644\u0627\u0626\u0631\u0632 \u06a9\u0648 \u0627\u062f\u0627\u0626\u06cc\u06af\u06cc', tone: 'amber', standing: true,
      value: money(standing.payable),
      note: standing.supplierAdvance > 0
        ? `${standing.payableTo} ${standing.payableTo === 1 ? 'supplier' : 'suppliers'} · ${money(standing.supplierAdvance)} paid in advance`
        : `${standing.payableTo} ${standing.payableTo === 1 ? 'supplier' : 'suppliers'} with a balance`,
      hint: 'As things stand right now, not for a day or a month.',
    },
  ]
}
