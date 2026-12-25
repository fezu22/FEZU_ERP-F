import { useState } from 'react'

const inputClass = 'w-full h-10 px-3 rounded-lg border border-[#e0dcd9] bg-white text-xs sm:text-sm text-[#1c1917] focus:outline-none focus:border-[#ea580c]'

// Returned suits entered the same way as a total-amount sale: how many, and for how much.
export default function BulkReturnForm({ onAdd, disabled = false }) {
  const [quantity, setQuantity] = useState('')
  const [amount, setAmount] = useState('')
  const submit = (event) => {
    event.preventDefault()
    onAdd({
      id: `${Date.now()}-${Math.random()}`, name: 'Return · Suits', returnCode: 'Suits', returnLabel: 'Return', returnCondition: 'sellable',
      bulkItem: true, isReturn: true, quantity: Number(quantity), returnQuantity: Number(quantity), amount: Number(amount), price: -Number(amount) / Number(quantity),
    })
    setQuantity('')
    setAmount('')
  }
  return (
    <form className="grid grid-cols-2 gap-2.5" onSubmit={submit}>
      <label className="flex flex-col gap-1 text-xs font-semibold text-[#1c1917]">
        Total suits
        <input id="sale-return-code" name="returnSuits" type="number" min="1" step="1" required placeholder="0" className={inputClass} value={quantity} onChange={(event) => setQuantity(event.target.value)} />
      </label>
      <label className="flex flex-col gap-1 text-xs font-semibold text-[#1c1917]">
        Total amount (Rs.)
        <input name="returnAmount" type="number" min="0.01" step="0.01" required placeholder="0" className={inputClass} value={amount} onChange={(event) => setAmount(event.target.value)} />
      </label>
      <button type="submit" disabled={disabled} className="col-span-2 h-10 px-4 rounded-lg bg-[#ea580c] hover:bg-[#c2410c] text-white text-xs sm:text-sm font-semibold cursor-pointer disabled:opacity-50">Add return</button>
    </form>
  )
}
