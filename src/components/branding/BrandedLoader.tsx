import React, { useEffect, useState } from 'react'
import { SkjoldLogo } from './SkjoldLogo'
import { useApp } from '../../contexts/AppContext'

interface BrandedLoaderProps {
  onComplete: () => void
  durationMs?: number
}

export const BrandedLoader: React.FC<BrandedLoaderProps> = ({
  onComplete,
  durationMs = 1500,
}) => {
  const { t } = useApp()
  const [fading, setFading] = useState(false)

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), durationMs - 250)
    const doneTimer = setTimeout(onComplete, durationMs)
    return () => {
      clearTimeout(fadeTimer)
      clearTimeout(doneTimer)
    }
  }, [durationMs, onComplete])

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F8F7F2] transition-opacity duration-300 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-col items-center gap-5 px-6 text-center">
        <SkjoldLogo size="lg" animate showWordmark />
        <div className="w-48 h-1 rounded-full bg-[#E8E7DF] overflow-hidden">
          <div className="h-full w-full bg-[#A9B9A5] animate-progress-bar rounded-full" />
        </div>
        <p className="text-sm text-[#747A72] tracking-wide animate-fade-slide-up">
          {t.common.loadingText}
        </p>
      </div>
    </div>
  )
}
