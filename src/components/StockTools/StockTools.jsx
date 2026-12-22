export default function StockTools({ query, onQueryChange, onReview, onExport, suggestions = [] }) {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 mb-6">
      <div className="relative w-full sm:max-w-md">
      <input
        list="stock-article-suggestions"
        aria-label="Search stock articles or suppliers"
        type="search"
        placeholder="Search article, brand, batch or supplier..."
        className="w-full h-11 sm:h-12 px-4 rounded-xl border border-[#e7e5e4] bg-white text-[#1c1917] text-sm sm:text-base placeholder:text-[#7b857e] focus:outline-none focus:border-[#ea580c] focus:ring-3 focus:ring-[#ea580c]/15 shadow-xs"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
      />
      <datalist id="stock-article-suggestions">{suggestions.map((suggestion) => <option key={suggestion} value={suggestion} />)}</datalist>
      </div>
      <button
        type="button"
        className="h-11 sm:h-12 px-4 rounded-xl border border-[#e7e5e4] bg-white hover:bg-[#fff7ed] text-[#1c1917] text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap shadow-2xs"
        onClick={onExport}
      >
        Export stock audit (Excel)
      </button>
      <button
        type="button"
        className="h-11 sm:h-12 px-4 rounded-xl bg-[#ea580c] hover:bg-[#c2410c] text-white text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap shadow-2xs"
        onClick={onReview}
      >
        Review stock
      </button>
    </div>
  )
}
