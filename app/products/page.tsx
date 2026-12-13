import type { Metadata } from 'next'
import Link from 'next/link'
import ProductCard from '@/components/product-card'
import { getProducts } from '@/lib/products'

export const metadata: Metadata = {
  title: 'Custom Gloves, Footballs & Sportswear',
  description: 'Explore 10 custom glove styles, 4 football designs, and 5 hoodie and tracksuit options made for your brand by Tectedge Sports in Sialkot, Pakistan.',
  alternates: { canonical: '/products' },
}

const sections = [
  {
    group: 'gloves',
    eyebrow: 'Our specialty',
    title: 'Performance gloves, made your way.',
    description: 'From dependable training essentials to technical sports and work gloves, each style can be developed around your fit, materials, branding and market.',
  },
  {
    group: 'footballs',
    eyebrow: 'Match ready',
    title: 'Football designs built for the game.',
    description: 'Choose a starting construction and tailor the panel layout, surface finish, color story and branding for your club, league or retail range.',
  },
  {
    group: 'hoodies',
    eyebrow: 'Custom apparel',
    title: 'Hoodies and tracksuits with your identity.',
    description: 'Build a cohesive off-pitch and training collection with considered fabrics, clean finishing, and custom decoration options.',
  },
  {
    group: 'other-apparel',
    eyebrow: 'More from our workshop',
    title: 'Sportswear and everyday apparel.',
    description: 'Explore additional activewear and branded apparel options to round out your product range.',
  },
] as const

export default async function ProductsPage() {
  const products = await getProducts()

  return (
    <main>
      <section className="bg-foreground text-background">
        <div className="mx-auto grid max-w-screen-2xl gap-12 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <p className="eyebrow text-brand-light">Product development & manufacturing</p>
            <h1 className="mt-5 max-w-4xl text-balance text-4xl font-bold tracking-tight md:text-6xl">The right product is where a strong brand begins.</h1>
            <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-background/75 md:text-lg">Explore our core range of custom gloves, footballs and apparel. Each collection is a starting point for a product shaped around your customers and your brand.</p>
            <Link href="/contact" className="mt-8 inline-flex items-center gap-3 bg-brand px-6 py-4 text-sm font-bold text-background transition-opacity hover:opacity-90">Talk through your brief <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="grid grid-cols-3 border-y border-background/20 py-6">
            {[['10', 'glove styles'], ['4', 'football designs'], ['5', 'hoodie & tracksuit options']].map(([count, label]) => <div className="px-3 first:pl-0" key={label}><p className="text-3xl font-bold md:text-4xl">{count}</p><p className="mt-2 text-xs leading-relaxed text-background/65 md:text-sm">{label}</p></div>)}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-screen-2xl px-5 sm:px-8">
        {sections.map((section) => {
          const items = products.filter((product) => product.group === section.group)
          if (!items.length) return null
          return (
            <section key={section.group} id={section.group} className="border-b border-border py-16 md:py-20 scroll-mt-24" aria-labelledby={`${section.group}-heading`}>
              <div className="mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                <div>
                  <p className="eyebrow">{section.eyebrow} <span className="ml-2 text-muted-foreground">{String(items.length).padStart(2, '0')} styles</span></p>
                  <h2 id={`${section.group}-heading`} className="mt-3 max-w-3xl text-balance text-3xl font-bold tracking-tight md:text-4xl">{section.title}</h2>
                  <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground">{section.description}</p>
                </div>
                <Link href="/contact" className="shrink-0 text-sm font-bold text-brand underline-offset-4 hover:underline">Request a custom sample ↗</Link>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((product) => <ProductCard key={product.slug} slug={product.slug} name={product.title} image={product.image} shortDescription={product.shortDescription} />)}
              </div>
            </section>
          )
        })}
      </div>

      <section className="bg-muted">
        <div className="mx-auto grid max-w-screen-2xl gap-8 px-5 py-16 sm:px-8 md:py-20 lg:grid-cols-[1fr_auto] lg:items-center">
          <div><p className="eyebrow">From brief to bulk production</p><h2 className="mt-3 max-w-2xl text-balance text-3xl font-bold tracking-tight md:text-4xl">Have a product in mind that you don&apos;t see here?</h2><p className="mt-4 max-w-2xl text-pretty leading-relaxed text-muted-foreground">Share a sketch, reference sample or a few notes. Our team can help you shape specifications, select materials, develop a sample and plan the production run.</p></div>
          <Link href="/contact" className="inline-flex items-center justify-center gap-3 bg-brand px-6 py-4 text-sm font-bold text-background hover:opacity-90">Start a product brief <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </main>
  )
}
