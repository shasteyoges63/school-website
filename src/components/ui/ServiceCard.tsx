import { motion } from 'framer-motion'
import { Button } from './Button'
import { BrandVisual, type VisualVariant } from './BrandVisual'

type ServiceCardProps = {
  title: string
  description: string
  visual: VisualVariant
  index?: number
}

export function ServiceCard({ title, description, visual, index = 0 }: ServiceCardProps) {
  return (
    <motion.article
      className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-xl shadow-plum/5"
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.45 }}
      whileHover={{ y: -8 }}
    >
      <BrandVisual variant={visual} className="aspect-[16/10] rounded-none" label={title} />
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-bold text-plum">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{description}</p>
        <div className="mt-5">
          <Button to="/contact#admission" variant="outline" className="w-full sm:w-auto">
            Enquire about this service
          </Button>
        </div>
      </div>
    </motion.article>
  )
}