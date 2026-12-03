import { motion } from 'framer-motion'
import { Clock, Heart, MapPin, Shield, Sparkles, Star, Users } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { BrandVisual } from '../components/ui/BrandVisual'
import { HeroChildrenPhoto } from '../components/ui/HeroChildrenPhoto'
import { FloatingShapes } from '../components/ui/FloatingShapes'
import { ProgramCard } from '../components/ui/ProgramCard'
import { ScrollReveal } from '../components/ui/ScrollReveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { ACTIVITIES, PROGRAMS, SITE, TRUST_HIGHLIGHTS } from '../data/site'
import { usePageMeta } from '../hooks/usePageMeta'

const whyUs = [
  {
    icon: Sparkles,
    title: 'Creative learning',
    text: 'Play-led days that match the colourful, joyful spirit of Your Lill One.',
  },
  {
    icon: Shield,
    title: 'Safety & care',
    text: 'A nurturing campus on Nambiyar Street where every child feels secure.',
  },
  {
    icon: Users,
    title: 'Programs for every stage',
    text: 'Daycare, PreKG, LKG, UKG, and after-school — one trusted name in Old Pallavaram.',
  },
  {
    icon: Heart,
    title: 'Parent partnership',
    text: 'Reach us on WhatsApp, phone, or email — we keep families in the loop.',
  },
]

