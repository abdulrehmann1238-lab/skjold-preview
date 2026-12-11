import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { type Language, translations, type Translations } from '../i18n/translations'
import { initialAlerts, type SafetyAlert, type AlertStatus } from '../data/mockAlerts'
import { initialDevices, type ChildDevice, type DeviceStatus } from '../data/mockDevices'
import { initialNotifications, type AppNotification } from '../data/mockNotifications'
import { initialActivity, type ActivityEvent } from '../data/mockUsers'

interface NotificationPrefs {
  browser: boolean
  email: boolean
  highPriority: boolean
  deviceStatus: boolean
  neutralWording: boolean
}

interface ToastMessage {
  id: string
  text: string
}

interface AppContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: Translations
  alerts: SafetyAlert[]
  devices: ChildDevice[]
  selectedChild: string
  setSelectedChild: (name: string) => void
  notifications: AppNotification[]
  activity: ActivityEvent[]
  pairingCode: string
  generatePairingCode: () => void
  updateAlertStatus: (id: string, status: AlertStatus, note?: string) => void
  setDeviceStatus: (deviceId: string, status: DeviceStatus) => void
  markAllNotificationsRead: () => void
  markNotificationRead: (id: string) => void
  simulateNewAlert: () => void
  notificationPrefs: NotificationPrefs
  setNotificationPrefs: React.Dispatch<React.SetStateAction<NotificationPrefs>>
  parentName: string
  setParentName: (name: string) => void
  parentEmail: string
  setParentEmail: (email: string) => void
  toasts: ToastMessage[]
  showToast: (text: string) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('skjold_lang')
    return saved === 'da' ? 'da' : 'en'
  })

  const [alerts, setAlerts] = useState<SafetyAlert[]>(initialAlerts)
  const [devices, setDevices] = useState<ChildDevice[]>(initialDevices)
  const [selectedChild, setSelectedChild] = useState<string>('Oliver')
  const [notifications, setNotifications] = useState<AppNotification[]>(initialNotifications)
  const [activity, setActivity] = useState<ActivityEvent[]>(initialActivity)
  const [pairingCode, setPairingCode] = useState<string>('SKJ-482-916')
  const [parentName, setParentName] = useState<string>('Alex Lindqvist')
  const [parentEmail, setParentEmail] = useState<string>('alex.lindqvist@example.dk')
  const [toasts, setToasts] = useState<ToastMessage[]>([])

  const [notificationPrefs, setNotificationPrefs] = useState<NotificationPrefs>({
    browser: true,
    email: true,
    highPriority: true,
    deviceStatus: true,
    neutralWording: true,
  })

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem('skjold_lang', lang)
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const showToast = useCallback((text: string) => {
    const id = String(Date.now())
    setToasts((prev) => [...prev, { id, text }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 3200)
  }, [])

  const t = translations[language]

  const generatePairingCode = useCallback(() => {
    const num1 = Math.floor(100 + Math.random() * 900)
    const num2 = Math.floor(100 + Math.random() * 900)
    setPairingCode(`SKJ-${num1}-${num2}`)
  }, [])

  const updateAlertStatus = useCallback(
    (id: string, status: AlertStatus, note?: string) => {
      setAlerts((prev) =>
        prev.map((a) => (a.id === id ? { ...a, status, falseAlarmNote: note ?? a.falseAlarmNote } : a))
      )
      const now = new Date().toTimeString().slice(0, 5)
      setActivity((prev) => [
        {
          id: `act-${Date.now()}`,
          labelEn: `Parent marked ${id} as ${status.replace('_', ' ')}`,
          labelDa: `Forælder markerede ${id} som ${status === 'reviewed' ? 'gennemgået' : 'falsk alarm'}`,
          time: now,
          type: 'review',
        },
        ...prev,
      ])
    },
    []
  )

  const setDeviceStatus = useCallback(
    (deviceId: string, status: DeviceStatus) => {
      setDevices((prev) =>
        prev.map((d) =>
          d.id === deviceId
            ? {
                ...d,
                status,
                logAccessible: status === 'protected',
                lastSync: 'Just now',
                paired: status !== 'not_paired',
              }
            : d
        )
      )
      const now = new Date().toTimeString().slice(0, 5)
      if (status === 'no_coverage') {
        setNotifications((prev) => [
          {
            id: `notif-${Date.now()}`,
            titleEn: 'Protection coverage is currently unavailable.',
            titleDa: 'Beskyttelsesdækning er i øjeblikket utilgængelig.',
            time: now,
            read: false,
            type: 'coverage',
            link: '/devices',
          },
          ...prev,
        ])
      } else if (status === 'protected') {
        setNotifications((prev) => [
          {
            id: `notif-${Date.now()}`,
            titleEn: 'Device coverage restored.',
            titleDa: 'Enhedsdækning gendannet.',
            time: now,
            read: false,
            type: 'device',
            link: '/devices',
          },
          ...prev,
        ])
      }
      setActivity((prev) => [
        {
          id: `act-${Date.now()}`,
          labelEn: `Device status changed to ${status.replace('_', ' ')}`,
          labelDa: `Enhedsstatus ændret til ${status}`,
          time: now,
          type: status === 'protected' ? 'restore' : 'connect',
        },
        ...prev,
      ])
    },
    []
  )

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }, [])

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }, [])

  const simulateNewAlert = useCallback(() => {
    const newId = `SK-${Math.floor(1045 + Math.random() * 900)}`
    const now = new Date().toTimeString().slice(0, 5)
    const newAlert: SafetyAlert = {
      id: newId,
      category: 'secrecy',
      severity: 'high',
      status: 'needs_review',
      timestamp: now,
      dateLabel: 'Today',
      childName: 'Oliver',
      deviceName: 'Windows PC',
      game: 'Minecraft Java Edition',
      shortExcerpt: 'Don’t tell anyone we’re talking on this server, okay?',
      conversation: [
        { sender: 'Player_X', text: 'Hey, are you alone right now?' },
        { sender: 'Player_X', text: 'Don’t tell anyone we’re talking on this server, okay?', flagged: true },
      ],
      reasoning: {
        en: 'Simulated alert: Secrecy request detected in synthetic Minecraft Java chat.',
        da: 'Simuleret advarsel: Opfordring til hemmeligholdelse registreret i syntetisk Minecraft Java-chat.',
      },
    }
    setAlerts((prev) => [newAlert, ...prev])
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        titleEn: 'New safety alert needs your attention.',
        titleDa: 'Ny sikkerhedsadvarsel kræver din opmærksomhed.',
        time: now,
        read: false,
        type: 'alert',
        link: `/alerts/${newId}`,
      },
      ...prev,
    ])
    setActivity((prev) => [
      {
        id: `act-${Date.now()}`,
        labelEn: `Safety alert generated (${newId})`,
        labelDa: `Sikkerhedsadvarsel oprettet (${newId})`,
        time: now,
        type: 'alert',
      },
      ...prev,
    ])
    showToast(
      language === 'da'
        ? `Ny simuleret advarsel (${newId}) oprettet.`
        : `New simulated alert (${newId}) generated.`
    )
  }, [language, showToast])

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        t,
        alerts,
        devices,
        selectedChild,
        setSelectedChild,
        notifications,
        activity,
        pairingCode,
        generatePairingCode,
        updateAlertStatus,
        setDeviceStatus,
        markAllNotificationsRead,
        markNotificationRead,
        simulateNewAlert,
        notificationPrefs,
        setNotificationPrefs,
        parentName,
        setParentName,
        parentEmail,
        setParentEmail,
        toasts,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
