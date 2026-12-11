import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { SkjoldLogo } from '../components/branding/SkjoldLogo'
import { useApp } from '../contexts/AppContext'

export const LoginPage: React.FC = () => {
  const { t } = useApp()
  const navigate = useNavigate()
  const [email, setEmail] = useState('alex.lindqvist@example.dk')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-[#F8F7F2] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl border border-[#E8E7DF] bg-white p-8 shadow-sm space-y-6">
        <div className="flex flex-col items-center text-center space-y-2">
          <Link to="/">
            <SkjoldLogo size="md" />
          </Link>
          <h1 className="text-2xl font-semibold text-[#243D35] pt-2">{t.common.signIn}</h1>
          <p className="text-xs text-[#747A72]">{t.common.prototypeBadge}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#252B27] mb-1.5">
              {t.settings.account.email}
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-[#E8E7DF] bg-[#F8F7F2] px-3.5 py-2.5 text-sm text-[#252B27]"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#243D35] px-4 py-3 text-sm font-semibold text-white hover:bg-[#355849] transition-colors"
          >
            {t.common.exploreDemo}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="text-center">
          <Link to="/" className="text-xs font-medium text-[#747A72] hover:text-[#243D35]">
            {t.common.backToSite}
          </Link>
        </div>
      </div>
    </div>
  )
}
