export default function NonCashSummary() {
  return (
    <section className="p-5 sm:p-7 rounded-2xl bg-white border border-[#e7e5e4] shadow-panel space-y-4">
      <h2 className="text-[#1c1917] text-lg sm:text-xl font-bold pb-3 border-b border-[#f5f5f4]">
        Non-cash summary
      </h2>
      <div className="space-y-3">
        <div className="flex justify-between items-center text-xs sm:text-sm text-[#44403c]">
          <span>Bank movement</span>
          <strong className="font-bold">Rs. 0</strong>
        </div>
        <div className="flex justify-between items-center text-xs sm:text-sm text-[#44403c]">
          <span>Pending cheques</span>
          <strong className="font-bold">Rs. 0</strong>
        </div>
      </div>
      <p className="text-xs text-[#78716c] pt-2 border-t border-[#f5f5f4]">
        Pending cheques are not included in cash counted or khata settlement until cleared.
      </p>
    </section>
  )
}
