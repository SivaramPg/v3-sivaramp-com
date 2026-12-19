// Status pill styling: a MingCute (or brand) icon and per-theme accessible accent colors.
// Background tint works in both themes via color-mix against transparent.
interface StatusBadge {
  icon: string
  tint: string
  lightColor: string
  darkColor: string
}

const badges: Record<string, StatusBadge> = {
  'In Stealth': {
    icon: 'mingcute:eye-close-fill',
    tint: '#8b5cf6',
    lightColor: '#6d28d9',
    darkColor: '#a78bfa',
  },
  'Pre-Launch': {
    icon: 'mingcute:rocket-fill',
    tint: '#ec4899',
    lightColor: '#be185d',
    darkColor: '#f472b6',
  },
  'Invite-Only': {
    icon: 'mingcute:lock-fill',
    tint: '#f59e0b',
    lightColor: '#b45309',
    darkColor: '#fbbf24',
  },
  'Case Study': {
    icon: 'mingcute:book-2-fill',
    tint: '#0ea5e9',
    lightColor: '#0369a1',
    darkColor: '#38bdf8',
  },
  'Client Work': {
    icon: 'mingcute:briefcase-fill',
    tint: '#10b981',
    lightColor: '#047857',
    darkColor: '#34d399',
  },
  Redeploying: {
    icon: 'mingcute:refresh-2-fill',
    tint: '#f97316',
    lightColor: '#c2410c',
    darkColor: '#fb923c',
  },
  Internal: {
    icon: 'mingcute:lock-fill',
    tint: '#64748b',
    lightColor: '#334155',
    darkColor: '#94a3b8',
  },
  'Internal Tooling': {
    icon: 'mingcute:tool-fill',
    tint: '#64748b',
    lightColor: '#334155',
    darkColor: '#94a3b8',
  },
  Prototype: {
    icon: 'mingcute:flask-fill',
    tint: '#d946ef',
    lightColor: '#a21caf',
    darkColor: '#e879f9',
  },
  Archived: {
    icon: 'mingcute:box-3-fill',
    tint: '#a1a1aa',
    lightColor: '#52525b',
    darkColor: '#a1a1aa',
  },
  'Open Source': {
    icon: 'mingcute:code-fill',
    tint: '#84cc16',
    lightColor: '#4d7c0f',
    darkColor: '#a3e635',
  },
  'Closed Source': {
    icon: 'mingcute:shield-fill',
    tint: '#71717a',
    lightColor: '#3f3f46',
    darkColor: '#a1a1aa',
  },
  Private: {
    icon: 'mingcute:key-2-fill',
    tint: '#78716c',
    lightColor: '#44403c',
    darkColor: '#a8a29e',
  },
  Public: {
    icon: 'mingcute:eye-2-fill',
    tint: '#38bdf8',
    lightColor: '#0369a1',
    darkColor: '#38bdf8',
  },
  EVM: {
    icon: 'simple-icons:ethereum',
    tint: '#627eea',
    lightColor: '#3b52c4',
    darkColor: '#8199f5',
  },
  Solana: {
    icon: 'simple-icons:solana',
    tint: '#9945ff',
    lightColor: '#6d28d9',
    darkColor: '#b77dff',
  },
  Remote: {
    icon: 'mingcute:earth-fill',
    tint: '#14b8a6',
    lightColor: '#0f766e',
    darkColor: '#2dd4bf',
  },
}

export function statusBadge(label: string): StatusBadge | undefined {
  return badges[label]
}

export function statusStyle(label: string): string | undefined {
  const badge = badges[label]
  if (!badge) return undefined
  return `--badge-tint: ${badge.tint}; --badge-icon-light: ${badge.lightColor}; --badge-icon-dark: ${badge.darkColor};`
}
