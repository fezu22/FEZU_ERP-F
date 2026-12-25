import { Menu } from 'lucide-react'
import { NotificationBell } from '../Notifications/Notifications.jsx'

export default function Header({ onMenuClick, onSignOut, onViewAllNotifications, onOpenNotification, showNotifications = true, canManageNotifications = true, token, user, menuButtonRef }) {
  const initials = (user?.name || 'User').split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
  return (
    <header className="w-full min-h-16 sm:min-h-20 lg:min-h-[88px] px-4 sm:px-6 lg:px-10 flex items-center gap-3 sm:gap-5 bg-white border-b border-[#e7e5e4] sticky top-0 z-30">
      <button
        ref={menuButtonRef}
        className="w-10 h-10 sm:w-11 sm:h-11 grid place-items-center rounded-xl border border-[#e7e5e4] bg-white text-[#1c1917] hover:bg-[#fafaf9] hover:border-[#d6d3d1] transition-all cursor-pointer shadow-xs active:scale-95"
        type="button"
        aria-label="Open navigation"
        onClick={onMenuClick}
      >
        <Menu className="w-5 h-5" strokeWidth={1.8} />
      </button>

      <div className="flex items-center gap-2.5">
        <span className="hidden sm:grid w-9 h-9 place-items-center rounded-xl bg-[#ea580c] text-white font-black text-sm select-none">FC</span>
        <div className="flex flex-col">
          <strong className="text-[#1c1917] text-lg sm:text-xl lg:text-2xl font-bold leading-tight tracking-tight">
            <span data-no-translate>Fazal Clothes</span>
          </strong>
          <span className="text-[#78716c] text-[10px] sm:text-[11px] font-medium leading-tight">Fezu ERP</span>
        </div>
      </div>

      <div className="flex-1" />

      <time dateTime={new Date().toISOString().slice(0, 10)} className="hidden lg:flex items-center h-9 px-3.5 rounded-lg bg-[#fafaf9] border border-[#e7e5e4] text-[#57534e] text-xs font-medium whitespace-nowrap">
        {new Date().toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}
      </time>

      {showNotifications && (
        <div className="shrink-0 rounded-xl border border-[#e7e5e4] bg-white">
          <NotificationBell token={token} canManage={canManageNotifications} onViewAll={onViewAllNotifications} onOpenNotification={onOpenNotification} />
        </div>
      )}

      <div className="hidden sm:block w-px h-8 bg-[#e7e5e4]" />

      <div className="flex items-center gap-2.5">
        <div className="w-9 h-9 sm:w-10 sm:h-10 grid place-items-center shrink-0 rounded-full bg-[#ffedd5] text-[#9a3412] font-bold text-xs sm:text-sm select-none">
          {initials}
        </div>
        <div className="hidden sm:flex flex-col gap-0.5 min-w-0">
          <strong data-no-translate className="text-[#1c1917] text-sm font-bold leading-none truncate max-w-[140px]">{user?.name}</strong>
          <span className="text-[#78716c] text-[11px] leading-none capitalize">{user?.role || 'staff'}</span>
        </div>
        <button type="button" onClick={onSignOut} className="ml-1 px-3 h-9 rounded-lg border border-[#e7e5e4] text-xs font-semibold text-[#57534e] hover:bg-[#fafaf9] hover:border-[#d6d3d1] transition-all whitespace-nowrap">Sign out</button>
      </div>
    </header>
  )
}
