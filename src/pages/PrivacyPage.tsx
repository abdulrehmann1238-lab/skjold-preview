import React from 'react'
import { Lock } from 'lucide-react'
import { DashboardLayout } from '../components/layout/DashboardLayout'
import { useApp } from '../contexts/AppContext'
import { initialAccessHistory } from '../data/mockUsers'

export const PrivacyPage: React.FC = () => {
  const { t, language } = useApp()

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-slide-up max-w-4xl">
        <div>
          <h1 className="text-2xl sm:text-[28px] font-semibold text-[#243D35]">
            {t.privacyPage.title}
          </h1>
          <p className="text-sm text-[#747A72] mt-1">{t.privacyPage.subtitle}</p>
        </div>

        {/* Data Lifecycle */}
        <div className="rounded-2xl border border-[#E8E7DF] bg-white p-6 space-y-4">
          <div className="flex items-center gap-2 text-[#243D35]">
            <Lock className="h-4 w-4 text-[#355849]" />
            <h2 className="text-base font-semibold">{t.privacyPage.lifecycleTitle}</h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#243D35]">
            {t.privacyPage.lifecycleSteps.map((step, idx) => (
              <React.Fragment key={idx}>
                <span className="rounded-xl bg-[#F8F7F2] px-3 py-2 border border-[#E8E7DF]">
                  {step}
                </span>
                {idx < t.privacyPage.lifecycleSteps.length - 1 && (
                  <span className="text-[#858F77]">→</span>
                )}
              </React.Fragment>
            ))}
          </div>

          <p className="rounded-xl bg-[#FBF3E5] px-4 py-2.5 text-xs font-medium text-[#747A72]">
            {t.privacyPage.retentionNotice}
          </p>
        </div>

        {/* Access History */}
        <div className="rounded-2xl border border-[#E8E7DF] bg-white p-6 space-y-4">
          <h2 className="text-base font-semibold text-[#243D35]">
            {t.privacyPage.accessHistoryTitle}
          </h2>
          <div className="divide-y divide-[#E8E7DF]">
            {initialAccessHistory.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 py-3 text-xs"
              >
                <span className="font-medium text-[#252B27]">
                  {language === 'da' ? item.actionDa : item.actionEn}
                </span>
                <span className="text-[#9A9E96]">
                  {item.actor} · {item.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
