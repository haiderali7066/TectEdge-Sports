import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { FiArrowDownRight, FiArrowRight, FiCheck, FiGlobe, FiLayers, FiMessageSquare } from 'react-icons/fi'
import { cms } from '@/lib/cms'
import HomeSections from '@/components/home-sections'
import { COMPANY } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Custom Sports Gloves & Sportswear Manufacturer in Sialkot',
  description:
    'Work with Tectedge Sports on custom fitness gloves, boxing gloves, and sportswear. From early samples to production, our Sialkot team keeps your brand close to every detail.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Custom Sports Gloves & Sportswear | Tectedge Sports',
    description:
      'Custom gloves and sportswear, made with your brand in mind by our team in Sialkot, Pakistan.',
    url: '/',
    type: 'website',
  },
}

export default async function Home() {
  const categories = (await cms.getEntries('featured')).sort((a, b) => a.data.order - b.data.order)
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

  return <div>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, '\\u003c') }}
    />
    <section className="relative isolate flex min-h-[620px] items-center overflow-hidden bg-foreground text-background md:min-h-[670px]">
      <Image src="/images/hero-factory.jpg" alt="Sportswear manufacturing in Sialkot" fill priority className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-foreground via-foreground/90 to-foreground/30" />
      <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 md:py-24"><div className="max-w-3xl">
        <p className="mb-7 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-background/80"><span className="h-px w-10 bg-brand" /> Made in Sialkot. Made for your next idea.</p>
        <h1 className="text-balance text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">Good gear starts<br /><span className="text-brand-light">with a good partner.</span></h1>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-background/80">Have a sketch, a sample, or just the start of an idea? We&apos;ll talk it through with you and help shape it into gloves and sportswear your brand can call its own.</p>
        <div className="mt-10 flex flex-wrap gap-3"><Link href="/products" className="inline-flex items-center gap-5 bg-brand px-6 py-4 text-sm font-bold text-background hover:opacity-90">Explore our products <FiArrowRight aria-hidden="true" /></Link><Link href="/contact" className="inline-flex items-center gap-5 border border-background/60 px-6 py-4 text-sm font-bold text-background hover:bg-background/10">Talk to our team <FiArrowDownRight aria-hidden="true" /></Link></div>
      </div></div>
      <div className="absolute bottom-0 right-0 hidden border-l border-t border-background/20 bg-foreground/70 px-8 py-5 text-xs font-semibold uppercase tracking-widest text-background/80 lg:block">Gloves / Activewear / Apparel</div>
    </section>
    <section className="border-b border-border bg-background"><div className="mx-auto grid max-w-7xl gap-6 px-5 py-8 sm:grid-cols-3 sm:px-8">{[{ icon: FiLayers, title: 'Made to your brief', text: 'Materials, details and branding tailored to you.' }, { icon: FiMessageSquare, title: 'A collaborative process', text: 'Clear conversations from sampling to production.' }, { icon: FiGlobe, title: 'Sialkot to the world', text: 'Manufacturing support for brands near and far.' }].map(({ icon: Icon, title, text }) => <div key={title} className="flex items-start gap-4"><Icon className="mt-1 shrink-0 text-brand" size={22} aria-hidden="true"/><div><h2 className="font-bold">{title}</h2><p className="mt-1 text-sm leading-6 text-muted-foreground">{text}</p></div></div>)}</div></section>
    <section className="bg-background py-20 md:py-28"><div className="mx-auto max-w-7xl px-5 sm:px-8"><div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="eyebrow">What we make</p><h2 className="mt-3 text-balance text-3xl font-bold tracking-tight md:text-5xl">Made to move with you.</h2><p className="mt-4 max-w-xl text-muted-foreground">Explore a selection of the products we manufacture and customize for our partners.</p></div><Link href="/products" className="inline-flex items-center gap-3 self-start border-b border-brand pb-2 text-sm font-bold md:self-auto">See all products <FiArrowRight aria-hidden="true" /></Link></div>
      <div className="grid gap-5 md:grid-cols-3">{categories.map(({ slug, data }) => <Link key={slug} href={data.href} className="group"><div className="relative aspect-[4/5] overflow-hidden bg-muted bg-cover bg-center" style={slug === 'gym-wear' ? { backgroundImage: 'url(/images/products/gym-wear.jpg)' } : undefined}><Image src={data.image} alt={slug === 'gym-wear' ? 'Sportswear and training' : data.title} fill className="object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-transparent to-transparent"/><div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-background"><div><p className="mb-2 text-xs font-bold uppercase tracking-widest text-background/75">{data.label}</p><h3 className="text-2xl font-bold">{data.title}</h3></div><FiArrowRight size={23} aria-hidden="true" /></div></div><p className="mt-4 text-sm leading-6 text-muted-foreground">{data.description}</p></Link>)}</div>
    </div></section>
    <section className="bg-muted py-20 md:py-28"><div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 md:grid-cols-2 md:gap-20"><div className="relative aspect-[4/3] overflow-hidden"><Image src="/images/about-manufacturing.jpg" alt="The manufacturing process at Tectedge Sports" fill className="object-cover" /></div><div><p className="eyebrow">The Tectedge approach</p><h2 className="mt-3 text-balance text-3xl font-bold tracking-tight md:text-5xl">Good products start with good partners.</h2><p className="mt-6 leading-relaxed text-muted-foreground">Based in Sialkot, we work with businesses that care about the details. Whether you’re developing a new product or growing an established range, our team is here to understand your needs and help you move forward.</p><ul className="mt-7 flex flex-col gap-4">{['Product development and sampling', 'Custom materials, colors and branding', 'Thoughtful production from start to finish'].map((item) => <li className="flex items-center gap-3 text-sm font-semibold" key={item}><FiCheck className="text-brand" aria-hidden="true" />{item}</li>)}</ul><Link href="/manufacturing-process" className="mt-9 inline-flex items-center gap-3 border-b border-brand pb-2 text-sm font-bold">Discover our process <FiArrowRight aria-hidden="true" /></Link></div></div></section>
    <HomeSections />
  </div>
}
