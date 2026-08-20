export type SiteMode = 'single' | 'multi'
export type Theme = { id: string; name: string; preview: string; colors: Record<string, string> }
export type Service = { name: string; description: string; price: string; meta: string; icon: string }
export type SiteConfig = {
  title: string; sector: string; designVariant: string; siteMode: SiteMode; defaultTheme: string; announcement: string; badge: string
  reviewSummary: string; reviewLabel: string; nav: { id: string; label: string }[]
  servicesIntro: { kicker: string; title: string; copy: string }
  hero: { eyebrow: string; title: string; accent: string; title2: string; copy: string; image: string; primary: string; secondary: string; noteLabel: string; note: string }
  stats: { value: string; label: string }[]; services: Service[]
  about: { kicker: string; title: string; copy: string; points: string[] }
  process: { kicker: string; title: string; steps: { title: string; copy: string }[] }
  conversion: { eyebrow: string; title: string; copy: string; primary: string; secondary: string }
  galleryIntro: { kicker: string; title: string; copy: string }
  testimonialsIntro: { kicker: string; title: string; copy: string }
  artists: { name: string; role: string; specialty: string; image: string }[]
  gallery: string[]; testimonials: { name: string; quote: string }[]
  faq: { kicker: string; title: string; copy: string; items: { question: string; answer: string }[] }
  contact: { phone: string; whatsapp: string; email: string; address: string; instagram: string; mapUrl: string }
  hours: { day: string; time: string }[]
  form: { title: string; copy: string; button: string; fields: string[] }
  themes: Theme[]
}
