import { motion, type HTMLMotionProps } from 'framer-motion'

const HERO_IMAGE = '/images/children-play.jpg?v=5'

type HeroChildrenPhotoProps = HTMLMotionProps<'div'> & {
  className?: string
}

export function HeroChildrenPhoto({ className = '', ...props }: HeroChildrenPhotoProps) {
  return (
    <motion.div
      className={`relative overflow-hidden rounded-[2.5rem] shadow-2xl ring-4 ring-white ${className}`}
      {...props}
    >
      <img
        src={HERO_IMAGE}
        alt="Colourful play and hands-on learning for little children"
        className="aspect-[4/3] h-full w-full object-cover object-center"
        width={1200}
        height={900}
        fetchPriority="high"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-plum/20 via-transparent to-transparent"
        aria-hidden
      />
    </motion.div>
  )
}

export { HERO_IMAGE }