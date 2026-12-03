export type VisualVariant =
  | 'hero'
  | 'classroom'
  | 'creative'
  | 'outdoor'
  | 'care'
  | 'celebration'
  | 'programs'
  | 'services'

const styles: Record<
  VisualVariant,
  { from: string; to: string; accent: string; label: string }
> = {
  hero: {
    from: 'from-sky/90',
    to: 'to-blush/80',
    accent: '#E91E8C',
    label: 'Learning with joy',
  },
  classroom: {
    from: 'from-lavender/80',
    to: 'to-sky/70',
    accent: '#5EB8E5',
    label: 'Bright classrooms',
  },
  creative: {
    from: 'from-peach/90',
    to: 'to-sun/60',
    accent: '#F5B800',
    label: 'Creative play',
  },
  outdoor: {
    from: 'from-sky-deep/40',
    to: 'to-lavender/70',
    accent: '#5EB8E5',
    label: 'Outdoor discovery',
  },
  care: {
    from: 'from-blush/70',
    to: 'to-cream-dark',
    accent: '#E91E8C',
    label: 'Safe daycare',
  },
  celebration: {
    from: 'from-sun/70',
    to: 'to-brand-pink/30',
    accent: '#E91E8C',
    label: 'School celebrations',
  },
  programs: {
    from: 'from-sky/60',
    to: 'to-peach/80',
    accent: '#3D2A5C',
    label: 'Early years programs',
  },
  services: {
    from: 'from-lavender/70',
    to: 'to-sky/50',
    accent: '#3D2A5C',
    label: 'Family services',
  },
}

type BrandVisualProps = {
  variant?: VisualVariant
  className?: string
  label?: string
}

export function BrandVisual({
  variant = 'hero',
  className = '',
  label,
}: BrandVisualProps) {
  const theme = styles[variant]
  const text = label ?? theme.label

  return (
    <div
      className={`relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-gradient-to-br ${theme.from} ${theme.to} ${className}`}
      role="img"
      aria-label={text}
    >
      <svg
        className="absolute inset-0 h-full w-full opacity-40"
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        <circle cx="60" cy="70" r="48" fill={theme.accent} opacity="0.2" />
        <circle cx="340" cy="90" r="36" fill="#FFD24A" opacity="0.35" />
        <circle cx="320" cy="240" r="56" fill={theme.accent} opacity="0.15" />
        <path
          d="M0 220 Q200 160 400 230 L400 300 L0 300 Z"
          fill="white"
          opacity="0.25"
        />
      </svg>
      <div className="relative z-10 flex flex-col items-center gap-2 px-6 text-center">
        <img
          src="/brand-logo.png?v=3"
          alt=""
          className="h-20 w-auto object-contain md:h-24"
        />
        <p className="font-display text-lg font-bold text-plum md:text-xl">{text}</p>
        <p className="text-xs font-semibold uppercase tracking-widest text-muted">
          Your Lill One · Old Pallavaram
        </p>
      </div>
    </div>
  )
}