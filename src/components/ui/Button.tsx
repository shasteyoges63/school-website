import type { ReactNode } from 'react'
import { motion, type HTMLMotionProps } from 'framer-motion'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'secondary' | 'outline' | 'whatsapp'

const variantClass: Record<Variant, string> = {
  primary:
    'bg-brand-pink text-white shadow-lg shadow-brand-pink/25 hover:shadow-brand-pink/40',
  secondary:
    'bg-plum text-white shadow-lg shadow-plum/25 hover:bg-plum-deep',
  outline:
    'border-2 border-plum/20 bg-white/80 text-plum hover:border-brand-pink hover:text-brand-pink',
  whatsapp:
    'bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 hover:brightness-105',
}

type ButtonProps = Omit<HTMLMotionProps<'button'>, 'children'> & {
  children?: ReactNode
  variant?: Variant
  to?: string
  href?: string
  external?: boolean
}

export function Button({
  variant = 'primary',
  className = '',
  children,
  to,
  href,
  external,
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold tracking-wide transition-colors font-display'

  const classes = `${base} ${variantClass[variant]} ${className}`

  if (to) {
    return (
      <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
        <Link to={to} className={classes}>
          {children}
        </Link>
      </motion.div>
    )
  }

  if (href) {
    return (
      <motion.a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer noopener' : undefined}
        className={classes}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      className={classes}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      type="button"
      {...props}
    >
      {children}
    </motion.button>
  )
}