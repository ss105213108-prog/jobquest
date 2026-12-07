export type EntryMode = 'demo' | 'member'

export function getEntryMode(pathname: string): EntryMode {
  return pathname === '/demo' || pathname === '/demo/' ? 'demo' : 'member'
}
