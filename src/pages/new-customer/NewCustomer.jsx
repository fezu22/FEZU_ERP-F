import { useRef, useState } from 'react'

export default function NewCustomer({ onCancel, onSave }) {
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const submittingRef = useRef(false)
  const handleSubmit = async (event) => {
    event.preventDefault()
    if (submittingRef.current) return
    submittingRef.current = true
    setSaving(true)
    setError('')
    const formData = new FormData(event.currentTarget)
    try {
      const saved = await onSave({
        name: formData.get('name').trim(),
        phone: formData.get('phone').trim(),
        address: formData.get('address').trim(),
        city: formData.get('city').trim(),
        openingBalance: Number(formData.get('openingBalance')),
      })
      if (saved === null || saved === false) {
        setError('Could not save the customer. Check the error message above and try again.')
        return
      }
    } catch (issue) {
      setError(issue.message || 'Could not save the customer.')
    } finally {
      submittingRef.current = false
      setSaving(false)
    }
  }

  return (
    <main className="w-full max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <div className="p-5 sm:p-8 rounded-2xl bg-white border border-[#e7e5e4] shadow-panel">
        <div className="flex items-center justify-between gap-3 mb-6 pb-4 border-b border-[#f5f5f4]">
          <h1 className="text-[#1c1917] text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight">
            New customer <span className="text-base sm:text-lg font-semibold text-[#78716c]" dir="rtl">{'\u0646\u06cc\u0627 \u06af\u0627\u06c1\u06a9'}</span>
          </h1>
          <button
            className="w-9 h-9 grid place-items-center rounded-lg text-2xl text-[#78716c] hover:bg-[#fff7ed] hover:text-[#1c1917] cursor-pointer transition-colors"
            type="button"
            aria-label="Close"
            onClick={onCancel}
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <label className="flex flex-col gap-2 sm:col-span-2">
              <span className="text-[#1c1917] text-sm sm:text-base font-semibold">Full name / business * <span dir="rtl" className="text-xs font-medium text-[#78716c]">{'\u0646\u0627\u0645'}</span></span>
              <input
                autoFocus
                name="name"
                type="text"
                required
                placeholder="e.g. Ali Traders"
                className="w-full h-11 sm:h-12 px-3.5 sm:px-4 rounded-xl border border-[#e7e5e4] bg-white text-[#1c1917] text-sm sm:text-base focus:outline-none focus:border-[#ea580c] focus:ring-3 focus:ring-[#ea580c]/15"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-[#1c1917] text-sm sm:text-base font-semibold">Phone <span dir="rtl" className="text-xs font-medium text-[#78716c]">{'\u0641\u0648\u0646'}</span></span>
              <input
                name="phone"
                type="tel"
                placeholder="0300 1234567"
                className="w-full h-11 sm:h-12 px-3.5 sm:px-4 rounded-xl border border-[#e7e5e4] bg-white text-[#1c1917] text-sm sm:text-base focus:outline-none focus:border-[#ea580c] focus:ring-3 focus:ring-[#ea580c]/15"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-[#1c1917] text-sm sm:text-base font-semibold">City <span dir="rtl" className="text-xs font-medium text-[#78716c]">{'\u0634\u06c1\u0631'}</span></span>
              <input
                name="city"
                type="text"
                placeholder="Lahore / Faisalabad"
                className="w-full h-11 sm:h-12 px-3.5 sm:px-4 rounded-xl border border-[#e7e5e4] bg-white text-[#1c1917] text-sm sm:text-base focus:outline-none focus:border-[#ea580c] focus:ring-3 focus:ring-[#ea580c]/15"
              />
            </label>

            <label className="flex flex-col gap-2 sm:col-span-2">
              <span className="text-[#1c1917] text-sm sm:text-base font-semibold">Address <span dir="rtl" className="text-xs font-medium text-[#78716c]">{'\u067e\u062a\u06c1'}</span></span>
              <input
                name="address"
                type="text"
                placeholder="Shop #, Market, Area"
                className="w-full h-11 sm:h-12 px-3.5 sm:px-4 rounded-xl border border-[#e7e5e4] bg-white text-[#1c1917] text-sm sm:text-base focus:outline-none focus:border-[#ea580c] focus:ring-3 focus:ring-[#ea580c]/15"
              />
            </label>

            <label className="flex flex-col gap-2 sm:col-span-2">
              <span className="text-[#1c1917] text-sm sm:text-base font-semibold">Opening balance <span dir="rtl" className="text-xs font-medium text-[#78716c]">{'\u0634\u0631\u0648\u0639\u0627\u062a\u06cc \u0628\u06cc\u0644\u0646\u0633'}</span></span>
              <input
                name="openingBalance"
                type="number"
                step="1"
                defaultValue="0"
                className="w-full h-11 sm:h-12 px-3.5 sm:px-4 rounded-xl border border-[#e7e5e4] bg-white text-[#1c1917] text-sm sm:text-base focus:outline-none focus:border-[#ea580c] focus:ring-3 focus:ring-[#ea580c]/15"
              />
            </label>
          </div>

          <p className="text-xs sm:text-sm text-[#78716c]">
            Positive balance means customer owes the shop.
          </p>

          {error && (
            <p className="p-3 rounded-xl bg-red-50 text-red-700 text-xs sm:text-sm font-medium border border-red-200" role="alert">
              {error}
            </p>
          )}

          <div className="pt-2">
            <button
              className="w-full h-12 rounded-xl bg-[#ea580c] hover:bg-[#c2410c] text-white text-sm sm:text-base font-bold shadow-md cursor-pointer transition-all active:scale-98 disabled:cursor-wait disabled:opacity-60"
              type="submit"
              disabled={saving}
            >
              {saving ? 'Saving...' : 'Save customer'}
            </button>
          </div>
        </form>
      </div>
    </main>
  )
}
