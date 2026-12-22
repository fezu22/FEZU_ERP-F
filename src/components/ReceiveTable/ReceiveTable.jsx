export default function ReceiveTable({ deliveries = [], onSelect, onEdit }) {
  return (
    <div className="w-full overflow-x-auto rounded-2xl border border-[#e7e5e4] bg-white shadow-panel">
      <table className="w-full text-left text-xs sm:text-sm min-w-[700px]">
        <thead className="bg-[#fafaf9] border-b border-[#e7e5e4] text-[#78716c] uppercase text-[11px] font-bold tracking-wider">
          <tr>
            <th className="px-4 sm:px-6 py-3.5">Batch Number</th>
            <th className="px-4 sm:px-6 py-3.5">Supplier</th>
            <th className="px-4 sm:px-6 py-3.5">Date</th>
            <th className="px-4 sm:px-6 py-3.5">Delivery</th>
            <th className="px-4 sm:px-6 py-3.5">Total</th>
            <th className="px-4 sm:px-6 py-3.5">Paid</th>
            <th className="px-4 sm:px-6 py-3.5 text-right">Actions</th>
          </tr>
        </thead>
        <tbody data-keyboard-list className="divide-y divide-[#f5f5f4]">
          {deliveries.length ? (
            deliveries.map((delivery) => (
              <tr key={delivery[0]} data-keyboard-row tabIndex={0} className="hover:bg-[#fafaf9] transition-colors">
                <td className="px-4 sm:px-6 py-4 font-bold text-[#1c1917]">{delivery[0]}</td>
                <td className="px-4 sm:px-6 py-4 font-medium">{delivery[1]}</td>
                <td className="px-4 sm:px-6 py-4 text-[#78716c]">{delivery[2]}</td>
                <td className="px-4 sm:px-6 py-4">{delivery[3]}</td>
                <td className="px-4 sm:px-6 py-4 font-semibold text-[#1c1917]">{delivery[4]}</td>
                <td className="px-4 sm:px-6 py-4 text-[#ea580c] font-medium">{delivery[5]}</td>
                <td className="px-4 sm:px-6 py-4 text-right whitespace-nowrap">
                  <button type="button" data-keyboard-primary className="px-3 py-1.5 rounded-lg border border-[#e7e5e4] text-[#1c1917] font-semibold" onClick={() => onSelect?.(delivery[6])}>Details</button>
                  <button type="button" className="ml-2 px-3 py-1.5 rounded-lg border border-[#e7e5e4] text-[#ea580c] font-semibold" onClick={() => onEdit?.(delivery[6])}>Edit</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="px-4 sm:px-6 py-8 text-center text-[#78716c]">
                No stock deliveries recorded.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
