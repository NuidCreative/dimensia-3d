export function KubusIcon({ size = 40, color = '#3b82f6' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <polygon points="32,8 56,20 56,44 32,56 8,44 8,20"
        fill={color} opacity="0.15" stroke={color} strokeWidth="2" strokeLinejoin="round"/>
      <line x1="32" y1="32" x2="56" y2="20" stroke={color} strokeWidth="1.5" opacity="0.3"/>
      <line x1="32" y1="32" x2="8" y2="20" stroke={color} strokeWidth="1.5" opacity="0.3"/>
      <line x1="32" y1="32" x2="32" y2="56" stroke={color} strokeWidth="1.5" opacity="0.3"/>
      <polygon points="32,8 56,20 56,44 32,56 8,44 8,20"
        fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round"/>
    </svg>
  )
}

export function BalokIcon({ size = 40, color = '#8b5cf6' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <polygon points="12,22 38,14 56,24 30,32"
        fill={color} opacity="0.2" stroke={color} strokeWidth="2" strokeLinejoin="round"/>
      <polygon points="12,22 30,32 30,52 12,42"
        fill={color} opacity="0.15" stroke={color} strokeWidth="2" strokeLinejoin="round"/>
      <polygon points="30,32 56,24 56,44 30,52"
        fill={color} opacity="0.1" stroke={color} strokeWidth="2" strokeLinejoin="round"/>
    </svg>
  )
}

export function BolaIcon({ size = 40, color = '#06b6d4' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="24"
        fill={color} opacity="0.15" stroke={color} strokeWidth="2.5"/>
      <ellipse cx="32" cy="32" rx="24" ry="8"
        fill="none" stroke={color} strokeWidth="1.5" opacity="0.4"/>
      <ellipse cx="32" cy="32" rx="8" ry="24"
        fill="none" stroke={color} strokeWidth="1.5" opacity="0.3"/>
    </svg>
  )
}

export function TabungIcon({ size = 40, color = '#10b981' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <ellipse cx="32" cy="16" rx="20" ry="8"
        fill={color} opacity="0.2" stroke={color} strokeWidth="2"/>
      <rect x="12" y="16" width="40" height="32"
        fill={color} opacity="0.1"/>
      <line x1="12" y1="16" x2="12" y2="48" stroke={color} strokeWidth="2"/>
      <line x1="52" y1="16" x2="52" y2="48" stroke={color} strokeWidth="2"/>
      <ellipse cx="32" cy="48" rx="20" ry="8"
        fill={color} opacity="0.15" stroke={color} strokeWidth="2"/>
    </svg>
  )
}

export function KerucutIcon({ size = 40, color = '#f59e0b' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <polygon points="32,8 12,50 52,50"
        fill={color} opacity="0.15" stroke={color} strokeWidth="2" strokeLinejoin="round"/>
      <ellipse cx="32" cy="50" rx="20" ry="7"
        fill={color} opacity="0.2" stroke={color} strokeWidth="2"/>
      <line x1="32" y1="8" x2="32" y2="50"
        stroke={color} strokeWidth="1.5" opacity="0.3" strokeDasharray="4 3"/>
    </svg>
  )
}

export function LimasIcon({ size = 40, color = '#ef4444' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <polygon points="32,6 8,42 24,56 40,56 56,42"
        fill={color} opacity="0.15" stroke={color} strokeWidth="2" strokeLinejoin="round"/>
      <line x1="32" y1="6" x2="24" y2="56" stroke={color} strokeWidth="1.5" opacity="0.3"/>
      <line x1="32" y1="6" x2="40" y2="56" stroke={color} strokeWidth="1.5" opacity="0.3"/>
      <line x1="32" y1="6" x2="8" y2="42" stroke={color} strokeWidth="1.5" opacity="0.4"/>
      <line x1="32" y1="6" x2="56" y2="42" stroke={color} strokeWidth="1.5" opacity="0.4"/>
      <polygon points="8,42 24,56 40,56 56,42"
        fill={color} opacity="0.1" stroke={color} strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  )
}

export function PrismaIcon({ size = 40, color = '#ec4899' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <polygon points="20,12 44,12 32,36"
        fill={color} opacity="0.2" stroke={color} strokeWidth="2" strokeLinejoin="round"/>
      <polygon points="20,12 20,44 32,56 32,36"
        fill={color} opacity="0.12" stroke={color} strokeWidth="2" strokeLinejoin="round"/>
      <polygon points="44,12 44,44 32,56 32,36"
        fill={color} opacity="0.08" stroke={color} strokeWidth="2" strokeLinejoin="round"/>
      <polygon points="20,44 44,44 32,56"
        fill={color} opacity="0.15" stroke={color} strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  )
}

const SHAPE_ICONS = {
  kubus: KubusIcon,
  balok: BalokIcon,
  bola: BolaIcon,
  tabung: TabungIcon,
  kerucut: KerucutIcon,
  limas: LimasIcon,
  prisma: PrismaIcon,
}

export default SHAPE_ICONS