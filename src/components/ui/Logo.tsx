import { Link } from 'react-router-dom'

const LOGO_SRC = '/brand-logo.png?v=3'

type LogoProps = {
  variant?: 'default' | 'footer'
}

export function Logo({ variant = 'default' }: LogoProps) {
  const compact = variant === 'footer'

  return (
    <Link to="/" className="group inline-flex shrink-0 items-center">
      <img
        src={LOGO_SRC}
        alt="Your Lill One — Preschool, Daycare and After-School"
        className={`bg-transparent object-contain transition group-hover:scale-[1.02] ${
          compact ? 'h-16 w-auto' : 'h-[3.75rem] w-auto md:h-[4.25rem]'
        }`}
        width={170}
        height={170}
      />
    </Link>
  )
}

export { LOGO_SRC }