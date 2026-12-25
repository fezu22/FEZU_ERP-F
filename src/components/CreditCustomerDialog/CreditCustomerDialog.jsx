import { useEffect, useState } from 'react'
import { useKeyboardScope } from '../../keyboard/useKeyboardScope.js'
import { isUsablePhone, samePhone } from '../../data/customerSuggestions.js'

// Asks who owes the money before a bill with an unpaid amount is saved.
export default function CreditCustomerDialog({ due, name: initialName, phone: initialPhone, nameLocked = false, customers = [], saving = false, onCancel, onConfirm }) {
  const [name, setName] = useState(initialName || '')
  const [phone, setPhone] = useState(initialPhone || '')
  const [error, setError] = useState(null)
  const keyboard = useKeyboardScope({ onEscape: () => { if (!saving) onCancel() }, trapFocus: true })
  useEffect(() => { keyboard.ref.current?.querySelector(initialName ? '#credit-phone' : '#credit-name')?.focus() }, [])
  const owner = !nameLocked && isUsablePhone(phone) ? customers.find((entry) => entry.active !== false && samePhone(entry.phone, phone)) : null

  const submit = (event) => {
    event.preventDefault()
    if (!owner && !name.trim()) return setError(['Enter the customer name.', 'گاہک کا نام لکھیں۔'])
    if (!isUsablePhone(phone)) return setError(['Enter a full mobile number, for example 0300 1234567.', 'پورا موبائل نمبر لکھیں، مثلاً 0300 1234567۔'])
    onConfirm({ customer: owner, name: owner?.name || name.trim(), phone: phone.trim() })
  }
  const field = 'mt-1.5 h-12 w-full rounded-xl border border-[#e7e5e4] bg-white px-4 text-base text-[#1c1917] focus:border-[#ea580c] focus:outline-none focus:ring-3 focus:ring-[#ea580c]/15 disabled:bg-[#f5f5f4]'
  const label = 'flex justify-between gap-3 text-sm font-semibold text-[#1c1917]'
  return <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#382a20]/50 p-0 sm:items-center sm:p-4" role="presentation">
    <form ref={keyboard.ref} onKeyDown={keyboard.onKeyDown} onSubmit={submit} role="dialog" aria-modal="true" aria-labelledby="credit-title" noValidate className="max-h-[95vh] w-full max-w-md space-y-4 overflow-y-auto rounded-t-2xl bg-white p-5 shadow-xl sm:rounded-2xl sm:p-6">
      <div>
        <h2 id="credit-title" className="text-xl font-bold text-[#1c1917]">Give on credit <span dir="rtl">ادھار دیں</span></h2>
        <p className="mt-1 text-sm text-[#57534e]">Add the customer’s mobile number to put this amount on their khata.</p>
        <p className="mt-1 text-sm text-[#57534e]" dir="rtl">یہ رقم کھاتے میں ڈالنے کے لیے گاہک کا موبائل نمبر لکھیں۔</p>
      </div>
      <div className="flex items-center justify-between rounded-xl bg-[#fff7ed] px-4 py-3 text-[#9a3412]">
        <span className="text-sm font-semibold">Credit amount <span dir="rtl">ادھار رقم</span></span>
        <strong className="text-xl">Rs. {Math.round(due).toLocaleString()}</strong>
      </div>
      <label className="block"><span className={label}>Customer name <span dir="rtl">گاہک کا نام</span></span>
        <input id="credit-name" className={field} value={name} disabled={nameLocked} onChange={(event) => { setName(event.target.value); setError(null) }} />
      </label>
      <label className="block"><span className={label}>Mobile number <span dir="rtl">موبائل نمبر</span></span>
        <input id="credit-phone" type="tel" inputMode="tel" placeholder="0300 1234567" className={field} value={phone} onChange={(event) => { setPhone(event.target.value); setError(null) }} />
      </label>
      {owner && <div className="rounded-xl border border-[#e7e5e4] px-4 py-3 text-sm text-[#57534e]" role="status">
        <p>This number belongs to <strong data-no-translate>{owner.name}</strong>. The credit will go on their khata.</p>
        <p dir="rtl">یہ نمبر <strong>{owner.name}</strong> کا ہے۔ ادھار انہی کے کھاتے میں جائے گا۔</p>
      </div>}
      {error && <div role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800"><p>{error[0]}</p><p dir="rtl">{error[1]}</p></div>}
      <div className="grid grid-cols-2 gap-3">
        <button type="button" disabled={saving} onClick={onCancel} className="h-12 cursor-pointer rounded-xl border border-[#e7e5e4] bg-white text-sm font-semibold text-[#1c1917] disabled:opacity-50">Back <span dir="rtl">واپس</span></button>
        <button type="submit" disabled={saving} className="h-12 cursor-pointer rounded-xl bg-[#ea580c] text-sm font-bold text-white hover:bg-[#c2410c] disabled:opacity-50">Give credit <span dir="rtl">ادھار دیں</span></button>
      </div>
    </form>
  </div>
}
