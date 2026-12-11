export type DeviceStatus = 'protected' | 'no_coverage' | 'offline' | 'not_paired'

export interface ChildDevice {
  id: string
  childName: string
  deviceName: string
  os: string
  game: string
  status: DeviceStatus
  lastActivity: string
  logAccessible: boolean
  lastSync: string
  version: string
  paired: boolean
}

export const initialDevices: ChildDevice[] = [
  {
    id: 'dev-1',
    childName: 'Oliver',
    deviceName: 'Windows PC',
    os: 'Windows 11',
    game: 'Minecraft Java Edition',
    status: 'protected',
    lastActivity: '2 minutes ago',
    logAccessible: true,
    lastSync: 'Just now',
    version: 'v0.9.4-demo',
    paired: true,
  },
  {
    id: 'dev-2',
    childName: 'Freja',
    deviceName: 'Windows Laptop',
    os: 'Windows 11',
    game: 'Minecraft Java Edition',
    status: 'offline',
    lastActivity: '3 hours ago',
    logAccessible: false,
    lastSync: '3 hours ago',
    version: 'v0.9.4-demo',
    paired: true,
  },
]
