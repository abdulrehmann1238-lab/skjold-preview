import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Search } from 'lucide-react'
import { DashboardLayout } from '../components/layout/DashboardLayout'
import { useApp } from '../contexts/AppContext'
import { type AlertCategory, type AlertSeverity } from '../data/mockAlerts'

export const AlertsPage: React.FC = () => {
  const { t, alerts } = useApp()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<AlertCategory | 'all'>('all')
  const [severity, setSeverity] = useState<AlertSeverity | 'all'>('all')
  const [unreviewedOnly, setUnreviewedOnly] = useState(false)

  const filtered = useMemo(() => {
    return alerts.filter((a) => {
      if (category !== 'all' && a.category !== category) return false
      if (severity !== 'all' && a.severity !== severity) return false
      if (unreviewedOnly && a.status !== 'needs_review') return false
      if (search.trim()) {
        const q = search.toLowerCase()
        const match =
          a.id.toLowerCase().includes(q) ||
          a.childName.toLowerCase().includes(q) ||
          a.shortExcerpt.toLowerCase().includes(q)
        if (!match) return false
      }
      return true
    })
  }, [alerts, category, severity, unreviewedOnly, search])

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-slide-up">
        <div>
          <h1 className="text-2xl sm:text-[28px] font-semibold text-[#243D35]">
            {t.alerts.title}
          </h1>
          <p className="text-sm text-[#747A72] mt-1">{t.alerts.subtitle}</p>
        </div>

        {/* Filters */}
        <div className="rounded-2xl border border-[#E8E7DF] bg-white p-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-[#9A9E96]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.alerts.searchPlaceholder}
              className="w-full rounded-xl border border-[#E8E7DF] bg-[#F8F7F2] pl-9 pr-3 py-2 text-sm text-[#252B27]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as AlertCategory | 'all')}
              className="rounded-xl border border-[#E8E7DF] bg-[#F8F7F2] px-3 py-2 text-xs font-medium text-[#252B27]"
            >
              <option value="all">{t.alerts.allCategories}</option>
              <option value="secrecy">{t.alerts.categories.secrecy}</option>
              <option value="pressure">{t.alerts.categories.pressure}</option>
              <option value="manipulation">{t.alerts.categories.manipulation}</option>
              <option value="threats">{t.alerts.categories.threats}</option>
            </select>

            <select
              value={severity}
              onChange={(e) => setSeverity(e.target.value as AlertSeverity | 'all')}
              className="rounded-xl border border-[#E8E7DF] bg-[#F8F7F2] px-3 py-2 text-xs font-medium text-[#252B27]"
            >
              <option value="all">{t.alerts.allSeverities}</option>
              <option value="high">{t.alerts.severities.high}</option>
              <option value="medium">{t.alerts.severities.medium}</option>
              <option value="low">{t.alerts.severities.low}</option>
            </select>

            <label className="inline-flex items-center gap-2 rounded-xl border border-[#E8E7DF] bg-[#F8F7F2] px-3 py-2 text-xs font-medium text-[#252B27] cursor-pointer">
              <input
                type="checkbox"
                checked={unreviewedOnly}
                onChange={(e) => setUnreviewedOnly(e.target.checked)}
                className="accent-[#243D35]"
              />
              {t.alerts.unreviewedOnly}
            </label>
          </div>
        </div>

        {/* Alerts List */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-[#E8E7DF] bg-white p-10 text-center text-sm text-[#747A72]">
            {t.alerts.noResults}
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((alert) => (
              <Link
                key={alert.id}
                to={`/alerts/${alert.id}`}
                className="block rounded-2xl border border-[#E8E7DF] bg-white p-5 hover:border-[#DCDDD2] hover:shadow-xs transition-all"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-mono text-[#747A72]">{alert.id}</span>
                      <span className="text-sm font-semibold text-[#243D35]">
                        {t.alerts.categories[alert.category]}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                          alert.severity === 'high'
                            ? 'bg-[#F9ECE9] text-[#C77D72]'
                            : 'bg-[#FBF3E5] text-[#9A6B16]'
                        }`}
                      >
                        {t.alerts.severities[alert.severity]}
                      </span>
                    </div>
                    <p className="text-sm text-[#252B27]">{alert.shortExcerpt}</p>
                    <p className="text-xs text-[#9A9E96]">
                      {alert.childName} · {alert.deviceName} · {alert.timestamp}
                    </p>
                  </div>

                  <span
                    className={`self-start sm:self-center rounded-full px-3 py-1 text-xs font-medium shrink-0 ${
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
        )}
      </div>
    </DashboardLayout>
  )
}
