import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, Flag, Phone, ShieldAlert } from 'lucide-react'
import { DashboardLayout } from '../components/layout/DashboardLayout'
import { useApp } from '../contexts/AppContext'

export const AlertDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const { t, language, alerts, updateAlertStatus, showToast } = useApp()
  const [falseAlarmOpen, setFalseAlarmOpen] = useState(false)
  const [note, setNote] = useState('')

  const alert = alerts.find((a) => a.id === id) || alerts[0]

  const handleMarkReviewed = () => {
    updateAlertStatus(alert.id, 'reviewed')
    showToast(t.alerts.detail.toastReviewed)
  }

  const handleConfirmFalseAlarm = (e: React.FormEvent) => {
    e.preventDefault()
    updateAlertStatus(alert.id, 'false_alarm', note)
    setFalseAlarmOpen(false)
    setNote('')
    showToast(t.alerts.detail.toastFalseAlarm)
  }

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-slide-up max-w-4xl">
        <Link
          to="/alerts"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#355849] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {t.alerts.detail.backToAlerts}
        </Link>

        {/* Header Card */}
        <div className="rounded-2xl border border-[#E8E7DF] bg-white p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-[#747A72]">
                  {t.alerts.detail.alertId}: {alert.id}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    alert.severity === 'high'
                      ? 'bg-[#F9ECE9] text-[#C77D72]'
                      : 'bg-[#FBF3E5] text-[#9A6B16]'
                  }`}
                >
                  {t.alerts.severities[alert.severity]}
                </span>
              </div>
              <h1 className="text-2xl font-semibold text-[#243D35]">
                {t.alerts.categories[alert.category]}
              </h1>
            </div>

            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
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

          <div className="flex flex-wrap gap-4 text-xs text-[#747A72] pt-2 border-t border-[#E8E7DF]">
            <span>
              {t.dashboard.childLabel}: <strong className="text-[#252B27]">{alert.childName}</strong>
            </span>
            <span>
              {t.dashboard.deviceLabel}: <strong className="text-[#252B27]">{alert.deviceName}</strong>
            </span>
            <span>
              {t.dashboard.gameLabel}: <strong className="text-[#252B27]">{alert.game}</strong>
            </span>
            <span>{alert.timestamp}</span>
          </div>
        </div>

        {/* Synthetic Conversation */}
        <div className="rounded-2xl border border-[#E8E7DF] bg-white p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-[#243D35]">
              {t.alerts.detail.flaggedExcerpt}
            </h2>
            <span className="rounded-full bg-[#F1F0E9] px-3 py-1 text-[11px] font-medium text-[#747A72]">
              {t.alerts.detail.syntheticDisclaimer}
            </span>
          </div>

          <div className="space-y-2 rounded-xl bg-[#F8F7F2] p-4 border border-[#E8E7DF]">
            {alert.conversation.map((line, i) => (
              <div
                key={i}
                className={`rounded-lg px-3 py-2 text-sm ${
                  line.flagged
                    ? 'bg-[#F9ECE9] border border-[#C77D72]/30 text-[#252B27]'
                    : 'text-[#747A72]'
                }`}
              >
                <span className="font-semibold text-[#243D35] mr-2">{line.sender}:</span>
                <span>“{line.text}”</span>
              </div>
            ))}
          </div>

          <div className="space-y-1.5 pt-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#747A72]">
              {t.alerts.detail.classificationReasoning}
            </h3>
            <p className="text-sm text-[#252B27] leading-relaxed">
              {language === 'da' ? alert.reasoning.da : alert.reasoning.en}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-3 border-t border-[#E8E7DF]">
            <button
              onClick={handleMarkReviewed}
              className="inline-flex items-center gap-2 rounded-xl bg-[#243D35] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#355849] transition-colors"
            >
              <CheckCircle2 className="h-4 w-4" />
              {t.alerts.detail.markReviewed}
            </button>
            <button
              onClick={() => setFalseAlarmOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-[#DCDDD2] bg-white px-4 py-2.5 text-xs font-semibold text-[#252B27] hover:bg-[#F1F0E9] transition-colors"
            >
              <Flag className="h-4 w-4" />
              {t.alerts.detail.markFalseAlarm}
            </button>
          </div>
        </div>

        {/* Safety Guidance */}
        <div className="rounded-2xl border border-[#E8E7DF] bg-[#F1F0E9]/70 p-6 space-y-4">
          <div className="flex items-center gap-2 text-[#243D35]">
            <ShieldAlert className="h-5 w-5 text-[#355849]" />
            <h2 className="text-base font-semibold">{t.alerts.detail.guidanceTitle}</h2>
          </div>
          <ul className="space-y-2 text-sm text-[#252B27] list-disc pl-5">
            {t.alerts.detail.guidancePoints.map((pt, i) => (
              <li key={i}>{pt}</li>
            ))}
          </ul>
          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#DCDDD2]">
            <p className="text-xs text-[#747A72]">{t.alerts.detail.guidanceNote}</p>
            <a
              href="tel:116111"
              className="inline-flex items-center gap-2 rounded-xl bg-white border border-[#DCDDD2] px-4 py-2 text-xs font-semibold text-[#243D35] hover:bg-[#F8F7F2] shrink-0"
            >
              <Phone className="h-3.5 w-3.5 text-[#355849]" />
              {t.common.helplineLabel}
            </a>
          </div>
        </div>
      </div>

      {/* False Alarm Modal */}
      {falseAlarmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#252B27]/40 p-4">
          <div className="w-full max-w-md rounded-2xl border border-[#E8E7DF] bg-white p-6 space-y-4 shadow-xl animate-fade-slide-up">
            <h3 className="text-lg font-semibold text-[#243D35]">
              {t.alerts.detail.falseAlarmModalTitle}
            </h3>
            <p className="text-xs text-[#747A72]">{t.alerts.detail.falseAlarmModalDesc}</p>
            <form onSubmit={handleConfirmFalseAlarm} className="space-y-4">
              <textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={t.alerts.detail.falseAlarmPlaceholder}
                className="w-full rounded-xl border border-[#E8E7DF] bg-[#F8F7F2] p-3 text-sm text-[#252B27]"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setFalseAlarmOpen(false)}
                  className="rounded-xl px-4 py-2 text-xs font-medium text-[#747A72] hover:bg-[#F1F0E9]"
                >
                  {t.common.cancel}
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#243D35] px-4 py-2 text-xs font-semibold text-white hover:bg-[#355849]"
                >
                  {t.alerts.detail.confirmFalseAlarm}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}
