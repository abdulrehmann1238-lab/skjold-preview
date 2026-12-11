import React, { useState } from 'react'
import { Laptop, Plus, Copy, Check, RefreshCw, ShieldAlert, ShieldCheck } from 'lucide-react'
import { DashboardLayout } from '../components/layout/DashboardLayout'
import { useApp } from '../contexts/AppContext'

export const DevicesPage: React.FC = () => {
  const { t, devices, pairingCode, generatePairingCode, setDeviceStatus, showToast } = useApp()
  const [pairingOpen, setPairingOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard?.writeText(pairingCode)
    setCopied(true)
    showToast(t.common.copied)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-slide-up">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-[28px] font-semibold text-[#243D35]">
              {t.devices.title}
            </h1>
            <p className="text-sm text-[#747A72] mt-1">{t.devices.subtitle}</p>
          </div>
          <button
            onClick={() => setPairingOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#243D35] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#355849] transition-colors self-start"
          >
            <Plus className="h-4 w-4" />
            {t.devices.addDevice}
          </button>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {devices.map((device) => (
            <div
              key={device.id}
              className="rounded-2xl border border-[#E8E7DF] bg-white p-6 space-y-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F1F0E9] text-[#243D35]">
                    <Laptop className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-semibold text-[#243D35]">
                      {device.childName} · {device.deviceName}
                    </h2>
                    <p className="text-xs text-[#747A72]">
                      {device.os} · {device.game}
                    </p>
                  </div>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    device.status === 'protected'
                      ? 'bg-[#EDF4ED] text-[#355849]'
                      : device.status === 'no_coverage'
                      ? 'bg-[#FBF3E5] text-[#9A6B16]'
                      : 'bg-[#F1F0E9] text-[#747A72]'
                  }`}
                >
                  {t.status[device.status]}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs border-t border-[#E8E7DF] pt-4">
                <div>
                  <span className="text-[#747A72]">{t.dashboard.logAccessLabel}</span>
                  <p className="font-semibold text-[#252B27] mt-0.5">
                    {device.logAccessible ? t.dashboard.available : t.dashboard.unavailable}
                  </p>
                </div>
                <div>
                  <span className="text-[#747A72]">{t.dashboard.lastSyncLabel}</span>
                  <p className="font-semibold text-[#252B27] mt-0.5">{device.lastSync}</p>
                </div>
                <div>
                  <span className="text-[#747A72]">{t.devices.installedVersion}</span>
                  <p className="font-semibold text-[#252B27] mt-0.5">{device.version}</p>
                </div>
                <div>
                  <span className="text-[#747A72]">{t.devices.pairingStatus}</span>
                  <p className="font-semibold text-[#252B27] mt-0.5">{t.devices.paired}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-[#E8E7DF]">
                <button
                  onClick={() => setDeviceStatus(device.id, 'no_coverage')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8E7DF] bg-[#F8F7F2] px-3 py-1.5 text-xs font-medium text-[#252B27] hover:bg-[#F1F0E9]"
                >
                  <ShieldAlert className="h-3.5 w-3.5 text-[#E5B96C]" />
                  {t.devices.simulateDisconnect}
                </button>
                <button
                  onClick={() => setDeviceStatus(device.id, 'protected')}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8E7DF] bg-[#F8F7F2] px-3 py-1.5 text-xs font-medium text-[#252B27] hover:bg-[#EDF4ED]"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-[#6E9878]" />
                  {t.devices.simulateRestore}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pairing Modal */}
      {pairingOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#252B27]/40 p-4">
          <div className="w-full max-w-md rounded-2xl border border-[#E8E7DF] bg-white p-6 space-y-5 shadow-xl animate-fade-slide-up">
            <h3 className="text-lg font-semibold text-[#243D35]">{t.devices.pairingTitle}</h3>
            <p className="text-xs text-[#747A72]">{t.devices.pairingStep1}</p>

            <div className="flex items-center justify-between rounded-xl border border-[#DCDDD2] bg-[#F8F7F2] px-4 py-3">
              <span className="font-mono text-xl font-bold tracking-widest text-[#243D35]">
                {pairingCode}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={handleCopy}
                  className="rounded-lg p-2 text-[#355849] hover:bg-[#E8E7DF]/60"
                  aria-label={t.common.copy}
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </button>
                <button
                  onClick={generatePairingCode}
                  className="rounded-lg p-2 text-[#747A72] hover:bg-[#E8E7DF]/60"
                  aria-label={t.devices.generateNewCode}
                >
                  <RefreshCw className="h-4 w-4" />
                </button>
              </div>
            </div>

            <p className="text-xs text-[#747A72]">{t.devices.pairingStep2}</p>

            <div className="flex justify-end">
              <button
                onClick={() => setPairingOpen(false)}
                className="rounded-xl bg-[#243D35] px-4 py-2 text-xs font-semibold text-white"
              >
                {t.common.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  )
}
