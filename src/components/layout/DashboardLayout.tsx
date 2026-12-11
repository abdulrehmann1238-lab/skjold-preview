import React, { useState } from 'react'
import { NavLink, Link, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  ShieldAlert,
  Laptop,
  Lock,
  Settings,
  Bell,
  Menu,
  X,
  Monitor,
  HelpCircle,
  Check,
  ChevronDown,
} from 'lucide-react'
import { SkjoldLogo } from '../branding/SkjoldLogo'
import { useApp } from '../../contexts/AppContext'

interface DashboardLayoutProps {
  children: React.ReactNode
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const {
    t,
    language,
    setLanguage,
    alerts,
    notifications,
    markAllNotificationsRead,
    markNotificationRead,
    selectedChild,
    setSelectedChild,
    parentName,
  } = useApp()

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const navigate = useNavigate()

  const unreviewedCount = alerts.filter((a) => a.status === 'needs_review').length
  const unreadNotifCount = notifications.filter((n) => !n.read).length

  const navItems = [
    { to: '/dashboard', label: t.nav.overview, icon: LayoutDashboard },
    { to: '/alerts', label: t.nav.alerts, icon: ShieldAlert, badge: unreviewedCount },
    { to: '/devices', label: t.nav.devices, icon: Laptop },
    { to: '/privacy', label: t.nav.privacyData, icon: Lock },
    { to: '/settings/account', label: t.nav.settings, icon: Settings },
  ]

