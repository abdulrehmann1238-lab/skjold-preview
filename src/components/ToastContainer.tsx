import React from 'react'
import { CheckCircle2 } from 'lucide-react'
import { useApp } from '../contexts/AppContext'

export const ToastContainer: React.FC = () => {
  const { toasts } = useApp()
  if (toasts.length === 0) return null

  return (
    <div
      className="fixed top-4 right-4 z-50 flex flex-col gap-2"
      aria-live="polite"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="flex items-center gap-2.5 rounded-xl border border-[#DCDDD2] bg-[#243D35] px-4 py-2.5 text-sm font-medium text-[#F8F7F2] shadow-md animate-fade-slide-up"
        >
          <CheckCircle2 className="h-4 w-4 text-[#A9B9A5]" />
          <span>{toast.text}</span>
        </div>
      ))}
    </div>
  )
}
