export default function SidebarBrand({ onClose, closeButtonRef }) {
  return (
    <div className="flex items-center justify-between gap-3 pb-2 border-b border-[#f5f5f4]">
      <div className="flex flex-col">
        <strong data-no-translate className="text-[#1c1917] text-xl font-bold tracking-tight">Fazal Clothes</strong>
        <span className="text-[#78716c] text-[10px] font-medium">Fezu ERP</span>
      </div>
      <button
        ref={closeButtonRef}
        className="w-9 h-9 grid place-items-center rounded-lg text-2xl leading-none text-[#78716c] hover:bg-[#fff7ed] hover:text-[#1c1917] cursor-pointer transition-colors"
        type="button"
        aria-label="Close navigation"
        onClick={onClose}
      >
        ×
      </button>
    </div>
  )
}