  return (
    <div className="min-h-screen bg-[#F8F7F2] text-[#252B27] flex flex-col md:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:w-[250px] md:flex-col md:fixed md:inset-y-0 border-r border-[#E8E7DF] bg-[#F1F0E9]/60">
        <div className="flex h-16 items-center justify-between px-5 border-b border-[#E8E7DF]">
          <Link to="/" aria-label="SKJOLD Home">
            <SkjoldLogo size="sm" />
          </Link>
        </div>

        {/* Child Switcher */}
        <div className="px-4 pt-4 pb-2">
          <div className="relative">
            <select
              value={selectedChild}
              onChange={(e) => setSelectedChild(e.target.value)}
              aria-label="Select child profile"
              className="w-full appearance-none rounded-xl border border-[#E8E7DF] bg-white px-3 py-2 pr-8 text-xs font-medium text-[#252B27] focus:border-[#355849]"
            >
              <option value="Oliver">Oliver (Windows PC)</option>
              <option value="Freja">Freja (Windows Laptop)</option>
              <option value="Emil">Emil (Windows PC)</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-2.5 top-2.5 h-3.5 w-3.5 text-[#747A72]" />
          </div>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-3" aria-label="Main navigation">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#243D35] text-[#F8F7F2]'
                      : 'text-[#747A72] hover:bg-[#E8E7DF]/60 hover:text-[#252B27]'
                  }`
                }
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4" />
                  {item.label}
                </span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="rounded-full bg-[#C77D72] px-2 py-0.5 text-[11px] font-semibold text-white">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            )
          })}

          <div className="pt-3 mt-3 border-t border-[#E8E7DF]">
            <Link
              to="/child-app"
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#355849] hover:bg-[#EDF4ED] transition-colors"
            >
              <Monitor className="h-4 w-4" />
              {t.common.viewChildApp}
            </Link>
          </div>
        </nav>

        {/* Sidebar Footer */}
        <div className="border-t border-[#E8E7DF] p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#747A72] flex items-center gap-1.5">
              <HelpCircle className="h-3.5 w-3.5" />
              {t.common.language}
            </span>
            <div className="inline-flex rounded-lg border border-[#E8E7DF] bg-white p-0.5 text-xs">
              <button
                onClick={() => setLanguage('en')}
                className={`px-2 py-0.5 rounded-md font-medium transition-colors ${
                  language === 'en' ? 'bg-[#243D35] text-white' : 'text-[#747A72]'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('da')}
                className={`px-2 py-0.5 rounded-md font-medium transition-colors ${
                  language === 'da' ? 'bg-[#243D35] text-white' : 'text-[#747A72]'
                }`}
              >
                DA
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2.5 pt-1">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#355849] text-xs font-semibold text-white">
              AL
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-[#252B27]">{parentName}</p>
              <p className="truncate text-[11px] text-[#747A72]">{t.nav.parentRole}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex-1 md:pl-[250px] flex flex-col min-h-screen pb-16 md:pb-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[#E8E7DF] bg-[#F8F7F2]/90 backdrop-blur-sm px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden rounded-lg p-2 text-[#252B27] hover:bg-[#F1F0E9]"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="hidden sm:inline-flex items-center rounded-full border border-[#DCDDD2] bg-[#F1F0E9] px-3 py-1 text-[11px] font-medium text-[#747A72]">
              {t.common.prototypeBadge}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen((v) => !v)}
                className="relative rounded-xl border border-[#E8E7DF] bg-white p-2 text-[#252B27] hover:bg-[#F1F0E9] transition-colors"
                aria-label={t.notifications.title}
              >
                <Bell className="h-4 w-4" />
                {unreadNotifCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#C77D72] text-[10px] font-bold text-white">
                    {unreadNotifCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-[#E8E7DF] bg-white p-3 shadow-lg z-40 animate-fade-slide-up">
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#E8E7DF]">
                    <span className="text-xs font-semibold text-[#252B27]">
                      {t.notifications.title}
                    </span>
                    <button
                      onClick={markAllNotificationsRead}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[#355849] hover:underline"
                    >
                      <Check className="h-3 w-3" />
                      {t.notifications.markAllRead}
                    </button>
                  </div>
                  <div className="max-h-64 overflow-y-auto space-y-1.5">
                    {notifications.map((n) => (
                      <button
                        key={n.id}
                        onClick={() => {
                          markNotificationRead(n.id)
                          setNotifOpen(false)
                          if (n.link) navigate(n.link)
                        }}
                        className={`w-full text-left rounded-xl p-2.5 text-xs transition-colors ${
                          n.read ? 'bg-white hover:bg-[#F8F7F2]' : 'bg-[#FBF3E5]/60 hover:bg-[#FBF3E5]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-medium text-[#252B27]">
                            {language === 'da' ? n.titleDa : n.titleEn}
                          </span>
                          {!n.read && (
                            <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#C77D72]" />
                          )}
                        </div>
                        <span className="mt-1 block text-[11px] text-[#9A9E96]">{n.time}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/"
              className="hidden sm:inline-flex items-center rounded-xl border border-[#E8E7DF] bg-white px-3 py-1.5 text-xs font-medium text-[#747A72] hover:text-[#252B27] transition-colors"
            >
              {t.common.backToSite}
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-[#252B27]/30"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-72 max-w-[85vw] bg-[#F8F7F2] h-full p-5 flex flex-col shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-[#E8E7DF]">
              <SkjoldLogo size="sm" />
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg p-1.5 text-[#747A72]"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="mt-4 space-y-1 flex-1">
              {navItems.map((item) => {
                const Icon = item.icon
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium ${
                        isActive ? 'bg-[#243D35] text-white' : 'text-[#252B27]'
                      }`
                    }
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </span>
                    {item.badge !== undefined && item.badge > 0 && (
                      <span className="rounded-full bg-[#C77D72] px-2 py-0.5 text-[11px] text-white">
                        {item.badge}
                      </span>
                    )}
                  </NavLink>
                )
              })}
              <Link
                to="/child-app"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#355849]"
              >
                <Monitor className="h-4 w-4" />
                {t.common.viewChildApp}
              </Link>
            </nav>
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation */}
      <nav
        className="fixed bottom-0 inset-x-0 z-30 flex md:hidden border-t border-[#E8E7DF] bg-[#F8F7F2]/95 backdrop-blur-sm"
        aria-label="Mobile navigation"
      >
        {navItems.slice(0, 4).map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex-1 flex flex-col items-center justify-center py-2 text-[10px] font-medium ${
                  isActive ? 'text-[#243D35]' : 'text-[#747A72]'
                }`
              }
            >
              <Icon className="h-4 w-4 mb-0.5" />
              <span className="truncate max-w-[70px]">{item.label}</span>
            </NavLink>
          )
        })}
      </nav>
    </div>
  )
}
