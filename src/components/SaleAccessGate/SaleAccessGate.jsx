import { CalendarClock } from 'lucide-react'

export default function SaleAccessGate({ status, onOpenDailyOpening }) {
  return <main className="mx-auto w-full max-w-[1680px] px-4 py-8 sm:px-6 lg:px-12">
    <section className="mx-auto max-w-2xl rounded-2xl border border-[#e2ddd9] bg-white p-6 shadow-sm sm:p-8" aria-labelledby="sale-access-title">
      <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-[#f5ede7] text-[#633514]"><CalendarClock size={24} /></div>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#877d75]">Business day control</p>
      <h1 id="sale-access-title" className="mt-2 text-2xl font-bold text-[#3f2512]">New sale unavailable</h1>
      <p className="mt-3 text-[#57534e]" role="alert">{status.reason}</p>
      <p className="mt-2 text-sm text-[#877d75]">Business date: {status.date}</p>
      {!status.closingCompleted && <button type="button" onClick={onOpenDailyOpening} className="mt-6 rounded-xl bg-[#633514] px-5 py-3 font-semibold text-white hover:bg-[#512b0f] focus:outline-none focus:ring-2 focus:ring-[#633514] focus:ring-offset-2">Open Daily Opening</button>}
    </section>
  </main>
}
