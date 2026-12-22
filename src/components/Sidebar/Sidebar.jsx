import { useEffect, useRef } from 'react'
import SidebarBrand from './SidebarBrand.jsx'
import PrimaryNavigation from './PrimaryNavigation.jsx'
import BusinessNavigation from './BusinessNavigation.jsx'
import ShopNavigation from './ShopNavigation.jsx'
import { handleSidebarKeyDown } from '../../keyboard/sidebarNavigation.js'
import { hasModuleView } from '../../permissions.js'

const pageForLabel = {
  'New customer': 'new-customer',
  'Bills & receipts': 'bills',
  'Customer Returns': 'returns',
  'Orders & held bills': 'orders',
  'Stock & products': 'stock',
  'Receive stock': 'receive',

  'Supplier return history': 'supplier-returns',
  Suppliers: 'suppliers',
  'Customer khata': 'khata',
  'Defects & claims': 'claims',
  'Cheque register': 'cheques',
  'Shop expenses': 'expenses',
  'Daily closing': 'closing',
  Overview: 'reports',
  Settings: 'settings',
}

const urduLabels = {
  Overview: '\u062c\u0627\u0626\u0632\u06c1',
  'New sale': '\u0646\u0626\u06cc \u0641\u0631\u0648\u062e\u062a',
  'Bills & receipts': '\u0628\u0644 \u0627\u0648\u0631 \u0631\u0633\u06cc\u062f\u06cc\u06ba',
  'Customer Returns': '\u0648\u0627\u067e\u0633\u06cc',
  'Orders & held bills': '\u0622\u0631\u0688\u0631\u0632',
  'Supplier return history': '\u0633\u067e\u0644\u0627\u0626\u0631 \u0648\u0627\u067e\u0633\u06cc',
  'Defects & claims': '\u062e\u0631\u0627\u0628\u06cc\u0627\u06ba',
  'Stock & products': '\u0627\u0633\u0679\u0627\u06a9 \u0627\u0648\u0631 \u0645\u0635\u0646\u0648\u0639\u0627\u062a',
  'Receive stock': '\u0627\u0633\u0679\u0627\u06a9 \u0648\u0635\u0648\u0644\u06cc',
  Suppliers: '\u0633\u067e\u0644\u0627\u0626\u0631\u0632',
  'Customer khata': '\u06a9\u06be\u0627\u062a\u0627',
  'New customer': '\u0646\u06cc\u0627 \u06af\u0627\u06c1\u06a9',
  'Cheque register': '\u0686\u06cc\u06a9 \u0631\u062c\u0633\u0679\u0631',
  'Shop expenses': '\u062f\u06a9\u0627\u0646 \u06a9\u06d2 \u0627\u062e\u0631\u0627\u062c\u0627\u062a',
  'Daily closing': '\u0631\u0648\u0632\u0627\u0646\u06c1 \u0628\u0646\u062f\u0634',
  Settings: '\u0633\u06cc\u0679\u0646\u06af\u0632',
}

function NavigationLink({ icon, label, active, onClick }) {
  const urdu = urduLabels[label]
  return (
    <button
      data-nav-item
      className={`w-full flex items-center gap-3.5 min-h-[46px] sm:min-h-[50px] px-3.5 rounded-xl text-left text-sm sm:text-base font-medium transition-colors cursor-pointer focus:bg-[#ea580c] focus:text-white ${
        active
          ? 'bg-[#ea580c] text-white shadow-xs font-semibold'
          : 'text-[#796f68] hover:bg-[#fff7ed] hover:text-[#1c1917]'
      }`}
      type="button"
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
    >
      <span className="w-5 grid place-items-center shrink-0 text-base sm:text-lg opacity-90" aria-hidden="true">
        {icon}
      </span>
      <span className="truncate leading-tight">
        {label}
        {urdu && <span className="block text-[11px] opacity-70" dir="rtl">{urdu}</span>}
      </span>
    </button>
  )
}

