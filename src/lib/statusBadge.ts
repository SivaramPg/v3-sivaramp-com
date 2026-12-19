// Status pill styling: a Solar Bold Duotone (or brand) icon and per-theme accessible accent colors.
// Background tint works in both themes via color-mix against transparent.
interface StatusBadge {
  icon: string
  tint: string
  lightColor: string
  darkColor: string
}

const badges: Record<string, StatusBadge> = {
  'In Stealth': {
    icon: 'solar:eye-closed-bold-duotone',
    tint: '#8b5cf6',
    lightColor: '#6d28d9',
    darkColor: '#a78bfa',
  },
  'Pre-Launch': {
    icon: 'solar:rocket-2-bold-duotone',
    tint: '#ec4899',
    lightColor: '#be185d',
    darkColor: '#f472b6',
  },
  'Invite-Only': {
    icon: 'solar:lock-keyhole-bold-duotone',
    tint: '#f59e0b',
    lightColor: '#b45309',
    darkColor: '#fbbf24',
  },
  'Case Study': {
    icon: 'solar:book-2-bold-duotone',
    tint: '#0ea5e9',
    lightColor: '#0369a1',
    darkColor: '#38bdf8',
  },
  'Client Work': {
    icon: 'solar:case-minimalistic-bold-duotone',
    tint: '#10b981',
    lightColor: '#047857',
    darkColor: '#34d399',
  },
  Redeploying: {
    icon: 'solar:restart-bold-duotone',
    tint: '#f97316',
    lightColor: '#c2410c',
    darkColor: '#fb923c',
  },
  'Internal Tooling': {
    icon: 'solar:wrench-bold-duotone',
    tint: '#64748b',
    lightColor: '#334155',
    darkColor: '#94a3b8',
  },
  Prototype: {
    icon: 'solar:test-tube-bold-duotone',
    tint: '#d946ef',
    lightColor: '#a21caf',
    darkColor: '#e879f9',
  },
  Archived: {
    icon: 'solar:archive-bold-duotone',
    tint: '#a1a1aa',
    lightColor: '#52525b',
    darkColor: '#a1a1aa',
  },
  'Open Source': {
    icon: 'solar:code-bold-duotone',
    tint: '#84cc16',
    lightColor: '#4d7c0f',
    darkColor: '#a3e635',
  },
  'Closed Source': {
    icon: 'solar:shield-bold-duotone',
    tint: '#71717a',
    lightColor: '#3f3f46',
    darkColor: '#a1a1aa',
  },
  Private: {
    icon: 'solar:key-bold-duotone',
    tint: '#78716c',
    lightColor: '#44403c',
    darkColor: '#a8a29e',
  },
  Public: {
    icon: 'solar:eye-bold-duotone',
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
    icon: 'solar:global-bold-duotone',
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
