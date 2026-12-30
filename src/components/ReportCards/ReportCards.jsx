import { reportCards } from '../../data/reportCards.js'

const tones = {
  green: 'border-[#e4d7ce] bg-[#fafaf9] text-[#ea580c]',
  amber: 'border-[#f0d9b5] bg-[#fdf8ef] text-[#8a5a12]',
  blue: 'border-[#d6dff1] bg-[#f6f8fd] text-[#2f4b86]',
}

function Card({ card, value, note }) {
  return (
    <article className={`rounded-2xl border p-5 sm:p-6 shadow-panel ${tones[card.tone] || tones.green}`}>
      <p className="text-[11px] font-bold uppercase tracking-[2px] opacity-70">{card.label} {card.labelUr && <span dir="rtl" className="normal-case tracking-normal">{card.labelUr}</span>}</p>
      <p className="mt-3 text-2xl sm:text-3xl font-bold tabular-nums break-words">{value}</p>
      <p className="mt-0.5 text-[11px] opacity-70">{note}</p>
      {card.hint && <p className="mt-3 text-[11px] leading-snug opacity-60">{card.hint}</p>}
    </article>
  )
}

function Section({ id, title, titleUr, dates, children }) {
  return (
    <section aria-labelledby={`overview-${id}`} className="mb-10">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b-2 border-[#ea580c] pb-2">
        <h2 id={`overview-${id}`} className="text-xl sm:text-2xl font-bold text-[#1c1917]">{title} <span dir="rtl" className="text-lg sm:text-xl font-semibold text-[#78716c]">{titleUr}</span></h2>
        {dates && <span data-no-translate className="text-xs sm:text-sm font-semibold tabular-nums text-[#78716c]">{dates}</span>}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">{children}</div>
    </section>
  )
}

// Today comes first and the month last, each in its own section, so the two are never mixed up.
export default function ReportCards({ database = {}, today = '', monthStart = '' }) {
  const cards = reportCards(database, today, monthStart)
  const periodCards = cards.filter((card) => !card.standing)
  return (
    <>
      <Section id="today" title="Today" titleUr={'\u0622\u062c'} dates={today}>
        {periodCards.map((card) => <Card key={card.key} card={card} value={card.day} note={card.dayNote} />)}
      </Section>
      <Section id="now" title="Right now" titleUr={'\u0627\u0628\u06be\u06cc'}>
        {cards.filter((card) => card.standing).map((card) => <Card key={card.key} card={card} value={card.value} note={card.note} />)}
      </Section>
      <Section id="month" title="This month" titleUr={'\u0627\u0633 \u0645\u06c1\u06cc\u0646\u06d2'} dates={`${monthStart} \u2013 ${today}`}>
        {periodCards.filter((card) => !card.dayOnly).map((card) => <Card key={card.key} card={card} value={card.month} note={card.monthNote} />)}
      </Section>
    </>
  )
}
