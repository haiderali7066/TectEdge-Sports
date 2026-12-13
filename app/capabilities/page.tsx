import type { Metadata } from 'next'
import Link from 'next/link'
import { FiArrowRight, FiCheck } from 'react-icons/fi'
import CapabilityCard from '@/components/capability-card'
import { CAPABILITIES } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Sports Manufacturing Capabilities',
  description: 'Explore Tectedge Sports product development, sampling, custom manufacturing and production support.',
  alternates: { canonical: '/capabilities' },
}

const stages = [
  { title: 'Develop the product', description: 'Talk through construction, materials, fit, decoration and the details that matter to your customers.' },
  { title: 'Make a sample', description: 'Review a physical sample against your brief and discuss adjustments before confirming production.' },
  { title: 'Plan production', description: 'Agree on the specification and requirements, then align on the production plan with our team.' },
]

export default function Capabilities() {
  return <main>
    <section className="bg-foreground py-16 text-background md:py-24"><div className="mx-auto max-w-screen-2xl px-5 sm:px-8"><p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-light">How we can help</p><h1 className="mt-4 max-w-4xl text-balance text-4xl font-bold tracking-tight md:text-6xl">From the first product idea to a production-ready brief.</h1><p className="mt-6 max-w-2xl text-base leading-relaxed text-background/75 md:text-lg">Bring us your requirements, reference products or early concepts. We&apos;ll work through the practical details with you.</p></div></section>
    <section className="bg-background py-16 md:py-20"><div className="mx-auto max-w-screen-2xl px-5 sm:px-8"><p className="eyebrow">Our capabilities</p><h2 className="mt-3 max-w-2xl text-balance text-3xl font-bold tracking-tight md:text-4xl">Support for each part of the process.</h2><div className="mt-9 grid gap-5 sm:grid-cols-2">{CAPABILITIES.map((capability) => <CapabilityCard key={capability.id} {...capability} />)}</div></div></section>
    <section className="bg-muted py-16 md:py-20"><div className="mx-auto max-w-screen-2xl px-5 sm:px-8"><p className="eyebrow">A considered workflow</p><h2 className="mt-3 max-w-2xl text-balance text-3xl font-bold tracking-tight md:text-4xl">Make decisions with the product in front of you.</h2><div className="mt-9 grid gap-6 md:grid-cols-3">{stages.map((stage) => <article key={stage.title} className="border-t border-border pt-5"><h3 className="text-lg font-bold">{stage.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{stage.description}</p></article>)}</div></div></section>
    <section className="bg-background py-16 md:py-20"><div className="mx-auto grid max-w-screen-2xl gap-8 px-5 sm:px-8 md:grid-cols-2 md:items-start"><div><p className="eyebrow">Care in the details</p><h2 className="mt-3 text-balance text-3xl font-bold tracking-tight md:text-4xl">A product is more than its logo.</h2><p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">Materials, construction, fit and finishing all shape how a product feels. Talk with our team about the options available for your range.</p></div><ul className="flex flex-col gap-4 border-y border-border py-6">{['Product materials and construction', 'Color, branding and finishing choices', 'Sample review and next-step planning'].map((item) => <li key={item} className="flex items-start gap-3 text-sm font-semibold"><FiCheck className="mt-0.5 shrink-0 text-brand" aria-hidden="true"/>{item}</li>)}</ul></div></section>
    <section className="bg-muted py-16 md:py-20"><div className="mx-auto flex max-w-screen-2xl flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-end md:justify-between"><div><p className="eyebrow">Have a specific requirement?</p><h2 className="mt-3 max-w-2xl text-balance text-3xl font-bold tracking-tight md:text-4xl">Let&apos;s work through your brief.</h2><p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">Share your idea, reference sample or product requirements with our team.</p></div><Link href="/contact" className="inline-flex items-center justify-center gap-3 self-start bg-brand px-6 py-4 text-sm font-bold text-background md:self-auto">Tell us what you need <FiArrowRight aria-hidden="true" /></Link></div></section>
  </main>
}
