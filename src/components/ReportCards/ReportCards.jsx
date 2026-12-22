import { reportCards } from '../../data/reportCards.js'

const tones = {
  green: 'border-[#e4d7ce] bg-[#fafaf9] text-[#ea580c]',
  amber: 'border-[#f0d9b5] bg-[#fdf8ef] text-[#8a5a12]',
  blue: 'border-[#d6dff1] bg-[#f6f8fd] text-[#2f4b86]',
}

export default function ReportCards({ database = {}, today = '', monthStart = '' }) {
  const cards = reportCards(database, today, monthStart)
  return (
    <section aria-label="Today and this month" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5 mb-6">
      {cards.map((card) => (
        <article key={card.key} className={`rounded-2xl border p-5 sm:p-6 shadow-panel ${tones[card.tone] || tones.green}`}>
          <p className="text-[11px] font-bold uppercase tracking-[2px] opacity-70">{card.label} {card.labelUr && <span dir="rtl" className="normal-case tracking-normal">{card.labelUr}</span>}</p>

          {card.standing ? (
            <>
              <p className="mt-3 text-[11px] font-bold uppercase tracking-wider opacity-60">Right now · <span dir="rtl" className="normal-case">{'\u0627\u0628\u06be\u06cc'}</span></p>
              <p className="text-2xl sm:text-3xl font-bold tabular-nums break-words">{card.value}</p>
              <p className="mt-0.5 text-[11px] opacity-70">{card.note}</p>
            </>
          ) : (
            <>
              <p className="mt-3 text-[11px] font-bold uppercase tracking-wider opacity-60">Today · <span dir="rtl" className="normal-case">{'\u0622\u062c'}</span></p>
              <p className="text-2xl sm:text-3xl font-bold tabular-nums break-words">{card.day}</p>
              <p className="mt-0.5 text-[11px] opacity-70">{card.dayNote}</p>

              <div className="mt-4 border-t pt-3 border-current/15">
                <p className="text-[11px] font-bold uppercase tracking-wider opacity-60">This month · <span dir="rtl" className="normal-case">{'\u0627\u0633 \u0645\u06c1\u06cc\u0646\u06d2'}</span></p>
                <p className="text-lg sm:text-xl font-bold tabular-nums break-words">{card.month}</p>
                <p className="mt-0.5 text-[11px] opacity-70">{card.monthNote}</p>
              </div>
            </>
          )}

          {card.hint && <p className="mt-3 text-[11px] leading-snug opacity-60">{card.hint}</p>}
        </article>
      ))}
    </section>
  )
}
