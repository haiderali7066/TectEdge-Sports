import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { FiArrowRight, FiCheck, FiMapPin, FiMessageCircle, FiPackage } from 'react-icons/fi'
import { COMPANY } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'About Tectedge Sports',
  description: 'Meet Tectedge Sports, a Sialkot-based manufacturing partner for custom gloves, footballs and sportswear.',
  alternates: { canonical: '/about' },
}

const principles = [
  { icon: FiMessageCircle, title: 'Talk through the details', description: 'Start with a real conversation about your product, customers and priorities.' },
  { icon: FiPackage, title: 'Review before production', description: 'Develop and refine a sample so the details are clear before moving ahead.' },
  { icon: FiMapPin, title: 'Work with our Sialkot team', description: 'Speak directly with the people helping shape your manufacturing brief.' },
]

export default function About() {
  return <main>
    <section className="bg-foreground py-16 text-background md:py-24"><div className="mx-auto max-w-screen-2xl px-5 sm:px-8"><p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-light">About Tectedge Sports</p><h1 className="mt-4 max-w-4xl text-balance text-4xl font-bold tracking-tight md:text-6xl">A manufacturing partner for the products you want to put your name on.</h1><p className="mt-6 max-w-2xl text-base leading-relaxed text-background/75 md:text-lg">We&apos;re based in Sialkot, Pakistan, and work with businesses developing custom gloves, footballs and sportswear. Bring us a clear spec, a sample or the start of an idea.</p></div></section>
    <section className="bg-background py-16 md:py-24"><div className="mx-auto grid max-w-screen-2xl items-center gap-9 px-5 sm:px-8 md:grid-cols-2 md:gap-16"><div className="relative aspect-[4/3] overflow-hidden"><Image src="/images/about-company.jpg" alt="Tectedge Sports company and manufacturing team" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" /></div><div><p className="eyebrow">A practical way to get started</p><h2 className="mt-3 text-balance text-3xl font-bold tracking-tight md:text-4xl">Clear steps. Open communication.</h2><p className="mt-5 leading-relaxed text-muted-foreground">Every project has its own requirements. We take time to understand yours, talk through product details, and work with you on samples before production decisions are made.</p><ul className="mt-6 flex flex-col gap-4">{['Discuss your product and intended market', 'Explore materials, fit, construction and branding', 'Review a sample and agree on the next steps'].map((item) => <li key={item} className="flex items-start gap-3 text-sm font-semibold"><FiCheck className="mt-0.5 shrink-0 text-brand" aria-hidden="true"/>{item}</li>)}</ul><Link href="/manufacturing-process" className="mt-8 inline-flex items-center gap-3 border-b border-brand pb-2 text-sm font-bold">See how we work <FiArrowRight aria-hidden="true" /></Link></div></div></section>
    <section className="bg-muted py-16 md:py-20"><div className="mx-auto max-w-screen-2xl px-5 sm:px-8"><p className="eyebrow">What you can expect</p><h2 className="mt-3 max-w-2xl text-balance text-3xl font-bold tracking-tight md:text-4xl">A relationship built around the work.</h2><div className="mt-9 grid gap-5 md:grid-cols-3">{principles.map(({ icon: Icon, title, description }) => <article key={title} className="border border-border bg-background p-6 sm:p-7"><Icon className="text-brand" size={23} aria-hidden="true"/><h3 className="mt-5 text-lg font-bold">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p></article>)}</div></div></section>
    <section className="bg-background py-16 md:py-20"><div className="mx-auto flex max-w-screen-2xl flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-end md:justify-between"><div><p className="eyebrow">Start with a conversation</p><h2 className="mt-3 max-w-2xl text-balance text-3xl font-bold tracking-tight md:text-4xl">Have a product in mind?</h2><p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">Tell us what you&apos;re working on and we&apos;ll help you figure out a practical next step.</p></div><Link href="/contact" className="inline-flex items-center justify-center gap-3 self-start bg-brand px-6 py-4 text-sm font-bold text-background md:self-auto">Talk to our team <FiArrowRight aria-hidden="true" /></Link></div></section>
  </main>
}
