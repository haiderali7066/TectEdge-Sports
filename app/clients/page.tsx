import type { Metadata } from 'next'
import Link from 'next/link'
import { FiArrowRight } from 'react-icons/fi'

export const metadata: Metadata = { title: 'Who We Work With', description: 'Manufacturing support for fitness brands, retailers, wholesalers and growing businesses.', alternates: { canonical: '/clients' } }
const partners = [
  { title: 'Fitness brands', description: 'Develop gloves and apparel that feel at home in your collection.' },
  { title: 'Online sellers', description: 'Build a product range with details that reflect your brand.' },
  { title: 'Wholesalers', description: 'Discuss product specifications and production requirements with our team.' },
  { title: 'Growing businesses', description: 'Turn a new idea into a considered sample and a production plan.' },
]
export default function Clients() {
  return <main><section className="bg-foreground py-20 text-background md:py-28"><div className="mx-auto max-w-screen-2xl px-5 sm:px-8"><p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-light">Working together</p><h1 className="mt-4 max-w-3xl text-balance text-4xl font-bold tracking-tight md:text-6xl">Built around your ambitions.</h1><p className="mt-6 max-w-2xl text-lg leading-relaxed text-background/75">Every brand has a different story. We’re here to help you make products that fit yours.</p></div></section><section className="bg-background py-20 md:py-28"><div className="mx-auto max-w-screen-2xl px-5 sm:px-8"><p className="eyebrow">Our partners</p><h2 className="mt-3 text-3xl font-bold md:text-4xl">Who we work with</h2><div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{partners.map((partner) => <article key={partner.title} className="border border-border p-7"><h3 className="text-xl font-bold">{partner.title}</h3><p className="mt-4 text-sm leading-6 text-muted-foreground">{partner.description}</p></article>)}</div><div className="mt-16 border-t border-border pt-10"><h2 className="text-2xl font-bold">Let’s talk about what you’re making.</h2><p className="mt-3 text-muted-foreground">Share your ideas and requirements with our team.</p><Link href="/contact" className="mt-6 inline-flex items-center gap-3 border-b border-brand pb-2 text-sm font-bold">Start a conversation <FiArrowRight /></Link></div></div></section></main>
}
