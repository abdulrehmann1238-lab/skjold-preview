export interface AppNotification {
  id: string
  titleEn: string
  titleDa: string
  time: string
  read: boolean
  type: 'alert' | 'device' | 'coverage'
  link?: string
}

export const initialNotifications: AppNotification[] = [
  {
    id: 'notif-1',
    titleEn: 'New safety alert needs your attention.',
    titleDa: 'Ny sikkerhedsadvarsel kræver din opmærksomhed.',
    time: '18:42',
    read: false,
    type: 'alert',
    link: '/alerts/SK-1042',
  },
  {
    id: 'notif-2',
    titleEn: 'Oliver’s device is connected.',
    titleDa: 'Olivers enhed er forbundet.',
    time: '17:10',
    read: true,
    type: 'device',
    link: '/devices',
  },
  {
    id: 'notif-3',
    titleEn: 'Rules synchronized on Windows PC.',
    titleDa: 'Regler synkroniseret på Windows-pc.',
    time: '15:00',
    read: true,
    type: 'device',
  },
]
