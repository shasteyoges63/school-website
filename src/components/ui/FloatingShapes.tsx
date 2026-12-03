import { motion } from 'framer-motion'

const shapes = [
  { className: 'left-[8%] top-[18%] h-16 w-16 rounded-full bg-sun/40', duration: 7 },
  { className: 'right-[12%] top-[22%] h-10 w-10 rotate-12 rounded-2xl bg-blush/50', duration: 9 },
  { className: 'left-[15%] bottom-[20%] h-12 w-12 rounded-full bg-sky/50', duration: 8 },
  { className: 'right-[8%] bottom-[25%] h-20 w-20 rounded-3xl bg-lavender/40', duration: 10 },
]

export function FloatingShapes() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {shapes.map((shape, i) => (
        <motion.div
          key={i}
          className={`absolute ${shape.className}`}
          animate={{ y: [0, -12, 0], rotate: [0, 6, 0] }}
          transition={{
            duration: shape.duration,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}