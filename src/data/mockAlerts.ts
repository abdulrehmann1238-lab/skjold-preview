export type AlertCategory = 'secrecy' | 'pressure' | 'manipulation' | 'threats' | 'other'
export type AlertSeverity = 'high' | 'medium' | 'low'
export type AlertStatus = 'needs_review' | 'reviewed' | 'false_alarm'

export interface ChatLine {
  sender: string
  text: string
  flagged?: boolean
}

export interface SafetyAlert {
  id: string
  category: AlertCategory
  severity: AlertSeverity
  status: AlertStatus
  timestamp: string
  dateLabel: string
  childName: string
  deviceName: string
  game: string
  shortExcerpt: string
  conversation: ChatLine[]
  reasoning: {
    en: string
    da: string
  }
  falseAlarmNote?: string
}

export const initialAlerts: SafetyAlert[] = [
  {
    id: 'SK-1042',
    category: 'secrecy',
    severity: 'high',
    status: 'needs_review',
    timestamp: '18:42',
    dateLabel: 'Today',
    childName: 'Oliver',
    deviceName: 'Windows PC',
    game: 'Minecraft Java Edition',
    shortExcerpt: 'Let’s keep our conversations between us. You don’t need to tell your parents.',
    conversation: [
      { sender: 'Player_A', text: 'You seem really nice.' },
      { sender: 'Player_A', text: 'Let’s keep our conversations between us.', flagged: true },
      { sender: 'Player_A', text: 'You don’t need to tell your parents.', flagged: true },
    ],
    reasoning: {
      en: 'Repeated requests for secrecy may indicate an attempt to isolate a child from trusted adults. This interaction has been flagged for parental review.',
      da: 'Gentagne opfordringer til hemmeligholdelse kan tyde på et forsøg på at isolere et barn fra betroede voksne. Denne interaktion er markeret til forældregennemgang.',
    },
  },
  {
    id: 'SK-1039',
    category: 'pressure',
    severity: 'medium',
    status: 'reviewed',
    timestamp: '16:15',
    dateLabel: 'Today',
    childName: 'Oliver',
    deviceName: 'Windows PC',
    game: 'Minecraft Java Edition',
    shortExcerpt: 'Come on, everyone else sends a photo. Why are you being so difficult?',
    conversation: [
      { sender: 'Builder_99', text: 'Join our private server instead.' },
      { sender: 'Builder_99', text: 'Come on, everyone else sends a photo. Why are you being so difficult?', flagged: true },
    ],
    reasoning: {
      en: 'Persistent social pressure to share personal media or move to unmoderated spaces was detected.',
      da: 'Vedvarende socialt pres for at dele personlige billeder eller flytte til umodererede rum blev registreret.',
    },
  },
  {
    id: 'SK-1034',
    category: 'manipulation',
    severity: 'high',
    status: 'false_alarm',
    timestamp: '14:08',
    dateLabel: 'Yesterday',
    childName: 'Freja',
    deviceName: 'Windows Laptop',
    game: 'Minecraft Java Edition',
    shortExcerpt: 'If you leave the guild now, nobody here will talk to you again.',
    conversation: [
      { sender: 'NetherKnight', text: 'We spent all week building that base.' },
      { sender: 'NetherKnight', text: 'If you leave the guild now, nobody here will talk to you again.', flagged: true },
    ],
    reasoning: {
      en: 'Emotional leverage and threats of social exclusion were identified in game chat.',
      da: 'Følelsesmæssigt pres og trusler om social udelukkelse blev identificeret i spilchatten.',
    },
    falseAlarmNote: 'Friendly roleplay between known school friends.',
  },
  {
    id: 'SK-1028',
    category: 'threats',
    severity: 'medium',
    status: 'needs_review',
    timestamp: '19:20',
    dateLabel: 'Yesterday',
    childName: 'Emil',
    deviceName: 'Windows PC',
    game: 'Minecraft Java Edition',
    shortExcerpt: 'I know what server you play on. Do what I say or I’ll grief everything.',
    conversation: [
      { sender: 'ShadowCraft', text: 'Give me your items.' },
      { sender: 'ShadowCraft', text: 'I know what server you play on. Do what I say or I’ll grief everything.', flagged: true },
    ],
    reasoning: {
      en: 'Coercive language combined with implied intimidation was flagged for review.',
      da: 'Truende sprog kombineret med intimidering blev markeret til gennemgang.',
    },
  },
]
