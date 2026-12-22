const links = [
  ['▤', 'Cheque register'],
  ['−', 'Shop expenses'],
  ['◷', 'Daily closing'],
  ['⚙', 'Settings'],
]

export default function ShopNavigation({ renderLink }) {
  return (
    <>
      <p className="mt-5 mb-2 px-3.5 text-[11px] font-bold text-[#908883] tracking-[2px] uppercase">
        SHOP MANAGEMENT <span dir="rtl" className="tracking-normal">{'\u062f\u06a9\u0627\u0646 \u06a9\u0627 \u0627\u0646\u062a\u0638\u0627\u0645'}</span>
      </p>
      {links.map(([icon, label]) => renderLink(icon, label))}
    </>
  )
}

