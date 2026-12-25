import SuggestInput from '../SuggestInput.jsx'
import { addressesMatching, customerAddress, customersMatching } from '../../data/customerSuggestions.js'

const fieldClass = 'w-full h-11 sm:h-12 px-3.5 sm:px-4 rounded-xl border border-[#e7e5e4] bg-white text-[#1c1917] text-sm sm:text-base placeholder:text-[#7b857e] focus:outline-none focus:border-[#ea580c] focus:ring-3 focus:ring-[#ea580c]/15 transition-all'

export default function CustomerInvoice({
  customers = [],
  bills = [],
  selectedCustomerId = 'walk-in',
  customerName = '',
  onCustomerNameChange,
  onCustomerChange,
  onNewCustomer,
  paidInvoiceNumber,
  onPaidInvoiceNumberChange,
  phone,
  onPhoneChange,
  address,
  onAddressChange,
}) {
  const customer = customers.find((entry) => entry.id === selectedCustomerId)
  const shownName = customer?.name || customerName
  const asSuggestion = (entry) => ({ key: entry.id, title: entry.name, detail: [entry.phone, customerAddress(entry)].filter(Boolean).join(' · '), onPick: () => { onCustomerNameChange(entry.name); onCustomerChange(entry.id) } })
  const isWalkIn = !customer
  const addressSuggestions = [
    ...(isWalkIn ? customersMatching(customers, address).map(asSuggestion) : []),
    ...addressesMatching(customers, bills, address).map((value) => ({ key: `address-${value}`, title: value, onPick: () => onAddressChange(value) })),
  ]
  const khata =
    selectedCustomerId === 'walk-in'
      ? 0
      : Number(customer?.balance ?? customer?.openingBalance ?? 0)

  return (
    <section data-keyboard-scope className="p-4 sm:p-6 lg:p-7">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5">
        <h2 className="text-[#1c1917] text-lg sm:text-xl lg:text-2xl font-semibold leading-tight">
          Customer &amp; invoice
        </h2>
        <button
          className="px-3.5 py-2 rounded-xl border border-[#e7e5e4] bg-white text-[#1c1917] hover:bg-[#fff7ed] hover:border-[#d6d3d1] text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap shadow-xs active:scale-95"
          type="button"
          onClick={onNewCustomer}
        >
          + New customer
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        <div className="flex flex-col">
          <label htmlFor="customer-select" className="text-[#1c1917] text-sm sm:text-base font-semibold mb-2">Customer / retailer</label>
          <SuggestInput id="customer-select" placeholder="Type a customer name or phone" className={fieldClass} value={shownName} onChange={onCustomerNameChange}
            suggestions={customersMatching(customers, shownName).map(asSuggestion)}
            footer={shownName.trim() ? { title: 'Clear and use walk-in customer', onPick: () => { onCustomerNameChange(''); onCustomerChange('walk-in') } } : null} />
          <span className="mt-1 text-xs text-[#78716c]">Pick a saved customer, or type a new name and it is saved with the bill.</span>
          <div className="mt-2 text-xs sm:text-sm text-[#78716c] font-medium">
            Existing khata: <span className="font-semibold text-[#1c1917]">Rs. {Math.round(khata).toLocaleString()}</span>
          </div>
        </div>

        <div className="flex flex-col">
          <label htmlFor="pad-invoice" className="text-[#1c1917] text-sm sm:text-base font-semibold mb-2">
            Invoice number
            <span className="block mt-0.5 text-xs font-medium text-[#78716c]">Pad invoice number (optional)</span>
          </label>
          <input
            id="pad-invoice"
            type="text"
            placeholder="e.g. 1042"
            className="w-full h-11 sm:h-12 px-3.5 sm:px-4 rounded-xl border border-[#e7e5e4] bg-white text-[#1c1917] text-sm sm:text-base placeholder:text-[#7b857e] focus:outline-none focus:border-[#ea580c] focus:ring-3 focus:ring-[#ea580c]/15 transition-all"
            value={paidInvoiceNumber}
            onChange={(event) => onPaidInvoiceNumberChange(event.target.value)}
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="customer-phone" className="text-[#1c1917] text-sm sm:text-base font-semibold mb-2">
            Mobile number
          </label>
          <SuggestInput id="customer-phone" type="tel" placeholder="0300 1234567" className={fieldClass} value={phone} onChange={onPhoneChange}
            suggestions={isWalkIn ? customersMatching(customers, phone, 'phone').map(asSuggestion) : []} />
        </div>

        <div className="flex flex-col">
          <label htmlFor="address" className="text-[#1c1917] text-sm sm:text-base font-semibold mb-2">
            Address
          </label>
          <SuggestInput id="address" type="text" placeholder="Market / shop location" className={fieldClass} value={address} onChange={onAddressChange} suggestions={addressSuggestions} />
        </div>
      </div>
    </section>
  )
}
