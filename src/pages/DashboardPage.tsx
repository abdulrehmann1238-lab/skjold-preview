import React from 'react'
import { Link } from 'react-router-dom'
import {
  Laptop,
  ShieldAlert,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  Clock,
} from 'lucide-react'
import { DashboardLayout } from '../components/layout/DashboardLayout'
import { useApp } from '../contexts/AppContext'

export const DashboardPage: React.FC = () => {
  const { t, language, alerts, devices, activity, selectedChild } = useApp()

  const activeDevice = devices.find((d) => d.childName === selectedChild) || devices[0]
  const reviewedCount = alerts.filter((a) => a.status === 'reviewed').length
  const pairedCount = devices.filter((d) => d.paired).length

  const statusBadge = (status: typeof activeDevice.status) => {
    switch (status) {
      case 'protected':
        return 'bg-[#EDF4ED] text-[#355849]'
      case 'no_coverage':
        return 'bg-[#FBF3E5] text-[#9A6B16]'
      case 'offline':
        return 'bg-[#F1F0E9] text-[#747A72]'
      case 'not_paired':
        return 'bg-[#F9ECE9] text-[#C77D72]'
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-slide-up">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h1 className="text-2xl sm:text-[28px] font-semibold text-[#243D35]">
              {t.dashboard.greeting}
            </h1>
            <p className="text-sm text-[#747A72] mt-1">{t.dashboard.subtitle}</p>
          </div>
          <span className="text-xs text-[#9A9E96]">
            {new Date().toLocaleDateString(language === 'da' ? 'da-DK' : 'en-GB', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
            })}
          </span>
        </div>

        {/* KPI Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-[#E8E7DF] bg-white p-5">
            <div className="flex items-center justify-between text-[#747A72]">
              <span className="text-xs font-medium">{t.dashboard.kpiConnected}</span>
              <Laptop className="h-4 w-4 text-[#355849]" />
            </div>
            <p className="mt-3 text-3xl font-bold text-[#243D35]">{pairedCount}</p>
            <p className="mt-1 text-xs text-[#9A9E96]">{t.dashboard.kpiConnectedDesc}</p>
          </div>

          <div className="rounded-2xl border border-[#E8E7DF] bg-white p-5">
            <div className="flex items-center justify-between text-[#747A72]">
              <span className="text-xs font-medium">{t.dashboard.kpiAlerts}</span>
              <ShieldAlert className="h-4 w-4 text-[#C77D72]" />
            </div>
            <p className="mt-3 text-3xl font-bold text-[#243D35]">{alerts.length}</p>
            <p className="mt-1 text-xs text-[#9A9E96]">{t.dashboard.kpiAlertsDesc}</p>
          </div>

          <div className="rounded-2xl border border-[#E8E7DF] bg-white p-5">
            <div className="flex items-center justify-between text-[#747A72]">
              <span className="text-xs font-medium">{t.dashboard.kpiReviewed}</span>
              <CheckCircle2 className="h-4 w-4 text-[#6E9878]" />
            </div>
            <p className="mt-3 text-3xl font-bold text-[#243D35]">{reviewedCount}</p>
            <p className="mt-1 text-xs text-[#9A9E96]">{t.dashboard.kpiReviewedDesc}</p>
          </div>

          <div className="rounded-2xl border border-[#E8E7DF] bg-white p-5">
            <div className="flex items-center justify-between text-[#747A72]">
              <span className="text-xs font-medium">{t.dashboard.kpiCoverage}</span>
              <ShieldCheck className="h-4 w-4 text-[#355849]" />
            </div>
            <p className="mt-3 text-2xl font-bold text-[#243D35]">
              {t.status[activeDevice.status]}
            </p>
            <p className="mt-1 text-xs text-[#9A9E96]">{t.dashboard.kpiCoverageDesc}</p>
          </div>
        </div>

        {/* Device Status + Recent Activity */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-2xl border border-[#E8E7DF] bg-white p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-[#243D35]">
                {t.dashboard.childDeviceStatus}
              </h2>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${statusBadge(
                  activeDevice.status
                )}`}
              >
                {t.status[activeDevice.status]}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-xs text-[#747A72]">{t.dashboard.childLabel}</p>
                <p className="font-semibold text-[#252B27] mt-0.5">{activeDevice.childName}</p>
              </div>
              <div>
                <p className="text-xs text-[#747A72]">{t.dashboard.deviceLabel}</p>
                <p className="font-semibold text-[#252B27] mt-0.5">{activeDevice.deviceName}</p>
              </div>
              <div>
                <p className="text-xs text-[#747A72]">{t.dashboard.gameLabel}</p>
                <p className="font-semibold text-[#252B27] mt-0.5">{activeDevice.game}</p>
              </div>
              <div>
                <p className="text-xs text-[#747A72]">{t.dashboard.lastActivityLabel}</p>
                <p className="font-medium text-[#252B27] mt-0.5">{activeDevice.lastActivity}</p>
              </div>
              <div>
                <p className="text-xs text-[#747A72]">{t.dashboard.logAccessLabel}</p>
                <p className="font-medium text-[#252B27] mt-0.5">
                  {activeDevice.logAccessible ? t.dashboard.available : t.dashboard.unavailable}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#747A72]">{t.dashboard.lastSyncLabel}</p>
                <p className="font-medium text-[#252B27] mt-0.5">{activeDevice.lastSync}</p>
              </div>
            </div>

            <div className="pt-2 border-t border-[#E8E7DF] flex justify-end">
              <Link
                to="/devices"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#355849] hover:underline"
              >
                {t.dashboard.viewDeviceDetails}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="lg:col-span-5 rounded-2xl border border-[#E8E7DF] bg-white p-6 space-y-4">
            <h2 className="text-base font-semibold text-[#243D35]">
              {t.dashboard.recentActivity}
            </h2>
            <div className="space-y-3">
              {activity.slice(0, 4).map((ev) => (
                <div key={ev.id} className="flex items-start justify-between gap-3 text-xs">
                  <div className="flex items-start gap-2.5">
                    <Clock className="h-3.5 w-3.5 text-[#858F77] mt-0.5 shrink-0" />
                    <span className="text-[#252B27] font-medium">
                      {language === 'da' ? ev.labelDa : ev.labelEn}
                    </span>
                  </div>
                  <span className="text-[#9A9E96] shrink-0">{ev.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Alerts */}
        <div className="rounded-2xl border border-[#E8E7DF] bg-white p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-[#243D35]">
              {t.dashboard.recentAlerts}
            </h2>
            <Link
              to="/alerts"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#355849] hover:underline"
            >
              {t.dashboard.viewAllAlerts}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-[#E8E7DF]">
            {alerts.slice(0, 3).map((alert) => (
              <Link
                key={alert.id}
                to={`/alerts/${alert.id}`}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-3.5 hover:bg-[#F8F7F2] -mx-2 px-2 rounded-xl transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-[#252B27]">
                      {t.alerts.categories[alert.category]}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        alert.severity === 'high'
                          ? 'bg-[#F9ECE9] text-[#C77D72]'
                          : 'bg-[#FBF3E5] text-[#9A6B16]'
                      }`}
                    >
                      {t.alerts.severities[alert.severity]}
                    </span>
                  </div>
                  <p className="text-xs text-[#747A72] line-clamp-1">{alert.shortExcerpt}</p>
                </div>
                <div className="flex items-center gap-3 text-xs shrink-0">
                  <span className="text-[#9A9E96]">{alert.timestamp}</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                      alert.status === 'needs_review'
                        ? 'bg-[#F9ECE9] text-[#C77D72]'
                        : alert.status === 'reviewed'
                        ? 'bg-[#EDF4ED] text-[#355849]'
                        : 'bg-[#F1F0E9] text-[#747A72]'
                    }`}
                  >
                    {t.alerts.statuses[alert.status]}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
