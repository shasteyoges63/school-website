import { ScrollReveal } from '../components/ui/ScrollReveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { ServiceCard } from '../components/ui/ServiceCard'
import { Button } from '../components/ui/Button'
import { SERVICES, SITE } from '../data/site'
import { usePageMeta } from '../hooks/usePageMeta'

export function Services() {
  usePageMeta(
    'Our Services',
    'Daycare, early childhood development, creative learning and parent engagement at Your Lill One.',
  )

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-peach/50 via-cream to-lavender/30 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeading
            eyebrow="Services"
            title="Care that goes beyond the classroom"
            description="From weekday daycare until 8 PM to celebration days, each service supports families in Old Pallavaram."
          />
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {SERVICES.map((s, i) => (
              <ServiceCard key={s.title} {...s} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-plum/5 bg-white py-16 md:py-20">
        <ScrollReveal className="mx-auto max-w-3xl px-4 text-center md:px-6">
          <h2 className="font-display text-3xl font-bold text-plum">
            Need a custom care plan?
          </h2>
          <p className="mt-4 text-muted">
            Share your schedule at {SITE.address} — fees and seats are confirmed when you call or
            WhatsApp us.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href={SITE.whatsappUrl} external variant="whatsapp">
              Chat on WhatsApp
            </Button>
            <Button to="/contact#admission">Admission form</Button>
          </div>
        </ScrollReveal>
      </section>
    </>
  )
}