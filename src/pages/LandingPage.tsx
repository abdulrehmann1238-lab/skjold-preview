import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ShieldCheck,
  Lock,
  Bell,
  HeartHandshake,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Laptop,
  CheckCircle2,
  Sparkles,
} from 'lucide-react'
import { SkjoldLogo } from '../components/branding/SkjoldLogo'
import { useApp } from '../contexts/AppContext'

export const LandingPage: React.FC = () => {
  const { t, language, setLanguage } = useApp()
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)
  const [activeTab, setActiveTab] = useState<'dashboard' | 'alerts' | 'child'>('dashboard')
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="min-h-screen bg-[#F8F7F2] text-[#252B27]">
      {/* Sticky Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-200 ${
          scrolled
            ? 'bg-[#F8F7F2]/95 backdrop-blur-sm border-b border-[#E8E7DF]'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4 sm:px-6">
          <Link to="/" aria-label="SKJOLD Home">
            <SkjoldLogo size="md" />
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#747A72]">
            <a href="#how-it-works" className="hover:text-[#243D35] transition-colors">
              {t.nav.howItWorks}
            </a>
            <a href="#features" className="hover:text-[#243D35] transition-colors">
              {t.nav.features}
            </a>
            <a href="#privacy" className="hover:text-[#243D35] transition-colors">
              {t.nav.privacy}
            </a>
            <a href="#faq" className="hover:text-[#243D35] transition-colors">
              {t.nav.faq}
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <div className="inline-flex rounded-lg border border-[#E8E7DF] bg-white p-0.5 text-xs">
              <button
                onClick={() => setLanguage('en')}
                className={`px-2 py-1 rounded-md font-medium transition-colors ${
                  language === 'en' ? 'bg-[#243D35] text-white' : 'text-[#747A72]'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('da')}
                className={`px-2 py-1 rounded-md font-medium transition-colors ${
                  language === 'da' ? 'bg-[#243D35] text-white' : 'text-[#747A72]'
                }`}
              >
                DA
              </button>
            </div>
            <Link
              to="/login"
              className="rounded-xl px-3.5 py-2 text-sm font-medium text-[#252B27] hover:bg-[#F1F0E9] transition-colors"
            >
              {t.common.signIn}
            </Link>
            <button
              onClick={() => navigate('/dashboard')}
              className="rounded-xl bg-[#243D35] px-4 py-2 text-sm font-medium text-[#F8F7F2] hover:bg-[#355849] transition-colors"
            >
              {t.common.exploreDemo}
            </button>
          </div>

          <button
            onClick={() => setMobileMenu((v) => !v)}
            className="md:hidden rounded-lg p-2 text-[#252B27]"
            aria-label="Toggle menu"
          >
            {mobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenu && (
          <div className="md:hidden border-b border-[#E8E7DF] bg-[#F8F7F2] px-4 py-4 space-y-3">
            <div className="flex flex-col space-y-2 text-sm font-medium text-[#252B27]">
              <a href="#how-it-works" onClick={() => setMobileMenu(false)} className="py-1">
                {t.nav.howItWorks}
              </a>
              <a href="#features" onClick={() => setMobileMenu(false)} className="py-1">
                {t.nav.features}
              </a>
              <a href="#privacy" onClick={() => setMobileMenu(false)} className="py-1">
                {t.nav.privacy}
              </a>
              <a href="#faq" onClick={() => setMobileMenu(false)} className="py-1">
                {t.nav.faq}
              </a>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-[#E8E7DF]">
              <div className="inline-flex rounded-lg border border-[#E8E7DF] bg-white p-0.5 text-xs">
                <button
                  onClick={() => setLanguage('en')}
                  className={`px-2.5 py-1 rounded-md font-medium ${
                    language === 'en' ? 'bg-[#243D35] text-white' : 'text-[#747A72]'
                  }`}
                >
                  EN
                </button>
                <button
                  onClick={() => setLanguage('da')}
                  className={`px-2.5 py-1 rounded-md font-medium ${
                    language === 'da' ? 'bg-[#243D35] text-white' : 'text-[#747A72]'
                  }`}
                >
                  DA
                </button>
              </div>
              <button
                onClick={() => navigate('/dashboard')}
                className="rounded-xl bg-[#243D35] px-4 py-2 text-sm font-medium text-white"
              >
                {t.common.exploreDemo}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#DCDDD2] bg-[#F1F0E9] px-3 py-1 text-[11px] font-semibold tracking-[0.12em] text-[#355849]">
                {t.landing.eyebrow}
              </div>

              <h1
                className="text-4xl sm:text-5xl lg:text-[64px] leading-[1.06] tracking-tight text-[#243D35]"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                {t.landing.heroTitle}
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#747A72] max-w-xl">
                {t.landing.heroSubtitle}
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  onClick={() => navigate('/dashboard')}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#243D35] px-6 py-3.5 text-sm font-semibold text-[#F8F7F2] hover:bg-[#355849] transition-colors"
                >
                  {t.landing.primaryCta}
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center justify-center rounded-xl border border-[#DCDDD2] bg-white px-6 py-3.5 text-sm font-semibold text-[#252B27] hover:bg-[#F1F0E9] transition-colors"
                >
                  {t.landing.secondaryCta}
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs font-medium text-[#747A72]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#355849]" />
                  {t.landing.trust1}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#355849]" />
                  {t.landing.trust2}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#355849]" />
                  {t.landing.trust3}
                </span>
              </div>
            </div>

            {/* Right Interactive Product Scene */}
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl border border-[#E8E7DF] bg-[#F1F0E9] p-5 sm:p-7 overflow-hidden shadow-sm">
                {/* Atmospheric Block-World SVG Backdrop */}
                <svg
                  className="absolute inset-0 h-full w-full opacity-45 pointer-events-none"
                  viewBox="0 0 600 420"
                  fill="none"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                >
                  <rect width="600" height="420" fill="#F1F0E9" />
                  <g className="animate-cloud-slow">
                    <rect x="60" y="46" width="84" height="22" rx="4" fill="#FFFFFF" />
                    <rect x="85" y="34" width="44" height="16" rx="4" fill="#FFFFFF" />
                    <rect x="380" y="64" width="110" height="24" rx="4" fill="#FFFFFF" />
                    <rect x="410" y="50" width="54" height="18" rx="4" fill="#FFFFFF" />
                  </g>
                  {/* Distant block hills */}
                  <path
                    d="M0 320H80V280H160V240H260V290H340V250H440V300H520V265H600V420H0V320Z"
                    fill="#A9B9A5"
                    fillOpacity="0.35"
                  />
                  <path
                    d="M0 350H120V315H220V335H340V305H460V340H600V420H0V350Z"
                    fill="#355849"
                    fillOpacity="0.16"
                  />
                </svg>

                {/* Floating Parent Dashboard Card */}
                <div className="relative z-10 space-y-3.5">
                  <div className="rounded-2xl border border-[#E8E7DF] bg-white p-4 shadow-sm">
                    <div className="flex items-center justify-between border-b border-[#E8E7DF] pb-3">
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#6E9878]" />
                        <span className="text-xs font-semibold text-[#243D35]">
                          Oliver · Windows PC
                        </span>
                      </div>
                      <span className="rounded-full bg-[#EDF4ED] px-2.5 py-0.5 text-[11px] font-medium text-[#355849]">
                        {t.status.protected}
                      </span>
                    </div>
                    <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                      <div className="rounded-xl bg-[#F8F7F2] p-2.5">
                        <p className="text-[11px] text-[#747A72]">{t.dashboard.gameLabel}</p>
                        <p className="text-xs font-semibold text-[#252B27] mt-0.5">Minecraft Java</p>
                      </div>
                      <div className="rounded-xl bg-[#F8F7F2] p-2.5">
                        <p className="text-[11px] text-[#747A72]">{t.dashboard.logAccessLabel}</p>
                        <p className="text-xs font-semibold text-[#355849] mt-0.5">
                          {t.dashboard.available}
                        </p>
                      </div>
                      <div className="rounded-xl bg-[#F8F7F2] p-2.5">
                        <p className="text-[11px] text-[#747A72]">{t.dashboard.lastSyncLabel}</p>
                        <p className="text-xs font-semibold text-[#252B27] mt-0.5">
                          {t.common.justNow}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Floating Synthetic Alert Card */}
                  <div className="rounded-2xl border border-[#E8E7DF] bg-white p-4 shadow-sm">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F9ECE9] text-[#C77D72]">
                          <Bell className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-[#252B27]">
                              {t.alerts.categories.secrecy}
                            </span>
                            <span className="rounded-full bg-[#F9ECE9] px-2 py-0.5 text-[10px] font-semibold text-[#C77D72]">
                              {t.alerts.severities.high}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[#747A72]">
                            “Let’s keep our conversations between us...”
                          </p>
                        </div>
                      </div>
                      <span className="text-[11px] text-[#9A9E96]">18:42</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="border-y border-[#E8E7DF] bg-[#F1F0E9]/60 py-6">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[ShieldCheck, Lock, Bell, HeartHandshake].map((Icon, idx) => (
            <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#252B27]">
              <Icon className="h-4 w-4 text-[#355849] shrink-0" />
              <span>{t.landing.trustStrip[idx]}</span>
            </div>
          ))}
        </div>
      </section>

      {/* The Problem Section */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="max-w-2xl space-y-4">
            <h2
              className="text-3xl sm:text-4xl lg:text-[44px] leading-tight text-[#243D35]"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              {t.landing.problemTitle}
            </h2>
            <p className="text-base text-[#747A72] leading-relaxed">
              {t.landing.problemSubtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {t.landing.problemCards.map((card, i) => (
              <div
                key={i}
                className="rounded-2xl border border-[#E8E7DF] bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#DCDDD2]"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#F1F0E9] text-[#355849] text-sm font-semibold">
                  0{i + 1}
                </div>
                <h3 className="text-lg font-semibold text-[#252B27]">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#747A72]">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How SKJOLD Works */}
      <section id="how-it-works" className="border-y border-[#E8E7DF] bg-[#F1F0E9]/50 py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <h2
            className="text-3xl sm:text-4xl lg:text-[44px] leading-tight text-[#243D35] max-w-2xl"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {t.landing.howTitle}
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {t.landing.steps.map((s, i) => (
              <div key={i} className="rounded-2xl border border-[#E8E7DF] bg-white p-6 space-y-3">
                <span className="text-[11px] font-semibold tracking-widest text-[#858F77]">
                  {s.step}
                </span>
                <h3 className="text-xl font-semibold text-[#243D35]">{s.title}</h3>
                <p className="text-sm leading-relaxed text-[#747A72]">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Preview Section */}
      <section id="features" className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2
              className="text-3xl sm:text-4xl lg:text-[44px] leading-tight text-[#243D35]"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              {t.landing.previewTitle}
            </h2>
            <div className="inline-flex rounded-xl border border-[#E8E7DF] bg-[#F1F0E9] p-1">
              {(
                [
                  ['dashboard', t.landing.previewTabs.dashboard],
                  ['alerts', t.landing.previewTabs.alerts],
                  ['child', t.landing.previewTabs.child],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                    activeTab === key
                      ? 'bg-white text-[#243D35] shadow-xs'
                      : 'text-[#747A72] hover:text-[#252B27]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 rounded-3xl border border-[#E8E7DF] bg-white p-6 sm:p-8">
            {activeTab === 'dashboard' && (
              <div className="grid gap-4 sm:grid-cols-4 animate-fade-slide-up">
                <div className="rounded-2xl bg-[#F8F7F2] p-4 border border-[#E8E7DF]">
                  <p className="text-xs text-[#747A72]">{t.dashboard.kpiConnected}</p>
                  <p className="mt-2 text-2xl font-bold text-[#243D35]">1</p>
                </div>
                <div className="rounded-2xl bg-[#F8F7F2] p-4 border border-[#E8E7DF]">
                  <p className="text-xs text-[#747A72]">{t.dashboard.kpiAlerts}</p>
                  <p className="mt-2 text-2xl font-bold text-[#243D35]">4</p>
                </div>
                <div className="rounded-2xl bg-[#F8F7F2] p-4 border border-[#E8E7DF]">
                  <p className="text-xs text-[#747A72]">{t.dashboard.kpiReviewed}</p>
                  <p className="mt-2 text-2xl font-bold text-[#243D35]">2</p>
                </div>
                <div className="rounded-2xl bg-[#EDF4ED] p-4 border border-[#A9B9A5]/40">
                  <p className="text-xs text-[#355849]">{t.dashboard.kpiCoverage}</p>
                  <p className="mt-2 text-2xl font-bold text-[#243D35]">{t.status.protected}</p>
                </div>
              </div>
            )}

            {activeTab === 'alerts' && (
              <div className="space-y-3 animate-fade-slide-up">
                <div className="flex items-center justify-between rounded-2xl border border-[#E8E7DF] bg-[#F8F7F2] p-4">
                  <div>
                    <span className="rounded-full bg-[#F9ECE9] px-2.5 py-0.5 text-[11px] font-semibold text-[#C77D72]">
                      {t.alerts.severities.high}
                    </span>
                    <p className="mt-1.5 text-sm font-semibold text-[#252B27]">
                      {t.alerts.categories.secrecy}
                    </p>
                    <p className="text-xs text-[#747A72] mt-0.5">
                      “Let’s keep our conversations between us. You don’t need to tell your parents.”
                    </p>
                  </div>
                  <Link
                    to="/alerts/SK-1042"
                    className="rounded-xl bg-[#243D35] px-3.5 py-2 text-xs font-medium text-white shrink-0"
                  >
                    {t.common.exploreDemo}
                  </Link>
                </div>
              </div>
            )}

            {activeTab === 'child' && (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6 rounded-2xl bg-[#F8F7F2] p-6 border border-[#E8E7DF] animate-fade-slide-up">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EDF4ED] text-[#355849]">
                    <Laptop className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#243D35]">
                      {t.childApp.connectedTitle}
                    </p>
                    <p className="text-xs text-[#747A72]">
                      {t.childApp.protectionActive} · {t.childApp.minecraftReady}
                    </p>
                  </div>
                </div>
                <Link
                  to="/child-app"
                  className="rounded-xl border border-[#355849] px-4 py-2 text-xs font-semibold text-[#355849] hover:bg-[#EDF4ED] transition-colors"
                >
                  {t.common.viewChildApp}
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Privacy Section */}
      <section id="privacy" className="border-y border-[#E8E7DF] bg-[#F1F0E9]/60 py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="max-w-2xl space-y-3">
            <h2
              className="text-3xl sm:text-4xl lg:text-[44px] leading-tight text-[#243D35]"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              {t.landing.privacyTitle}
            </h2>
            <p className="text-base text-[#747A72]">{t.landing.privacySubtitle}</p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {t.landing.privacyFeatures.map((f, i) => (
              <div key={i} className="rounded-2xl border border-[#E8E7DF] bg-white p-5 space-y-2">
                <Lock className="h-4 w-4 text-[#355849]" />
                <h3 className="text-base font-semibold text-[#252B27]">{f.title}</h3>
                <p className="text-xs leading-relaxed text-[#747A72]">{f.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-[#E8E7DF] bg-white p-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#243D35]">
              {t.privacyPage.lifecycleSteps.map((step, idx) => (
                <React.Fragment key={idx}>
                  <span className="rounded-lg bg-[#F8F7F2] px-3 py-1.5 border border-[#E8E7DF]">
                    {step}
                  </span>
                  {idx < t.privacyPage.lifecycleSteps.length - 1 && (
                    <span className="text-[#858F77]">→</span>
                  )}
                </React.Fragment>
              ))}
            </div>
            <p className="mt-3 text-xs text-[#747A72]">{t.landing.privacyDisclaimer}</p>
          </div>
        </div>
      </section>

      {/* Parent-Child Relationship */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="rounded-3xl bg-[#243D35] px-6 py-12 sm:px-12 sm:py-16 text-[#F8F7F2] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-xl space-y-4">
              <Sparkles className="h-5 w-5 text-[#A9B9A5]" />
              <h2
                className="text-3xl sm:text-4xl leading-tight"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                {t.landing.relationshipTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#DCDDD2] leading-relaxed">
                {t.landing.relationshipSubtitle}
              </p>
            </div>
            <button
              onClick={() => navigate('/dashboard')}
              className="rounded-xl bg-[#F8F7F2] px-6 py-3.5 text-sm font-semibold text-[#243D35] hover:bg-[#F1F0E9] transition-colors shrink-0"
            >
              {t.landing.relationshipCta}
            </button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-[#E8E7DF] py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-4 sm:px-6">
          <h2
            className="text-3xl sm:text-4xl text-[#243D35] text-center"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {t.landing.faqTitle}
          </h2>

          <div className="mt-10 space-y-3">
            {t.landing.faqs.map((item, i) => {
              const isOpen = openFaq === i
              return (
                <div
                  key={i}
                  className="rounded-2xl border border-[#E8E7DF] bg-white overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-semibold text-[#252B27]"
                    aria-expanded={isOpen}
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 text-[#747A72] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm leading-relaxed text-[#747A72]">
                      {item.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E8E7DF] bg-[#F1F0E9]/70 py-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <SkjoldLogo size="sm" />
            <p className="text-xs text-[#747A72]">{t.landing.footerClosing}</p>
            <p className="text-[11px] text-[#9A9E96]">{t.landing.footerCopyright}</p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#747A72]">
            <a href="#how-it-works" className="hover:text-[#243D35]">
              {t.nav.howItWorks}
            </a>
            <a href="#privacy" className="hover:text-[#243D35]">
              {t.nav.privacy}
            </a>
            <a href="#faq" className="hover:text-[#243D35]">
              {t.nav.faq}
            </a>
            <Link to="/child-app" className="hover:text-[#243D35]">
              {t.common.viewChildApp}
            </Link>
            <Link
              to="/dashboard"
              className="rounded-lg bg-[#243D35] px-3 py-1.5 text-white hover:bg-[#355849]"
            >
              {t.common.exploreDemo}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
