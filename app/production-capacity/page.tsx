import type { Metadata } from 'next'
import Link from 'next/link'
import { FiArrowRight } from 'react-icons/fi'
import { PRODUCTION_CAPACITY } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Production Capacity',
  description: 'Explore Tectedge Sports production capacity for gloves and apparel and discuss your product requirements with our team.',
  alternates: { canonical: '/production-capacity' },
}

const considerations = [
  { title: 'Product mix', description: 'Requirements vary across glove, apparel and other sports goods styles.' },
  { title: 'Specifications', description: 'Materials, sizes and finishing details help shape the production plan.' },
  { title: 'Project schedule', description: 'Share your target dates early so the team can discuss a suitable timeline.' },
]

export default function ProductionCapacity() {
  return <main>
    <section className="bg-foreground py-16 text-background md:py-24"><div className="mx-auto max-w-screen-2xl px-5 sm:px-8"><p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-light">Planning your product range</p><h1 className="mt-4 max-w-4xl text-balance text-4xl font-bold tracking-tight md:text-6xl">Production capacity that starts with a practical conversation.</h1><p className="mt-6 max-w-2xl text-base leading-relaxed text-background/75 md:text-lg">Explore the capacity figures currently listed for our glove and apparel categories. Talk with us to discuss how your specific products and quantities fit.</p></div></section>
    <section className="bg-background py-16 md:py-20"><div className="mx-auto grid max-w-screen-2xl gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-12">{[
      { id: 'gloves-capacity', title: 'Gloves production', items: PRODUCTION_CAPACITY.gloves, total: '2,750,000', unit: 'pairs annually' },
      { id: 'apparel-capacity', title: 'Apparel production', items: PRODUCTION_CAPACITY.apparel, total: '3,900,000', unit: 'pieces annually' },
    ].map((category) => <section key={category.id} aria-labelledby={category.id}><h2 id={category.id} className="text-2xl font-bold">{category.title}</h2><div className="mt-6 flex flex-col gap-3">{category.items.map((item) => <div key={item.name} className="flex flex-col gap-1 border border-border bg-muted p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-5"><span className="font-medium">{item.name}</span><span className="text-lg font-bold sm:text-xl">{item.capacity}</span></div>)}</div><div className="mt-4 bg-foreground p-5 text-background sm:p-6"><p className="text-sm font-semibold text-background/75">Listed combined capacity</p><p className="mt-2 text-2xl font-bold sm:text-3xl">{category.total} <span className="text-sm font-medium text-background/75">{category.unit}</span></p></div></section>)}</div></section>
    <section className="bg-muted py-16 md:py-20"><div className="mx-auto max-w-screen-2xl px-5 sm:px-8"><p className="eyebrow">Planning together</p><h2 className="mt-3 max-w-2xl text-balance text-3xl font-bold tracking-tight md:text-4xl">What shapes the right production plan?</h2><div className="mt-9 grid gap-5 md:grid-cols-3">{considerations.map((item) => <article key={item.title} className="border border-border bg-background p-6 sm:p-7"><h3 className="text-lg font-bold">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.description}</p></article>)}</div></div></section>
    <section className="bg-background py-16 md:py-20"><div className="mx-auto flex max-w-screen-2xl flex-col gap-6 px-5 sm:px-8 md:flex-row md:items-end md:justify-between"><div><p className="eyebrow">Have an order in mind?</p><h2 className="mt-3 max-w-2xl text-balance text-3xl font-bold tracking-tight md:text-4xl">Let&apos;s discuss the details.</h2><p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">Share your product mix, quantity and requirements. We&apos;ll talk through what the project involves.</p></div><Link href="/contact" className="inline-flex items-center justify-center gap-3 self-start bg-brand px-6 py-4 text-sm font-bold text-background md:self-auto">Discuss your order <FiArrowRight aria-hidden="true" /></Link></div></section>
  </main>
}
