import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  SlidersHorizontal,
  BellRing,
  ShieldAlert,
  ShieldCheck,
  WifiOff,
  Languages,
  Monitor,
  ChevronUp,
  ChevronDown,
} from 'lucide-react'
import { useApp } from '../contexts/AppContext'

export const DemoControls: React.FC = () => {
  const {
    t,
    language,
    setLanguage,
    simulateNewAlert,
    setDeviceStatus,
    devices,
    showToast,
  } = useApp()
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const primaryDeviceId = devices[0]?.id || 'dev-1'

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
      {open && (
        <div className="w-64 rounded-2xl border border-[#E8E7DF] bg-white p-3 shadow-lg animate-fade-slide-up">
          <div className="mb-2 flex items-center justify-between border-b border-[#E8E7DF] pb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#747A72]">
              {t.demoControls.title}
            </span>
            <span className="rounded-full bg-[#F1F0E9] px-2 py-0.5 text-[10px] font-medium text-[#355849]">
              Demo
            </span>
          </div>
          <div className="flex flex-col gap-1.5">
            <button
              onClick={simulateNewAlert}
              className="flex items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-medium text-[#252B27] hover:bg-[#F1F0E9] transition-colors"
            >
              <BellRing className="h-3.5 w-3.5 text-[#C77D72]" />
              {t.demoControls.simulateAlert}
            </button>
            <button
              onClick={() => {
                setDeviceStatus(primaryDeviceId, 'no_coverage')
                showToast(
                  language === 'da'
                    ? 'Enhedsstatus: Ingen dækning'
                    : 'Device status: No coverage'
                )
              }}
              className="flex items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-medium text-[#252B27] hover:bg-[#F1F0E9] transition-colors"
            >
              <ShieldAlert className="h-3.5 w-3.5 text-[#E5B96C]" />
              {t.demoControls.simulateNoCoverage}
            </button>
            <button
              onClick={() => {
                setDeviceStatus(primaryDeviceId, 'protected')
                showToast(
                  language === 'da'
                    ? 'Enhedsstatus: Beskyttet'
                    : 'Device status: Protected'
                )
              }}
              className="flex items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-medium text-[#252B27] hover:bg-[#F1F0E9] transition-colors"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-[#6E9878]" />
              {t.demoControls.restoreProtection}
            </button>
            <button
              onClick={() => {
                setDeviceStatus(primaryDeviceId, 'offline')
                showToast(
                  language === 'da' ? 'Enhedsstatus: Offline' : 'Device status: Offline'
                )
              }}
              className="flex items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-medium text-[#252B27] hover:bg-[#F1F0E9] transition-colors"
            >
              <WifiOff className="h-3.5 w-3.5 text-[#747A72]" />
              {t.demoControls.simulateOffline}
            </button>
            <button
              onClick={() => setLanguage(language === 'en' ? 'da' : 'en')}
              className="flex items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-medium text-[#252B27] hover:bg-[#F1F0E9] transition-colors"
            >
              <Languages className="h-3.5 w-3.5 text-[#355849]" />
              {t.demoControls.switchLanguage} ({language.toUpperCase()})
            </button>
            <button
              onClick={() => {
                setOpen(false)
                navigate('/child-app')
              }}
              className="flex items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-medium text-[#355849] bg-[#EDF4ED]/70 hover:bg-[#EDF4ED] transition-colors"
            >
              <Monitor className="h-3.5 w-3.5" />
              {t.demoControls.openChildApp}
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full border border-[#DCDDD2] bg-[#243D35] px-3.5 py-2 text-xs font-medium text-[#F8F7F2] shadow-md hover:bg-[#355849] transition-colors"
        aria-expanded={open}
      >
        <SlidersHorizontal className="h-3.5 w-3.5" />
        <span>{t.demoControls.title}</span>
        {open ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronUp className="h-3.5 w-3.5" />}
      </button>
    </div>
  )
}
