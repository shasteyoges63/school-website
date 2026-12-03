import { ScrollReveal } from '../components/ui/ScrollReveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { ProgramCard } from '../components/ui/ProgramCard'
import { BrandVisual } from '../components/ui/BrandVisual'
import { Button } from '../components/ui/Button'
import { ACTIVITIES, PROGRAMS, SITE } from '../data/site'
import { usePageMeta } from '../hooks/usePageMeta'

const extendedCopy: Record<string, string> = {
  playgroup:
    'Social play, songs, and sensorimotor activities for the youngest learners — gentle routines and warm educators.',
  nursery:
    'Language-rich mornings with art, story time, and guided discovery for nursery-age children.',
  prekg:
    'Phonics introductions, pre-writing, and collaborative projects that build school readiness.',
  lkg:
    'Foundational literacy and numeracy woven through themes, festivals, and creative expression.',
  ukg:
    'Confidence, communication, and cooperative skills before the big leap to primary school.',
  afterschool:
    'Supervised care, enrichment, and a calm end to the day for working parents in Pallavaram.',
}

export function Programs() {
  usePageMeta(
    'Programs & Activities',
    'Playgroup, nursery, PreKG, LKG, UKG and after-school at Your Lill One, Old Pallavaram.',
  )

  return (
    <>
      <section className="bg-gradient-to-b from-sky/35 to-cream py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeading
            eyebrow="Programs"
            title="Programs & activities"
            description="Every stage from playgroup to UKG, plus after-school care — aligned with Your Lill One’s official program list."
          />
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid gap-8 lg:grid-cols-2">
            {PROGRAMS.map((p, i) => (
              <ScrollReveal key={p.id} delay={i * 0.04}>
                <article className="grid overflow-hidden rounded-[2rem] bg-white shadow-xl md:grid-cols-2">
                  <BrandVisual variant={p.visual} className="min-h-[220px] rounded-none" label={p.title} />
                  <div className="p-8">
                    <h2 className="font-display text-2xl font-bold text-plum">{p.title}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{p.short}</p>
                    <p className="mt-4 text-sm leading-relaxed text-muted">
                      {extendedCopy[p.id] ?? ''}
                    </p>
                    <Button to="/contact#admission" className="mt-6">
                      Enquire about {p.title}
                    </Button>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-lavender/20 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeading
            eyebrow="Enrichment"
            title="Hands-on early learning"
            description="Activity centres, themed weeks, and child-centred teaching — so children learn by doing."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROGRAMS.slice(0, 4).map((p, i) => (
              <ProgramCard key={p.id} {...p} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeading eyebrow="Beyond the classroom" title="Arts, music, sports & more" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {ACTIVITIES.map((a, i) => (
              <ScrollReveal
                key={a.title}
                delay={i * 0.05}
                className="overflow-hidden rounded-3xl bg-white shadow-lg"
              >
                <BrandVisual variant={a.visual} className="aspect-[16/10] rounded-none" label={a.title} />
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold text-plum">{a.title}</h3>
                  <p className="mt-2 text-sm text-muted">{a.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Button href={SITE.instagram} external variant="outline">
              View activities on Instagram
            </Button>
            <Button to="/contact#admission">Ask about admissions</Button>
          </div>
        </div>
      </section>
    </>
  )
}