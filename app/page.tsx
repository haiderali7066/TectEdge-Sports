import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { FiArrowRight, FiCheck, FiGlobe, FiLayers, FiMessageSquare } from 'react-icons/fi'
import { getProducts } from '@/lib/products'
import HomeSections from '@/components/home-sections'
import { COMPANY } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Custom Sports Gloves & Sportswear Manufacturer in Sialkot',
  description:
    'Work with Tectedge Sports on custom gloves, footballs and sportswear. From first sample to production, our Sialkot team keeps your brand close to every detail.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Custom Sports Gloves & Sportswear | Tectedge Sports',
    description:
      'Custom gloves, footballs and sportswear, made with your brand in mind by our team in Sialkot, Pakistan.',
    url: '/',
    type: 'website',
  },
}

const productGroups = [
  { id: 'gloves', title: 'Custom gloves', label: 'Training, sport & work' },
  { id: 'footballs', title: 'Custom footballs', label: 'Match & training' },
  { id: 'hoodies', title: 'Hoodies & tracksuits', label: 'Teamwear & off-pitch' },
  { id: 'other-apparel', title: 'Sportswear & apparel', label: 'Activewear & essentials' },
] as const

export default async function Home() {
  const products = await getProducts()
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: COMPANY.name,
    description: COMPANY.description,
    url: 'https://tectedgesports.com',
    email: COMPANY.email,
    telephone: COMPANY.phone,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Sialkot',
      addressCountry: 'PK',
    },
  }

  return <main>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, '\\u003c') }}
    />
    <section className="relative isolate flex min-h-[560px] items-center overflow-hidden bg-foreground text-background md:min-h-[670px]">
      <Image src="/images/hero-factory.jpg" alt="Sports goods being made at a Sialkot workshop" fill priority className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-foreground via-foreground/90 to-foreground/30" />
      <div className="mx-auto w-full max-w-screen-2xl px-5 py-16 sm:px-8 md:py-24"><div className="max-w-3xl">
        <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-background/80"><span className="h-px w-10 bg-brand" /> Made in Sialkot. Made for your next idea.</p>
        <h1 className="text-balance text-4xl font-black leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">Good gear starts<br /><span className="text-brand-light">with a good partner.</span></h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-background/80 md:mt-7 md:text-lg">Have a sketch, a sample, or just the start of an idea? We&apos;ll talk it through with you and help shape it into gloves, footballs and sportswear your brand can call its own.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"><Link href="/products" className="inline-flex items-center justify-center gap-5 bg-brand px-6 py-4 text-sm font-bold text-background hover:opacity-90">Explore our products <FiArrowRight aria-hidden="true" /></Link><Link href="/contact" className="inline-flex items-center justify-center gap-5 border border-background/60 px-6 py-4 text-sm font-bold text-background hover:bg-background/10">Talk to our team <FiArrowRight aria-hidden="true" /></Link></div>
      </div></div>
      <div className="absolute bottom-0 right-0 hidden border-l border-t border-background/20 bg-foreground/70 px-8 py-5 text-xs font-semibold uppercase tracking-widest text-background/80 lg:block">Gloves / Footballs / Apparel</div>
    </section>
    <section className="border-b border-border bg-background"><div className="mx-auto grid max-w-screen-2xl gap-6 px-5 py-7 sm:px-8 md:grid-cols-3 md:py-8">{[{ icon: FiLayers, title: 'Built around your brief', text: 'Talk through materials, details and branding.' }, { icon: FiMessageSquare, title: 'A human process', text: 'Keep close to the decisions from sample onward.' }, { icon: FiGlobe, title: 'Made in Sialkot', text: 'Work directly with a sports goods manufacturing team.' }].map(({ icon: Icon, title, text }) => <div key={title} className="flex items-start gap-4"><Icon className="mt-1 shrink-0 text-brand" size={22} aria-hidden="true"/><div><h2 className="font-bold">{title}</h2><p className="mt-1 text-sm leading-6 text-muted-foreground">{text}</p></div></div>)}</div></section>
    <section className="bg-background py-16 md:py-24"><div className="mx-auto max-w-screen-2xl px-5 sm:px-8"><div className="mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="eyebrow">What we make</p><h2 className="mt-3 text-balance text-3xl font-bold tracking-tight md:text-5xl">A full range, shaped around your brand.</h2><p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">Explore every product family, then open the catalog to find the style that fits your brief.</p></div><Link href="/products" className="inline-flex items-center gap-3 self-start border-b border-brand pb-2 text-sm font-bold md:self-auto">Browse the full catalog <FiArrowRight aria-hidden="true" /></Link></div>
      <div className="grid gap-6 sm:grid-cols-2">{productGroups.map((group) => {
        const product = products.find((item) => item.group === group.id)
        if (!product) return null
        const count = products.filter((item) => item.group === group.id).length
        return <Link key={group.id} href={`/products#${group.id}`} className="group">
          <div className="relative aspect-[5/4] overflow-hidden bg-muted sm:aspect-[4/3]"><Image src={product.image} alt={`${product.title} product example`} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" /><div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/10 to-transparent"/><div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-background sm:p-7"><div><p className="mb-2 text-xs font-bold uppercase tracking-widest text-background/75">{group.label} · {count} {count === 1 ? 'style' : 'styles'}</p><h3 className="text-2xl font-bold sm:text-3xl">{group.title}</h3></div><FiArrowRight className="mb-1 shrink-0" size={23} aria-hidden="true" /></div></div>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">{product.shortDescription}</p>
        </Link>
      })}</div>
    </div></section>
    <section className="bg-muted py-16 md:py-24"><div className="mx-auto grid max-w-screen-2xl items-center gap-9 px-5 sm:px-8 md:grid-cols-2 md:gap-16"><div className="relative aspect-[4/3] overflow-hidden"><Image src="/images/partnership-meeting.jpg" alt="Coworkers collaborating around a table in a studio office" fill sizes="(max-width: 768px) 100vw, (max-width: 1536px) 50vw, 768px" className="object-cover" /><a href="https://unsplash.com" target="_blank" rel="noreferrer" className="absolute bottom-3 right-3 bg-foreground/80 px-3 py-2 text-xs font-medium text-background underline-offset-4 hover:underline">Photo via Unsplash</a></div><div><p className="eyebrow">A partner, not a middle step</p><h2 className="mt-3 text-balance text-3xl font-bold tracking-tight md:text-5xl">Good products start with good conversations.</h2><p className="mt-5 leading-relaxed text-muted-foreground">Based in Sialkot, we work with businesses that care about the details. Whether you&apos;re developing a new product or growing an established range, our team is here to understand what you need and help you move forward.</p><ul className="mt-6 flex flex-col gap-4">{['Product development and sampling', 'Materials, colors and branding discussed together', 'A clear route from approved sample to production'].map((item) => <li className="flex items-start gap-3 text-sm font-semibold" key={item}><FiCheck className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />{item}</li>)}</ul><Link href="/about" className="mt-8 inline-flex items-center gap-3 border-b border-brand pb-2 text-sm font-bold">Meet Tectedge Sports <FiArrowRight aria-hidden="true" /></Link></div></div></section>
    <HomeSections />
  </main>
}
