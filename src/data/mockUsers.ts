export interface ActivityEvent {
  id: string
  labelEn: string
  labelDa: string
  time: string
  type: 'connect' | 'sync' | 'alert' | 'review' | 'restore'
}

export const initialActivity: ActivityEvent[] = [
  {
    id: 'act-1',
    labelEn: 'Safety alert generated (SK-1042)',
    labelDa: 'Sikkerhedsadvarsel oprettet (SK-1042)',
    time: '18:42',
    type: 'alert',
  },
  {
    id: 'act-2',
    labelEn: 'Device connected (Oliver · Windows PC)',
    labelDa: 'Enhed forbundet (Oliver · Windows-pc)',
    time: '17:10',
    type: 'connect',
  },
  {
    id: 'act-3',
    labelEn: 'Parent reviewed alert (SK-1039)',
    labelDa: 'Forælder gennemgik advarsel (SK-1039)',
    time: '16:30',
    type: 'review',
  },
  {
    id: 'act-4',
    labelEn: 'Rules synchronized',
    labelDa: 'Regler synkroniseret',
    time: '15:00',
    type: 'sync',
  },
]

export const initialAccessHistory = [
  {
    id: 'acc-1',
    actionEn: 'Alert reviewed (SK-1039)',
    actionDa: 'Advarsel gennemgået (SK-1039)',
    actor: 'Alex Lindqvist',
    time: 'Today, 16:30',
  },
  {
    id: 'acc-2',
    actionEn: 'Parent account signed in',
    actionDa: 'Forældrekonto logget ind',
    actor: 'Alex Lindqvist',
    time: 'Today, 16:28',
  },
  {
    id: 'acc-3',
    actionEn: 'Device paired (Oliver · Windows PC)',
    actionDa: 'Enhed parret (Oliver · Windows-pc)',
    actor: 'Alex Lindqvist',
    time: 'Yesterday, 19:05',
  },
  {
    id: 'acc-4',
    actionEn: 'Feedback submitted (SK-1034)',
    actionDa: 'Feedback indsendt (SK-1034)',
    actor: 'Alex Lindqvist',
    time: 'Yesterday, 14:40',
  },
]
