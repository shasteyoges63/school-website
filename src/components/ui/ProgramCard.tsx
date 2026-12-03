import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BrandVisual, type VisualVariant } from './BrandVisual'

type ProgramCardProps = {
  title: string
  short: string
  visual: VisualVariant
  index?: number
}

export function ProgramCard({ title, short, visual, index = 0 }: ProgramCardProps) {
  return (
    <motion.article
      className="group overflow-hidden rounded-3xl bg-white shadow-lg shadow-plum/5 ring-1 ring-plum/5"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      whileHover={{ y: -6 }}
    >
      <div className="relative overflow-hidden">
        <BrandVisual variant={visual} className="rounded-none" label={title} />
      </div>
      <div className="p-6">
        <h3 className="font-display text-xl font-bold text-plum">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{short}</p>
        <Link
          to="/contact#admission"
          className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-brand-pink transition group-hover:gap-2"
        >
          Enquire <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </motion.article>
  )
}