export default function StockStats({ stats = [] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 my-6">
      {stats.map(([label, value, helper, warning, labelUr]) => (
        <div
          className="p-4 sm:p-5 rounded-2xl bg-white border border-[#e7e5e4] shadow-panel flex flex-col gap-1 min-w-0"
          key={label}
        >
          <span className="text-xs sm:text-sm font-medium text-[#78716c]">{label} {labelUr && <span dir="rtl" className="text-[11px] opacity-80">{labelUr}</span>}</span>
          <strong className="text-lg sm:text-xl lg:text-2xl font-bold text-[#1c1917]">{value}</strong>
          {helper && <span className="text-xs leading-snug text-[#78716c]">{helper}</span>}
          {warning && <div className="text-xs leading-snug font-semibold text-amber-700">{warning}</div>}
        </div>
      ))}
    </div>
  )
}
