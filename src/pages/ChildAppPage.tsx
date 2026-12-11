import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ShieldCheck,
  ShieldAlert,
  WifiOff,
  HelpCircle,
  Phone,
  ArrowLeft,
  RefreshCw,
} from 'lucide-react'
import { SkjoldLogo } from '../components/branding/SkjoldLogo'
import { useApp } from '../contexts/AppContext'
import { type DeviceStatus } from '../data/mockDevices'

export const ChildAppPage: React.FC = () => {
  const { t, devices, setDeviceStatus, pairingCode, language, setLanguage } = useApp()
  const primaryDevice = devices[0]
  const [inputCode, setInputCode] = useState(pairingCode)
  const [helpOpen, setHelpOpen] = useState(false)

  const handlePair = (e: React.FormEvent) => {
    e.preventDefault()
    if (inputCode.trim()) {
      setDeviceStatus(primaryDevice.id, 'protected')
    }
  }

  const status = primaryDevice.status

  return (
    <div className="min-h-screen bg-[#F1F0E9] flex flex-col items-center justify-center p-4">
      {/* Top Bar */}
      <div className="w-full max-w-md mb-3 flex items-center justify-between text-xs text-[#747A72]">
        <Link to="/dashboard" className="inline-flex items-center gap-1 hover:text-[#243D35]">
          <ArrowLeft className="h-3.5 w-3.5" />
          {t.nav.overview}
        </Link>
        <button
          onClick={() => setLanguage(language === 'en' ? 'da' : 'en')}
          className="rounded-lg border border-[#DCDDD2] bg-white px-2.5 py-1 font-medium text-[#252B27]"
        >
          {language.toUpperCase()}
        </button>
      </div>

      {/* Simulated Windows Desktop Window */}
      <div className="w-full max-w-md rounded-2xl border border-[#DCDDD2] bg-white shadow-lg overflow-hidden">
        {/* Window Titlebar */}
        <div className="flex items-center justify-between bg-[#F8F7F2] px-4 py-2.5 border-b border-[#E8E7DF]">
          <span className="text-[11px] font-medium text-[#747A72]">
            {t.childApp.windowTitle}
          </span>
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#DCDDD2]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#DCDDD2]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#C77D72]/70" />
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex justify-center">
            <SkjoldLogo size="md" />
          </div>

          {status === 'not_paired' && (
            <form onSubmit={handlePair} className="space-y-4 text-center">
              <h1 className="text-xl font-semibold text-[#243D35]">
                {t.childApp.pairingTitle}
              </h1>
              <p className="text-xs text-[#747A72]">{t.childApp.pairingDesc}</p>
              <input
                type="text"
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value)}
                placeholder={t.childApp.pairingPlaceholder}
                className="w-full rounded-xl border border-[#DCDDD2] bg-[#F8F7F2] px-4 py-3 text-center font-mono text-base font-semibold tracking-widest text-[#243D35]"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-[#243D35] py-3 text-sm font-semibold text-white hover:bg-[#355849]"
              >
                {t.childApp.connectBtn}
              </button>
              <p className="text-[11px] text-[#9A9E96]">{t.childApp.privacyNote}</p>
            </form>
          )}

          {status === 'protected' && (
            <div className="space-y-4 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EDF4ED] text-[#355849]">
                <ShieldCheck className="h-7 w-7" />
              </div>
              <h1 className="text-xl font-semibold text-[#243D35]">
                {t.childApp.connectedTitle}
              </h1>
              <div className="rounded-xl bg-[#F8F7F2] border border-[#E8E7DF] p-4 space-y-2 text-xs text-left">
                <div className="flex justify-between">
                  <span className="text-[#747A72]">{t.dashboard.statusLabel}</span>
                  <span className="font-semibold text-[#355849]">
                    {t.childApp.protectionActive}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#747A72]">{t.dashboard.gameLabel}</span>
                  <span className="font-medium text-[#252B27]">{t.childApp.minecraftReady}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#747A72]">{t.dashboard.logAccessLabel}</span>
                  <span className="font-medium text-[#252B27]">{t.childApp.logAvailable}</span>
                </div>
              </div>
            </div>
          )}

          {status === 'no_coverage' && (
            <div className="space-y-4 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FBF3E5] text-[#9A6B16]">
                <ShieldAlert className="h-7 w-7" />
              </div>
              <h1 className="text-xl font-semibold text-[#243D35]">
                {t.childApp.noCoverageTitle}
              </h1>
              <p className="text-xs text-[#747A72] leading-relaxed">
                {t.childApp.noCoverageDesc}
              </p>
              <button
                onClick={() => setDeviceStatus(primaryDevice.id, 'protected')}
                className="inline-flex items-center justify-center gap-2 w-full rounded-xl bg-[#243D35] py-2.5 text-xs font-semibold text-white hover:bg-[#355849]"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                {t.childApp.checkConnection}
              </button>
            </div>
          )}

          {status === 'offline' && (
            <div className="space-y-4 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F1F0E9] text-[#747A72]">
                <WifiOff className="h-7 w-7" />
              </div>
              <h1 className="text-xl font-semibold text-[#243D35]">
                {t.childApp.offlineTitle}
              </h1>
              <p className="text-xs text-[#747A72]">{t.childApp.offlineDesc}</p>
            </div>
          )}

          {/* Help Button */}
          <div className="pt-2 border-t border-[#E8E7DF]">
            <button
              onClick={() => setHelpOpen(true)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#355849]/30 bg-[#EDF4ED]/70 py-3 text-sm font-semibold text-[#243D35] hover:bg-[#EDF4ED] transition-colors"
            >
              <HelpCircle className="h-4 w-4 text-[#355849]" />
              {t.childApp.helpButton}
            </button>
          </div>
        </div>

        {/* Discreet Developer State Simulator */}
        <div className="border-t border-[#E8E7DF] bg-[#F8F7F2] px-4 py-3">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#9A9E96] mb-2">
            {t.childApp.devControls}
          </p>
          <div className="grid grid-cols-4 gap-1.5">
            {(['protected', 'no_coverage', 'offline', 'not_paired'] as DeviceStatus[]).map((st) => (
              <button
                key={st}
                onClick={() => setDeviceStatus(primaryDevice.id, st)}
                className={`rounded-lg px-2 py-1 text-[10px] font-medium transition-colors ${
                  status === st
                    ? 'bg-[#243D35] text-white'
                    : 'bg-white border border-[#E8E7DF] text-[#747A72]'
                }`}
              >
                {t.status[st]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Help Modal */}
      {helpOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#252B27]/40 p-4">
          <div className="w-full max-w-sm rounded-2xl border border-[#E8E7DF] bg-white p-6 space-y-4 shadow-xl animate-fade-slide-up text-center">
            <h2 className="text-lg font-semibold text-[#243D35]">{t.childApp.helpModalTitle}</h2>
            <p className="text-xs text-[#747A72] leading-relaxed">{t.childApp.helpModalDesc}</p>
            <div className="space-y-2 pt-1">
              <a
                href="tel:116111"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#243D35] py-2.5 text-xs font-semibold text-white"
              >
                <Phone className="h-3.5 w-3.5" />
                {t.common.helplineLabel}
              </a>
              <button
                onClick={() => setHelpOpen(false)}
                className="w-full rounded-xl border border-[#E8E7DF] py-2.5 text-xs font-medium text-[#252B27]"
              >
                {t.childApp.goBack}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
