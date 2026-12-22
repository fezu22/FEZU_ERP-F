import ReportCards from '../../components/ReportCards/ReportCards.jsx'
import { localDateString } from '../../data/businessLogic.js'
import { hasModulePermission } from '../../permissions.js'

export default function Reports({ database, permissions = {} }) {
  const canFinancialReports = hasModulePermission(permissions, 'reports', 'financialView')
  const today = localDateString()
  const monthStart = `${today.slice(0, 7)}-01`

  return (
    <main className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-12 py-6 sm:py-8 lg:py-10">
      <div className="mb-4">
        <p className="text-[#78716c] text-xs sm:text-[13px] font-bold tracking-[3px] uppercase mb-1">
          YOUR WHOLESALE WORKSPACE · <span dir="rtl">{'\u0622\u067e \u06a9\u06cc \u062f\u06a9\u0627\u0646'}</span>
        </p>
        <h1 className="text-[#1c1917] text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
          Overview <span className="text-lg sm:text-xl lg:text-2xl font-semibold text-[#78716c]" dir="rtl">{'\u062c\u0627\u0626\u0632\u06c1'}</span>
        </h1>
        <p className="mt-1 text-xs sm:text-sm text-[#78716c]">
          A clear picture of how the shop is doing. · <span dir="rtl">{'\u062f\u06a9\u0627\u0646 \u06a9\u06cc \u0645\u06a9\u0645\u0644 \u062a\u0635\u0648\u06cc\u0631'}</span>
        </p>
      </div>

      {!canFinancialReports && <p className="mb-5 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">Financial report details are restricted for this account.</p>}

      {canFinancialReports && <ReportCards database={database} today={today} monthStart={monthStart} />}
    </main>
  )
}
