const links = [
  ['▦', 'Stock & products'],
  ['↓', 'Receive stock'],

  ['▾', 'Suppliers'],
  ['♧', 'Customer khata'],
  ['+', 'New customer'],
]

export default function BusinessNavigation({ renderLink }) {
  return (
    <>
      <p className="mt-5 mb-2 px-3.5 text-[11px] font-bold text-[#908883] tracking-[2px] uppercase">
        MANAGE YOUR BUSINESS <span dir="rtl" className="tracking-normal">{'\u0627\u067e\u0646\u0627 \u06a9\u0627\u0631\u0648\u0628\u0627\u0631'}</span>
      </p>
      {links.map(([icon, label]) => renderLink(icon, label))}
    </>
  )
}
