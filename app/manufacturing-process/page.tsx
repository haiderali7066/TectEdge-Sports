import type { Metadata } from 'next'
import Link from 'next/link'
import { FiArrowRight, FiCheck } from 'react-icons/fi'
import TimelineStep from '@/components/timeline-step'
import { MANUFACTURING_STEPS } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Our Manufacturing Process',
  description: 'See how Tectedge Sports works with your team from first inquiry and sampling through production and shipping.',
  alternates: { canonical: '/manufacturing-process' },
}

const commitments = [
  { title: 'Understand the brief', description: 'We start by discussing the product, its use and the specifications you have in mind.' },
  { title: 'Review before moving ahead', description: 'Work through a sample and confirm the details before production begins.' },
  { title: 'Stay connected', description: 'Keep communication open as the project moves through its agreed stages.' },
]

export default function ManufacturingProcess() {
  return <main>
    <section className="bg-foreground py-16 text-background md:py-24"><div className="mx-auto max-w-screen-2xl px-5 sm:px-8"><p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-light">From first conversation to delivery</p><h1 className="mt-4 max-w-4xl text-balance text-4xl font-bold tracking-tight md:text-6xl">A clear process, with room to get the details right.</h1><p className="mt-6 max-w-2xl text-base leading-relaxed text-background/75 md:text-lg">Every product has its own requirements. These are the typical stages we work through together.</p></div></section>
    <section className="bg-background py-16 md:py-20"><div className="mx-auto max-w-3xl px-5 sm:px-8"><p className="eyebrow">The steps</p><h2 className="mt-3 text-balance text-3xl font-bold tracking-tight md:text-4xl">How a project moves forward</h2><div className="mt-10">{MANUFACTURING_STEPS.map((step, index) => <TimelineStep key={step.step} {...step} isLast={index === MANUFACTURING_STEPS.length - 1} />)}</div></div></section>
    <section className="bg-muted py-16 md:py-20"><div className="mx-auto max-w-screen-2xl px-5 sm:px-8"><p className="eyebrow">What guides the work</p><h2 className="mt-3 max-w-2xl text-balance text-3xl font-bold tracking-tight md:text-4xl">The important decisions stay in view.</h2><div className="mt-9 grid gap-5 md:grid-cols-3">{commitments.map((item) => <article key={item.title} className="border border-border bg-background p-6 sm:p-7"><FiCheck className="text-brand" size={22} aria-hidden="true"/><h3 className="mt-5 text-lg font-bold">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.description}</p></article>)}</div></div></section>
    <section className="bg-background py-16 md:py-20"><div className="mx-auto flex max-w-screen-2xl flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-end md:justify-between"><div><p className="eyebrow">Every project is different</p><h2 className="mt-3 max-w-2xl text-balance text-3xl font-bold tracking-tight md:text-4xl">Have a question about your timeline?</h2><p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">Product complexity, specifications and order details can affect timings. Talk with us about your project.</p></div><Link href="/contact" className="inline-flex items-center justify-center gap-3 self-start bg-brand px-6 py-4 text-sm font-bold text-background md:self-auto">Discuss your project <FiArrowRight aria-hidden="true" /></Link></div></section>
  </main>
}
