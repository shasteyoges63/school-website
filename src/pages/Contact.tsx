import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { InstagramIcon } from '../components/ui/InstagramIcon'
import { ScrollReveal } from '../components/ui/ScrollReveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { AdmissionForm } from '../components/contact/AdmissionForm'
import { Button } from '../components/ui/Button'
import { SITE } from '../data/site'
import { usePageMeta } from '../hooks/usePageMeta'

function ContactCard({
  icon,
  title,
  body,
}: {
  icon: ReactNode
  title: string
  body: ReactNode
}) {
  return (
    <motion.div
      className="rounded-2xl bg-white p-5 shadow-md ring-1 ring-plum/5"
      initial={{ opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
    >
      <div className="flex gap-3">
        <div className="rounded-xl bg-cream-dark p-2">{icon}</div>
        <div>
          <p className="font-display font-bold text-plum">{title}</p>
          <div className="mt-1">{body}</div>
        </div>
      </div>
    </motion.div>
  )
}

export function Contact() {
  usePageMeta(
    'Contact & Admissions',
    'Your Lill One — 1 Nambiyar Street, Old Pallavaram. Call, WhatsApp, or email for admissions.',
  )

  return (
    <>
      <section className="bg-gradient-to-b from-blush/30 to-cream py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <SectionHeading
            eyebrow="Contact"
            title="Contact & admissions"
            description="We welcome visits, calls, and messages — share your program interest and we'll guide you."
          />
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 md:px-6 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <ScrollReveal className="space-y-6">
              <ContactCard
                icon={<MapPin className="h-5 w-5 text-sky-deep" />}
                title="Address"
                body={<span className="text-sm text-muted">{SITE.address}</span>}
              />
              <ContactCard
                icon={<Clock className="h-5 w-5 text-brand-pink" />}
                title="Hours"
                body={
                  <div className="text-sm text-muted">
                    <p>{SITE.hoursSummary}</p>
                    <p className="mt-1">{SITE.hoursNote}</p>
                  </div>
                }
              />
              <ContactCard
                icon={<Phone className="h-5 w-5 text-plum" />}
                title="Phone"
                body={
                  <a
                    href={SITE.phoneTel}
                    className="font-semibold text-plum hover:text-brand-pink"
                  >
                    {SITE.phone}
                  </a>
                }
              />
              <ContactCard
                icon={<Mail className="h-5 w-5 text-brand-pink" />}
                title="Email"
                body={
                  <a
                    href={`mailto:${SITE.email}`}
                    className="font-semibold text-plum hover:text-brand-pink"
                  >
                    {SITE.email}
                  </a>
                }
              />
              <ContactCard
                icon={<MessageCircle className="h-5 w-5 text-[#25D366]" />}
                title="WhatsApp"
                body={
                  <a
                    href={SITE.whatsappUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="font-semibold text-plum hover:text-brand-pink"
                  >
                    {SITE.whatsapp}
                  </a>
                }
              />
              <ContactCard
                icon={<InstagramIcon className="h-5 w-5 text-brand-pink" />}
                title="Instagram"
                body={
                  <a
                    href={SITE.instagram}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="font-semibold text-plum hover:text-brand-pink"
                  >
                    {SITE.instagramHandle}
                  </a>
                }
              />
              <Button href={SITE.whatsappUrl} external variant="whatsapp" className="w-full">
                Quick WhatsApp enquiry
              </Button>
            </ScrollReveal>

            <ScrollReveal delay={0.1} className="mt-10">
              <div className="overflow-hidden rounded-3xl ring-1 ring-plum/10">
                <iframe
                  title="Your Lill One on Google Maps"
                  src={SITE.mapsEmbedUrl}
                  className="aspect-video w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <a
                  href={SITE.mapsLink}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="block bg-white px-4 py-3 text-center text-sm font-semibold text-brand-pink hover:bg-cream"
                >
                  Open in Google Maps
                </a>
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-3">
            <AdmissionForm />
          </div>
        </div>
      </section>

      <section className="border-t border-plum/5 bg-plum-deep py-14 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-4 md:px-6">
          <div>
            <h2 className="font-display text-2xl font-bold">Follow our journey</h2>
            <p className="mt-2 max-w-md text-sm text-white/80">
              Classrooms, daycare routines, and celebration days — shared daily on Instagram.
            </p>
          </div>
          <Button href={SITE.instagram} external variant="primary">
            Open Instagram profile
          </Button>
        </div>
      </section>
    </>
  )
}