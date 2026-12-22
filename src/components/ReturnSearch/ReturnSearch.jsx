export default function ReturnSearch({ customers = [] }) {
  return (
    <section className="p-4 sm:p-6 rounded-2xl bg-white border border-[#e7e5e4] shadow-panel mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="flex flex-col gap-1.5 text-xs sm:text-sm font-semibold text-[#1c1917]">
          Retailer / customer
          <select
            defaultValue=""
            className="w-full h-11 px-3.5 rounded-xl border border-[#e7e5e4] bg-white text-sm text-[#1c1917] focus:outline-none focus:border-[#ea580c]"
          >
            <option value="" disabled>Choose retailer</option>
            {customers.map((customer) => (
              <option key={customer.id} value={customer.id}>
                {customer.name}{customer.address ? ` · ${customer.address}` : ''}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1.5 text-xs sm:text-sm font-semibold text-[#1c1917]">
          Item name / article
          <input
            placeholder="Type the returned item name"
            className="w-full h-11 px-3.5 rounded-xl border border-[#e7e5e4] bg-white text-sm text-[#1c1917] placeholder:text-[#7b857e] focus:outline-none focus:border-[#ea580c]"
          />
        </label>
      </div>
      <p className="mt-2 text-xs text-[#78716c]">Choose the retailer to see only their purchases.</p>
    </section>
  )
}
