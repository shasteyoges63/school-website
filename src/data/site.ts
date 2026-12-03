import type { VisualVariant } from '../components/ui/BrandVisual'

export const SITE = {
  name: 'Your Lill One',
  tagline: 'Preschool · Daycare · After-School',
  location: 'Old Pallavaram, Chennai',
  area: 'Tiruthani Nagar',
  email: 'yourlillone@gmail.com',
  phone: '+91 97910 11630',
  phoneTel: 'tel:+919791011630',
  whatsapp: '+91 72002 30929',
  whatsappUrl: 'https://wa.me/917200230929',
  instagram: 'https://www.instagram.com/yourlillone/',
  instagramHandle: '@yourlillone',
  facebook: 'https://www.facebook.com/profile.php?id=346987555174393',
  bio: 'Providing top-notch daycare, preschool, PreKG, LKG, UKG, and after-school care in Pallavaram — nurturing young minds with creative learning and safety.',
  address:
    '1, Nambiyar Street, Tiruthani Nagar, Old Pallavaram, Chennai, Tamil Nadu 600117',
  hoursSummary: 'Monday–Friday · 9:30 AM – 8:00 PM',
  hoursNote: 'Saturday & Sunday closed. Holiday timings may vary — contact us to confirm.',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=12.954252,80.170524&hl=en&z=16&ie=UTF8&iwloc=&output=embed',
  mapsLink:
    'https://www.google.com/maps/search/?api=1&query=12.954252,80.170524',
} as const

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Programs', to: '/programs' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
] as const

type ProgramItem = {
  id: string
  title: string
  short: string
  visual: VisualVariant
}

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'playgroup',
    title: 'Playgroup',
    short: 'Gentle first steps into group learning, songs, and shared play.',
    visual: 'creative',
  },
  {
    id: 'nursery',
    title: 'Nursery',
    short: 'Rhymes, stories, and sensory exploration in a calm routine.',
    visual: 'classroom',
  },
  {
    id: 'prekg',
    title: 'PreKG',
    short: 'Curiosity, language, and early numeracy through themed activities.',
    visual: 'programs',
  },
  {
    id: 'lkg',
    title: 'LKG',
    short: 'Structured readiness with creativity at the centre.',
    visual: 'classroom',
  },
  {
    id: 'ukg',
    title: 'UKG',
    short: 'Confidence, communication, and foundation skills for school.',
    visual: 'programs',
  },
  {
    id: 'afterschool',
    title: 'After-School Care',
    short: 'Safe, engaging care with activities beyond the school day.',
    visual: 'care',
  },
]

export const PROGRAM_OPTIONS = PROGRAMS.map((p) => p.title)

type ActivityItem = {
  title: string
  description: string
  visual: VisualVariant
}

export const ACTIVITIES: ActivityItem[] = [
  {
    title: 'Arts & Crafts',
    description: 'Colour, texture, and imagination in every little project.',
    visual: 'creative',
  },
  {
    title: 'Music & Dance',
    description: 'Rhythm, movement, and joyful self-expression.',
    visual: 'celebration',
  },
  {
    title: 'Sports & Outdoor Play',
    description: 'Fresh air, teamwork, and active young explorers.',
    visual: 'outdoor',
  },
  {
    title: 'Celebrations & Events',
    description: 'Republic Day, themed days, and memory-making moments.',
    visual: 'celebration',
  },
]

type ServiceItem = {
  title: string
  description: string
  visual: VisualVariant
}

export const SERVICES: ServiceItem[] = [
  {
    title: 'Daycare Services',
    description:
      'Full-day and extended-hours care in Old Pallavaram for working families — warm supervision and engaging routines.',
    visual: 'care',
  },
  {
    title: 'Early Childhood Development',
    description:
      'Age-appropriate milestones supported through play, language, and social experiences.',
    visual: 'programs',
  },
  {
    title: 'Activity-Based Learning',
    description:
      'Hands-on centres and themed activities that keep children curious and confident.',
    visual: 'classroom',
  },
  {
    title: 'Creative Learning',
    description:
      'Art, storytelling, and open-ended play — learning that feels natural and fun.',
    visual: 'creative',
  },
  {
    title: 'Indoor & Outdoor Activities',
    description:
      'Balanced time for movement, exploration, and calm focus indoors and outside.',
    visual: 'outdoor',
  },
  {
    title: 'Social & Communication Growth',
    description:
      'Friendship, sharing, and expressive confidence in a nurturing peer group.',
    visual: 'classroom',
  },
  {
    title: 'Parent Engagement',
    description:
      'Clear updates and open channels so you stay connected to your child’s day.',
    visual: 'services',
  },
  {
    title: 'Special Celebrations',
    description:
      'Festivals, cultural days, and occasional events — follow along on Instagram.',
    visual: 'celebration',
  },
]

export const TRUST_HIGHLIGHTS = [
  {
    title: 'Rooted in Old Pallavaram',
    text: 'A neighbourhood preschool and daycare on Nambiyar Street, Tiruthani Nagar — easy for local families.',
  },
  {
    title: 'Trusted by parents',
    text: 'Highly rated by families who value creative learning, safety, and consistent care.',
  },
  {
    title: 'Open on weekdays',
    text: 'Monday through Friday, 9:30 AM to 8:00 PM — daycare and after-school support for busy schedules.',
  },
] as const