export function Home() {
  usePageMeta(
    'Home',
    'Your Lill One — preschool, daycare and after-school in Old Pallavaram, Chennai.',
  )

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-cream via-sky/30 to-blush/20">
        <FloatingShapes />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:px-6 lg:grid-cols-2 lg:py-24">
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand-pink shadow-sm">
              <Star className="h-3.5 w-3.5 fill-sun text-sun" />
              {SITE.area} · Chennai
            </span>
            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.1] text-plum md:text-5xl lg:text-6xl">
              Welcome to{' '}
              <span className="bg-gradient-to-r from-brand-pink to-plum bg-clip-text text-transparent">
                Your Lill One
              </span>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">{SITE.bio}</p>
            <div className="mt-6 flex flex-col gap-2 text-sm font-medium text-plum">
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-sky-deep" />
                {SITE.hoursSummary}
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-brand-pink" />
                {SITE.address}
              </span>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button to="/contact#admission">Start admission enquiry</Button>
              <Button to="/programs" variant="outline">
                Explore programs
              </Button>
            </div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <HeroChildrenPhoto />
          </motion.div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeading
            eyebrow="Our school"
            title="Preschool & daycare in Old Pallavaram"
            description="Your Lill One is where creative learning meets dependable care — right in Tiruthani Nagar for Chennai families."
          />
          <ScrollReveal className="mx-auto max-w-3xl rounded-3xl bg-white p-8 text-center shadow-lg shadow-plum/5 md:p-12">
            <p className="text-lg leading-relaxed text-muted">
              We run PreKG, LKG, UKG, daycare, and after-school programs with activity-rich days
              and a focus on safety. See classrooms, celebrations, and daily moments on{' '}
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noreferrer noopener"
                className="font-semibold text-brand-pink underline-offset-2 hover:underline"
              >
                Instagram
              </a>
              . Admission and fee details are shared directly when you enquire.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-cream-dark/60 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeading
            eyebrow="Learning programs"
            title="Pathways for every little learner"
            description="Programs listed on our official channels — from first playgroup friendships to UKG readiness."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROGRAMS.map((p, i) => (
              <ProgramCard key={p.id} {...p} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeading
            eyebrow="Why choose us"
            title="Built for Pallavaram families"
            description="Convenient hours, a fixed campus address, and a team that knows your neighbourhood."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {whyUs.map((item, i) => (
              <ScrollReveal
                key={item.title}
                delay={i * 0.05}
                className="rounded-3xl bg-white p-6 shadow-lg shadow-plum/5 ring-1 ring-plum/5"
              >
                <div className="mb-4 inline-flex rounded-2xl bg-sun/35 p-3 text-plum">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-bold text-plum">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-plum to-plum-deep py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeading
            eyebrow="School life"
            title="Featured activities"
            description="Arts, movement, outdoor play, and celebrations — the lively rhythm of our week."
            light
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {ACTIVITIES.map((a, i) => (
              <ScrollReveal key={a.title} delay={i * 0.06}>
                <motion.div
                  className="overflow-hidden rounded-3xl bg-white/10 backdrop-blur-sm"
                  whileHover={{ y: -6 }}
                >
                  <BrandVisual
                    variant={a.visual}
                    className="aspect-[16/10] rounded-none"
                    label={a.title}
                  />
                  <div className="p-5">
                    <h3 className="font-display text-lg font-bold">{a.title}</h3>
                    <p className="mt-2 text-sm text-white/80">{a.description}</p>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 md:px-6 lg:grid-cols-2">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Environment"
              title="A learning space in Tiruthani Nagar"
              description="Bright rooms, creative corners, and supervised outdoor time on our Pallavaram campus."
              align="left"
            />
            <ul className="space-y-3 text-muted">
              <li className="flex gap-2">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand-pink" />
                Child-friendly classrooms for PreKG through UKG
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-sun" />
                Activity zones for art, music, and movement
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-sky-deep" />
                Daycare and after-school care until 8 PM on weekdays
              </li>
            </ul>
            <Button to="/about" className="mt-8">
              Learn about our philosophy
            </Button>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <img
              src="/images/hero-children.jpg?v=4"
              alt="Babies and little children in a caring preschool setting"
              className="aspect-[4/3] w-full rounded-[2rem] object-cover object-top shadow-2xl ring-4 ring-white"
              loading="lazy"
            />
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-lavender/25 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeading
            eyebrow="Community"
            title="Why families choose Your Lill One"
            description="Local roots, consistent hours, and a reputation built on care — not copied from another school’s story."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {TRUST_HIGHLIGHTS.map((t, i) => (
              <ScrollReveal
                key={t.title}
                delay={i * 0.08}
                className="rounded-3xl bg-white p-8 shadow-lg shadow-plum/5"
              >
                <h3 className="font-display text-xl font-bold text-plum">{t.title}</h3>
                <p className="mt-4 leading-relaxed text-muted">{t.text}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeading
            eyebrow="Gallery"
            title="Photos & reels from school"
            description="Real moments from our classrooms and events live on Instagram — follow for the latest."
          />
          <motion.div
            className="overflow-hidden rounded-[2rem] bg-white p-6 shadow-xl ring-1 ring-plum/5 md:p-10"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="grid gap-4 md:grid-cols-3">
              <img
                src="/images/hero-children.jpg?v=4"
                alt="Little children in class"
                className="aspect-square w-full rounded-2xl object-cover"
                loading="lazy"
              />
              <img
                src="/images/children-play.jpg?v=5"
                alt="Toddlers playing with colourful learning toys"
                className="aspect-square w-full rounded-2xl object-cover"
                loading="lazy"
              />
              <img
                src="/images/hero-babies.jpg?v=4"
                alt="Gentle care for babies and the youngest learners"
                className="aspect-square w-full rounded-2xl object-cover object-center"
                loading="lazy"
              />
            </div>
            <p className="mt-8 text-center text-muted">
              Real campus photos from your Instagram can replace these anytime — follow us for daily
              updates.
            </p>
            <div className="mt-6 flex justify-center">
              <Button href={SITE.instagram} external variant="primary">
                View {SITE.instagramHandle}
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="pb-24">
        <motion.div
          className="mx-auto max-w-5xl rounded-[2.5rem] bg-gradient-to-r from-brand-pink via-blush to-sky px-6 py-14 text-center text-white shadow-2xl md:px-12"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            Ready to join Your Lill One?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/90">
            Visit us at {SITE.address} or message on WhatsApp — we&apos;re happy to help with
            admissions.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button to="/contact#admission" variant="secondary">
              Apply for admission
            </Button>
            <Button href={SITE.whatsappUrl} external variant="whatsapp">
              WhatsApp us
            </Button>
          </div>
        </motion.div>
      </section>
    </>
  )
}