const permissionByLabel = {
  'New sale': 'sales',
  'New customer': 'customers',
  'Bills & receipts': 'sales',
  'Customer Returns': 'returns',
  'Orders & held bills': 'orders',
  'Stock & products': 'stock',
  'Receive stock': 'purchases',

  'Supplier return history': 'stock',
  'Defects & claims': 'stock',
  Suppliers: 'suppliers',
  'Customer khata': 'customers',
  'Cheque register': 'cheques',
  'Shop expenses': 'finance',
  'Daily closing': 'dailyClosing',
  Overview: 'reports',
  Settings: 'settings',
}

export default function Sidebar({ activePage, onClose, onNavigate, permissions = {}, role }) {
  const navRef = useRef(null)
  const closeButtonRef = useRef(null)
  const hasAccess = (label) => role === 'admin' || hasModuleView(permissions, permissionByLabel[label]) || label === 'Settings' && hasModuleView(permissions, 'activityHistory')
  const selectedPage = activePage === 'bill-receipt' ? 'new-sale' : activePage
  useEffect(() => {
    const active = navRef.current?.querySelector('[data-nav-item][aria-current="page"]')
    const target = active || navRef.current?.querySelector('[data-nav-item]') || closeButtonRef.current
    target?.focus()
  }, [])
  const onNavigationKeyDown = (event) => handleSidebarKeyDown(event, {
    items: [...(navRef.current?.querySelectorAll('[data-nav-item]') || [])],
    nav: navRef.current,
    closeButton: closeButtonRef.current,
    onClose,
  })
  const renderLink = (icon, label) => (
    hasAccess(label) &&
    <NavigationLink key={label} icon={icon} label={label} active={selectedPage === pageForLabel[label]} onClick={() => onNavigate(label)} />
  )

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-[#382a20]/30 backdrop-blur-xs transition-opacity duration-200 cursor-pointer"
        aria-hidden="true"
        onClick={onClose}
      />
      <aside
        className="fixed inset-y-0 left-0 z-50 flex flex-col w-[85vw] max-w-[340px] sm:max-w-[360px] p-5 sm:p-6 bg-white shadow-[14px_0_30px_rgba(32,56,50,0.14)] animate-in slide-in-from-left duration-200 ease-out"
        aria-label="Main navigation"
        role="dialog"
        aria-modal="true"
        onKeyDown={onNavigationKeyDown}
      >
        <SidebarBrand onClose={onClose} closeButtonRef={closeButtonRef} />
        <nav ref={navRef} aria-label="Pages" className="flex-1 min-h-0 overflow-y-auto mt-6 pr-1 space-y-1 scrollbar-thin">
          {renderLink('▥', 'Overview')}
          {hasAccess('New sale') && <button
            data-nav-item
            className={`w-full flex items-center gap-3.5 min-h-[46px] sm:min-h-[50px] px-3.5 rounded-xl text-left text-sm sm:text-base font-medium transition-colors cursor-pointer focus:bg-[#ea580c] focus:text-white ${
              selectedPage === 'new-sale'
                ? 'bg-[#ea580c] text-white shadow-xs font-semibold'
                : 'text-[#796f68] hover:bg-[#fff7ed] hover:text-[#1c1917]'
            }`}
            type="button"
            onClick={() => onNavigate('New sale')}
            aria-current={selectedPage === 'new-sale' ? 'page' : undefined}
          >
            <span className="w-5 grid place-items-center shrink-0 text-lg font-bold" aria-hidden="true">+</span>
            <span className="leading-tight">New sale<span className="block text-[11px] opacity-70" dir="rtl">{urduLabels['New sale']}</span></span>
          </button>}
          <PrimaryNavigation renderLink={renderLink} />
          <BusinessNavigation renderLink={renderLink} />
          <ShopNavigation renderLink={renderLink} />
        </nav>
      </aside>
    </>
  )
}
