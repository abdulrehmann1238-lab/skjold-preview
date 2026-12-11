import React from 'react'
import { NavLink, useParams } from 'react-router-dom'
import { DashboardLayout } from '../components/layout/DashboardLayout'
import { useApp } from '../contexts/AppContext'

export const SettingsPage: React.FC = () => {
  const { section = 'account' } = useParams<{ section?: string }>()
  const {
    t,
    language,
    setLanguage,
    parentName,
    setParentName,
    parentEmail,
    setParentEmail,
    notificationPrefs,
    setNotificationPrefs,
    showToast,
  } = useApp()

  const tabs = [
    { key: 'account', label: t.settings.tabs.account, to: '/settings/account' },
    { key: 'notifications', label: t.settings.tabs.notifications, to: '/settings/notifications' },
    { key: 'privacy', label: t.settings.tabs.privacy, to: '/settings/privacy' },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-slide-up max-w-3xl">
        <h1 className="text-2xl sm:text-[28px] font-semibold text-[#243D35]">
          {t.settings.title}
        </h1>

        <div className="flex gap-2 border-b border-[#E8E7DF]">
          {tabs.map((tab) => (
            <NavLink
              key={tab.key}
              to={tab.to}
              className={({ isActive }) =>
                `px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors ${
                  isActive
                    ? 'border-[#243D35] text-[#243D35]'
                    : 'border-transparent text-[#747A72] hover:text-[#252B27]'
                }`
              }
            >
              {tab.label}
            </NavLink>
          ))}
        </div>

        {section === 'account' && (
          <div className="rounded-2xl border border-[#E8E7DF] bg-white p-6 space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#747A72] mb-1.5">
                {t.settings.account.parentName}
              </label>
              <input
                type="text"
                value={parentName}
                onChange={(e) => setParentName(e.target.value)}
                className="w-full rounded-xl border border-[#E8E7DF] bg-[#F8F7F2] px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#747A72] mb-1.5">
                {t.settings.account.email}
              </label>
              <input
                type="email"
                value={parentEmail}
                onChange={(e) => setParentEmail(e.target.value)}
                className="w-full rounded-xl border border-[#E8E7DF] bg-[#F8F7F2] px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#747A72] mb-1.5">
                {t.settings.account.language}
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as 'en' | 'da')}
                className="w-full rounded-xl border border-[#E8E7DF] bg-[#F8F7F2] px-3.5 py-2.5 text-sm"
              >
                <option value="en">{t.common.english}</option>
                <option value="da">{t.common.danish}</option>
              </select>
            </div>
            <p className="text-xs text-[#9A9E96]">{t.settings.account.demoNote}</p>
            <button
              onClick={() => showToast(t.common.save)}
              className="rounded-xl bg-[#243D35] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#355849]"
            >
              {t.common.save}
            </button>
          </div>
        )}

        {section === 'notifications' && (
          <div className="rounded-2xl border border-[#E8E7DF] bg-white p-6 space-y-4">
            {(
              [
                ['browser', t.settings.notifications.browser],
                ['email', t.settings.notifications.email],
                ['highPriority', t.settings.notifications.highPriority],
                ['deviceStatus', t.settings.notifications.deviceStatus],
                ['neutralWording', t.settings.notifications.neutralWording],
              ] as const
            ).map(([key, label]) => (
              <label
                key={key}
                className="flex items-center justify-between gap-4 py-2 border-b border-[#E8E7DF] last:border-0 cursor-pointer"
              >
                <div>
                  <p className="text-sm font-medium text-[#252B27]">{label}</p>
                  {key === 'neutralWording' && (
                    <p className="text-xs text-[#747A72] mt-0.5">
                      {t.settings.notifications.neutralWordingDesc}
                    </p>
                  )}
                </div>
                <input
                  type="checkbox"
                  checked={notificationPrefs[key]}
                  onChange={(e) =>
                    setNotificationPrefs((prev) => ({ ...prev, [key]: e.target.checked }))
                  }
                  className="h-4 w-4 accent-[#243D35]"
                />
              </label>
            ))}
          </div>
        )}

        {section === 'privacy' && (
          <div className="rounded-2xl border border-[#E8E7DF] bg-white p-6 space-y-3 text-sm text-[#747A72]">
            <p className="font-semibold text-[#243D35]">{t.privacyPage.subtitle}</p>
            <p>{t.privacyPage.retentionNotice}</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
