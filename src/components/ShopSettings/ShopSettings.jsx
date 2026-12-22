import { useState } from 'react'

const defaults = { shopName: 'Fazal Clothes', stockThreshold: '10', receiptFooter: 'Shukriya! Apna bill sambhal kar rakhein.' }

export default function ShopSettings({ value = {}, onSave, readOnly = false }) {
  const settings = { ...defaults, ...value }
  const [formKey, setFormKey] = useState(0)
  const [saved, setSaved] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const nextSettings = {
      shopName: formData.get('shopName').trim(),
      stockThreshold: formData.get('stockThreshold'),
      receiptFooter: formData.get('receiptFooter').trim(),
    }
    try {
      const saved = await onSave?.(nextSettings)
      if (!saved) throw new Error('Settings were not saved. Check the error message above and try again.')
    } catch (error) {
      window.alert(error.message)
      return
    }
    setSaved(true)
    setFormKey((key) => key + 1)
  }

  return (
    <section className="p-5 sm:p-7 rounded-2xl bg-white border border-[#e7e5e4] shadow-panel">
      <h2 className="text-[#1c1917] text-lg sm:text-xl font-bold pb-3 border-b border-[#f5f5f4] mb-4">
        Shop &amp; receipts
      </h2>
      <form key={formKey} onSubmit={handleSubmit} className="space-y-4">
        <label className="flex flex-col gap-1.5 text-xs sm:text-sm font-semibold text-[#1c1917]">
          Shop name
          <input
            name="shopName"
            defaultValue={settings.shopName}
            disabled={readOnly}
            onChange={() => setSaved(false)}
            required
            className="w-full h-11 px-3.5 rounded-xl border border-[#e7e5e4] bg-white text-sm text-[#1c1917] focus:outline-none focus:border-[#ea580c]"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-xs sm:text-sm font-semibold text-[#1c1917]">
          Low-stock alert threshold
          <input
            name="stockThreshold"
            type="number"
            min="0"
            defaultValue={settings.stockThreshold}
            disabled={readOnly}
            onChange={() => setSaved(false)}
            required
            className="w-full h-11 px-3.5 rounded-xl border border-[#e7e5e4] bg-white text-sm text-[#1c1917] focus:outline-none focus:border-[#ea580c]"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-xs sm:text-sm font-semibold text-[#1c1917]">
          Receipt footer
          <input
            name="receiptFooter"
            defaultValue={settings.receiptFooter}
            disabled={readOnly}
            onChange={() => setSaved(false)}
            className="w-full h-11 px-3.5 rounded-xl border border-[#e7e5e4] bg-white text-sm text-[#1c1917] focus:outline-none focus:border-[#ea580c]"
          />
        </label>

        <button
          type="submit"
          disabled={readOnly}
          className="w-full h-11 rounded-xl bg-[#ea580c] hover:bg-[#c2410c] disabled:opacity-50 text-white text-xs sm:text-sm font-bold transition-all shadow-xs cursor-pointer active:scale-98"
        >
          {saved ? 'Settings saved' : 'Save settings'}
        </button>
      </form>
    </section>
  )
}
