import { useState } from 'react'

// A text field with a list under it. Each suggestion is { key, title, detail, onPick }.
export default function SuggestInput({ id, value, onChange, suggestions = [], footer = null, className = '', ...props }) {
  const [open, setOpen] = useState(false)
  const pick = (action) => { action(); setOpen(false) }
  const visible = open && (suggestions.length > 0 || footer)
  return <div className="relative">
    <input {...props} id={id} role="combobox" aria-autocomplete="list" aria-expanded={Boolean(visible)} aria-controls={`${id}-suggestions`} autoComplete="off" className={className} value={value} onFocus={() => setOpen(true)} onBlur={() => setTimeout(() => setOpen(false), 120)} onChange={(event) => { onChange(event.target.value); setOpen(true) }} />
    {visible && <div id={`${id}-suggestions`} role="listbox" className="absolute z-30 mt-1 max-h-56 w-full overflow-y-auto rounded-xl border border-[#e7e5e4] bg-white p-1 shadow-lg">
      {suggestions.map((entry) => <button key={entry.key} type="button" role="option" aria-selected="false" tabIndex={-1} onMouseDown={(event) => event.preventDefault()} onClick={() => pick(entry.onPick)} className="block w-full rounded-lg px-3 py-2 text-left text-sm text-[#1c1917] hover:bg-[#f7efe9]" data-no-translate><strong>{entry.title}</strong>{entry.detail && <small className="ml-2 text-[#78716c]">{entry.detail}</small>}</button>)}
      {footer && <button type="button" tabIndex={-1} onMouseDown={(event) => event.preventDefault()} onClick={() => pick(footer.onPick)} className="block w-full rounded-lg px-3 py-2 text-left text-sm font-semibold text-[#ea580c] hover:bg-[#f7efe9]">{footer.title}</button>}
    </div>}
  </div>
}
