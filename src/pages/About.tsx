import { BookOpen, HandHeart, Leaf, Target, Users } from 'lucide-react'
import { BrandVisual } from '../components/ui/BrandVisual'
import { ScrollReveal } from '../components/ui/ScrollReveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Button } from '../components/ui/Button'
import { SITE } from '../data/site'
import { usePageMeta } from '../hooks/usePageMeta'

const teamFocus = [
  {
    icon: Users,
    title: 'Early-years educators',
    text: 'Teachers who guide PreKG, LKG, and UKG with patience, structure, and warmth.',
  },
  {
    icon: HandHeart,
    title: 'Daycare caregivers',
    text: 'Attentive staff for full-day and extended-hours care through 8 PM on weekdays.',
  },
  {
    icon: SparklesIcon,
    title: 'Activity facilitators',
    text: 'Leaders for art, music, movement, and celebration days seen on our social channels.',
  },
]

function SparklesIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 2l1.5 5.5L19 9l-5.5 1.5L12 16l-1.5-5.5L5 9l5.5-1.5L12 2z"
        fill="currentColor"
      />
    </svg>
  )
}

export function About() {
  usePageMeta(
    'About Us',
    'About Your Lill One — preschool and daycare at 1 Nambiyar Street, Old Pallavaram.',
  )

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-lavender/40 via-cream to-sky/30 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeading
            eyebrow="About us"
            title="Growing little hearts & minds in Old Pallavaram"
            description={SITE.bio}
          />
          <p className="mx-auto mt-4 max-w-2xl text-center text-muted">
            Our campus at <strong className="text-plum">{SITE.address}</strong> serves families
            across Pallavaram and nearby neighbourhoods.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 md:px-6 lg:grid-cols-2">
          <ScrollReveal>
            <div className="flex gap-4 rounded-3xl bg-white p-8 shadow-lg">
              <Target className="h-10 w-10 shrink-0 text-brand-pink" />
              <div>
                <h2 className="font-display text-2xl font-bold text-plum">Our vision</h2>
                <p className="mt-3 leading-relaxed text-muted">
                  A Pallavaram community where every child experiences school as a place of joy,
                  creativity, and belonging — prepared for tomorrow without losing wonder today.
                </p>
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.08}>
            <div className="flex gap-4 rounded-3xl bg-white p-8 shadow-lg">
              <HandHeart className="h-10 w-10 shrink-0 text-sky-deep" />
              <div>
                <h2 className="font-display text-2xl font-bold text-plum">Our mission</h2>
                <p className="mt-3 leading-relaxed text-muted">
                  To deliver thoughtful daycare, preschool, and after-school care — with creative
                  learning, transparent parent communication, and consistent safety on campus.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-cream-dark/50 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeading
            eyebrow="Philosophy"
            title="Teaching with heart & intention"
            description="Children learn best when they feel loved, curious, and free to explore."
          />
          <div className="grid gap-8 lg:grid-cols-3">
            <ScrollReveal className="rounded-3xl bg-white p-8 shadow-md">
              <BookOpen className="mb-4 h-8 w-8 text-sun-deep" />
              <h3 className="font-display text-xl font-bold text-plum">Child-centred</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Routines flex around developmental needs — not the other way around.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.06} className="rounded-3xl bg-white p-8 shadow-md">
              <Leaf className="mb-4 h-8 w-8 text-sky-deep" />
              <h3 className="font-display text-xl font-bold text-plum">Play as learning</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Hands-on centres, stories, and movement anchor early literacy and numeracy.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.12} className="rounded-3xl bg-white p-8 shadow-md">
              <HandHeart className="mb-4 h-8 w-8 text-brand-pink" />
              <h3 className="font-display text-xl font-bold text-plum">Respectful care</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Gentle guidance, clear boundaries, and emotional validation every day.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 md:px-6 lg:grid-cols-2">
          <BrandVisual variant="programs" className="rounded-[2rem] shadow-xl" />
          <ScrollReveal>
            <SectionHeading
              eyebrow="Methodology"
              title="Learning methodology"
              description="Structured early-years goals plus activity-rich, child-centred exploration."
              align="left"
            />
            <p className="leading-relaxed text-muted">
              Circle time, learning centres, outdoor play, and creative projects rotate through the
              week. Programs follow the PreKG–UKG path and daycare routines shared on our official
              channels.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-plum py-16 text-white md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeading
            eyebrow="Our team"
            title="Teachers & staff"
            description="A caring team of educators and caregivers — meet them when you visit our Nambiyar Street campus."
            light
          />
          <div className="grid gap-6 md:grid-cols-3">
            {teamFocus.map((m, i) => (
              <ScrollReveal
                key={m.title}
                delay={i * 0.06}
                className="rounded-3xl bg-white/10 p-6 backdrop-blur-sm"
              >
                <div className="mb-4 inline-flex rounded-2xl bg-sun/30 p-3 text-sun">
                  <m.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-xl font-bold">{m.title}</h3>
                <p className="mt-2 text-sm text-white/80">{m.text}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 md:px-6 lg:grid-cols-2">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Safety"
              title="Child safety & care"
              description="Supervision, hygiene, and secure pick-up routines are central to how we operate."
              align="left"
            />
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li>• Supervised classrooms and activity areas throughout the day</li>
              <li>• Clear check-in and pick-up for daycare and after-school children</li>
              <li>• Staff trained to respond calmly and contact parents when needed</li>
            </ul>
          </ScrollReveal>
          <ScrollReveal delay={0.08}>
            <SectionHeading
              eyebrow="Campus"
              title="School environment"
              description="Colourful, calm spaces in Tiruthani Nagar — built for little explorers."
              align="left"
            />
            <p className="leading-relaxed text-muted">
              Indoor studios, creative corners, and outdoor play — open {SITE.hoursSummary.toLowerCase()} for
              preschool and daycare families.
            </p>
            <Button to="/contact" className="mt-6">
              Schedule a visit
            </Button>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}