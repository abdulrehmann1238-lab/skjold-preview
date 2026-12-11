import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider } from './contexts/AppContext'
import { BrandedLoader } from './components/branding/BrandedLoader'
import { DemoControls } from './components/DemoControls'
import { ToastContainer } from './components/ToastContainer'
import { LandingPage } from './pages/LandingPage'
import { LoginPage } from './pages/LoginPage'
import { DashboardPage } from './pages/DashboardPage'
import { AlertsPage } from './pages/AlertsPage'
import { AlertDetailPage } from './pages/AlertDetailPage'
import { DevicesPage } from './pages/DevicesPage'
import { PrivacyPage } from './pages/PrivacyPage'
import { SettingsPage } from './pages/SettingsPage'
import { ChildAppPage } from './pages/ChildAppPage'

export function App() {
  const [loading, setLoading] = useState(true)

  return (
    <AppProvider>
      {loading && <BrandedLoader onComplete={() => setLoading(false)} />}
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/alerts" element={<AlertsPage />} />
          <Route path="/alerts/:id" element={<AlertDetailPage />} />
          <Route path="/devices" element={<DevicesPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/settings" element={<Navigate to="/settings/account" replace />} />
          <Route path="/settings/:section" element={<SettingsPage />} />
          <Route path="/child-app" element={<ChildAppPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <DemoControls />
        <ToastContainer />
      </BrowserRouter>
    </AppProvider>
  )
}

export default App
