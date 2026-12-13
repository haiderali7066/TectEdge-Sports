import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Content } from 'v0-cms/react'
import ContactForm from '@/components/contact-form'
import ProductCard from '@/components/product-card'
import { getProducts } from '@/lib/products'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const products = await getProducts()
  return products.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const product = (await getProducts()).find((item) => item.slug === slug)
  if (!product) return { title: 'Product Not Found' }
  return {
    title: `${product.title} Manufacturer`,
    description: product.shortDescription,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: { title: product.title, description: product.shortDescription, images: [{ url: product.image, alt: product.title }] },
  }
}

export default async function ProductDetail({ params }: Props) {
  const { slug } = await params
  const products = await getProducts()
  const product = products.find((item) => item.slug === slug)
  if (!product) notFound()

  const relatedProducts = products.filter((item) => item.group === product.group && item.slug !== slug).slice(0, 3)
  const categoryLabel = product.category === 'gloves' ? 'Custom gloves' : product.category === 'footballs' ? 'Custom footballs' : 'Custom apparel'

  return (
    <main>
      <nav aria-label="Breadcrumb" className="mx-auto max-w-screen-2xl px-5 py-5 text-sm text-muted-foreground sm:px-8">
        <Link href="/products" className="hover:text-foreground">Products</Link><span aria-hidden="true" className="px-2">/</span><span aria-current="page" className="text-foreground">{product.title}</span>
      </nav>

      <section className="mx-auto grid max-w-screen-2xl gap-10 px-5 pb-16 sm:px-8 md:pb-24 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <Image src={product.image} alt={`${product.title} custom manufacturing sample`} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          <span className="absolute left-4 top-4 bg-background/95 px-3 py-2 text-xs font-bold uppercase tracking-wider text-foreground">{categoryLabel}</span>
        </div>
        <div className="flex flex-col justify-center py-2">
          <p className="eyebrow">Made for your market</p>
          <h1 className="mt-4 text-balance text-4xl font-bold tracking-tight md:text-5xl">{product.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{product.shortDescription}</p>
          <div className="prose prose-neutral mt-6 max-w-none text-base leading-relaxed text-muted-foreground"><Content markdown={product.description} /></div>
          <div className="mt-8 grid gap-px border border-border bg-border sm:grid-cols-2">
            <div className="bg-background p-5"><p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Minimum order</p><p className="mt-2 font-semibold text-foreground">{product.moq}</p></div>
            <div className="bg-background p-5"><p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Annual capacity</p><p className="mt-2 font-semibold text-foreground">{product.productionCapacity}</p></div>
          </div>
          <Link href={`/contact?product=${product.slug}`} className="mt-8 inline-flex w-fit items-center gap-3 bg-brand px-6 py-4 text-sm font-bold text-background transition-opacity hover:opacity-90">Discuss this product <span aria-hidden="true">↗</span></Link>
          <p className="mt-3 text-sm text-muted-foreground">Sampling, private label and specification support available.</p>
        </div>
      </section>

      <section className="bg-muted">
        <div className="mx-auto grid max-w-screen-2xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-3 md:py-18">
          <div><p className="eyebrow">Product details</p><h2 className="mt-3 text-2xl font-bold">Made to meet your spec.</h2><p className="mt-4 leading-relaxed text-muted-foreground">Our team works with your design, materials and branding requirements to build a product that fits your market and production plan.</p></div>
          <div><h3 className="text-lg font-bold">Materials & construction</h3><ul className="mt-4 flex flex-col gap-3">{product.materials.map((item) => <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"><span aria-hidden="true" className="mt-2 size-1.5 shrink-0 bg-brand" />{item}</li>)}</ul></div>
          <div><h3 className="text-lg font-bold">Customization options</h3><ul className="mt-4 flex flex-col gap-3">{product.customization.map((item) => <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"><span aria-hidden="true" className="mt-2 size-1.5 shrink-0 bg-brand" />{item}</li>)}</ul></div>
        </div>
        <div className="mx-auto max-w-screen-2xl px-5 pb-16 sm:px-8 md:pb-20">
          <h3 className="text-lg font-bold">Key product features</h3>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{product.features.map((item) => <li key={item} className="border border-border bg-background p-4 text-sm leading-relaxed">{item}</li>)}</ul>
        </div>
      </section>

      <section className="mx-auto grid max-w-screen-2xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-20">
        <div><p className="eyebrow">Next step</p><h2 className="mt-3 text-3xl font-bold">Let&apos;s develop your version.</h2><p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">Tell us what you are looking for and we&apos;ll follow up about specifications, sampling and production.</p></div>
        <ContactForm title="Request product information" subtitle={`Ask us about ${product.title}`} />
      </section>

      {relatedProducts.length > 0 && <section className="border-t border-border bg-background">
        <div className="mx-auto max-w-screen-2xl px-5 py-16 sm:px-8 md:py-20"><p className="eyebrow">Keep exploring</p><h2 className="mt-3 text-3xl font-bold">Related products</h2><div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{relatedProducts.map((item) => <ProductCard key={item.slug} slug={item.slug} name={item.title} image={item.image} shortDescription={item.shortDescription} />)}</div></div>
      </section>}
    </main>
  )
}
