import { useEffect, useState } from 'react'

export default function DailyClosingForm({ expectedCash, onSave, canSave = true, canEdit = true, existingRecord = null }) {
  const [cashCounted, setCashCounted] = useState('')
  const [cashRemoved, setCashRemoved] = useState('0')
  const [note, setNote] = useState('')
  const [correctionReason, setCorrectionReason] = useState('')
  useEffect(() => {
    setCashCounted(existingRecord?.counted == null ? '' : String(existingRecord.counted))
    setNote(existingRecord?.note || '')
    setCorrectionReason('')
  }, [existingRecord?.id, existingRecord?.updatedAt])
  const expectedAfterDeposit = Math.max(0, expectedCash - Number(cashRemoved || 0))
  const difference = cashCounted === '' ? null : Number(cashCounted) - expectedAfterDeposit
  const correctionRequired = Boolean(existingRecord?.finalized && (
    Number(expectedAfterDeposit) !== Number(existingRecord.amount || 0) ||
    Number(cashCounted) !== Number(existingRecord.counted ?? existingRecord.amount ?? 0) ||
    note !== String(existingRecord.note || '')
  ))

  return (
    <section data-keyboard-scope className="p-5 sm:p-7 rounded-2xl bg-white border border-[#e7e5e4] shadow-panel space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-[#f5f5f4]">
        <h2 className="text-[#1c1917] text-lg sm:text-xl font-bold">3. Daily closing</h2>
        <span className="px-2.5 py-1 rounded-md bg-[#fff7ed] text-[#78716c] text-xs font-semibold">
          {existingRecord ? 'Finalized' : cashCounted === '' ? 'Open' : 'Ready to save'}
        </span>
      </div>
      <p className="text-xs sm:text-sm text-[#78716c]">
        Expected cash is calculated automatically. Count your drawer and save the difference.
      </p>

      <label className="flex flex-col gap-1.5 text-xs sm:text-sm font-semibold text-[#1c1917]">
        Cash counted in drawer
        <input
          type="number"
          min="0"
          placeholder="Enter counted amount"
          value={cashCounted}
          disabled={!canEdit}
          onChange={(event) => setCashCounted(event.target.value)}
          className="w-full h-11 px-3.5 rounded-xl border border-[#e7e5e4] bg-white text-sm text-[#1c1917] focus:outline-none focus:border-[#ea580c]"
        />
      </label>

      <label className="flex flex-col gap-1.5 text-xs sm:text-sm font-semibold text-[#1c1917]">
        Cash removed / deposited (optional)
        <input
          type="number"
          value={cashRemoved}
          disabled={!canEdit}
          onChange={(event) => setCashRemoved(event.target.value)}
          min="0"
          className="w-full h-11 px-3.5 rounded-xl border border-[#e7e5e4] bg-white text-sm text-[#1c1917] focus:outline-none focus:border-[#ea580c]"
        />
      </label>

      <label className="flex flex-col gap-1.5 text-xs sm:text-sm font-semibold text-[#1c1917]">
        Closing note / difference reason (optional)
        <textarea
          value={note}
          disabled={!canEdit}
          onChange={(event) => setNote(event.target.value)}
          rows="2"
          className="w-full p-3 rounded-xl border border-[#e7e5e4] bg-white text-sm text-[#1c1917] focus:outline-none focus:border-[#ea580c]"
        />
      </label>

      {existingRecord?.finalized && <label className="flex flex-col gap-1.5 text-xs sm:text-sm font-semibold text-[#1c1917]">
        Correction reason
        <textarea value={correctionReason} onChange={(event) => setCorrectionReason(event.target.value)} rows="2" required={correctionRequired} disabled={!canEdit} className="w-full p-3 rounded-xl border border-[#e7e5e4] bg-white text-sm text-[#1c1917] focus:outline-none focus:border-[#ea580c]" placeholder="Required when changing a finalized closing" />
      </label>}

      <div className="p-4 rounded-xl bg-[#fafbf8] border border-[#f5f5f4] space-y-2 text-xs sm:text-sm">
        <div className="flex justify-between">
          <span className="text-[#78716c]">Expected cash:</span>
          <strong className="text-[#1c1917] font-bold">Rs. {Math.round(expectedAfterDeposit).toLocaleString()}</strong>
        </div>
        <div className="flex justify-between">
          <span className="text-[#78716c]">Difference after count:</span>
          <strong className={difference === null ? 'text-[#78716c]' : difference === 0 ? 'text-[#ea580c]' : difference > 0 ? 'text-blue-700' : 'text-red-700'}>
            {difference === null ? 'Enter actual cash to calculate' : `Rs. ${Math.round(difference).toLocaleString()}`}
          </strong>
        </div>
      </div>

      <button
        data-enter-next
        type="button"
        className="w-full h-12 rounded-xl bg-[#ea580c] hover:bg-[#c2410c] disabled:opacity-50 text-white text-sm sm:text-base font-bold transition-all shadow-sm cursor-pointer active:scale-98"
        disabled={cashCounted === '' || !canSave || correctionRequired && !correctionReason.trim()}
        onClick={() => onSave({ actual: Number(cashCounted), expected: expectedAfterDeposit, difference, note, correctionReason })}
      >
        {existingRecord ? 'Update daily closing' : 'Save daily closing'}
      </button>
      {!canSave && <p className="text-xs text-amber-800" role="status">A complete monthly stock review is required before this closing can be saved.</p>}
    </section>
  )
}
