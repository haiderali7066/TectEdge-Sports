import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import ContactForm from '@/components/contact-form'
import { PRODUCTS } from '@/lib/constants'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const product = PRODUCTS.find((p) => p.slug === slug)

  if (!product) {
    return {
      title: 'Product Not Found',
    }
  }

  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `/products/${product.slug}` },
  }
}

export default async function ProductDetail({ params }: Props) {
  const { slug } = await params
  const product = PRODUCTS.find((p) => p.slug === slug)

  if (!product) {
    notFound()
  }

  const relatedProducts = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 3)

  return (
    <div>
      {/* Breadcrumb */}
      <div className="bg-muted py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-sm text-muted-foreground">
          <Link href="/products" className="hover:text-foreground">
            Products
          </Link>
          {' / '}
          <span>{product.name}</span>
        </div>
      </div>

      {/* Product Detail */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Image */}
            <div className="relative h-96 bg-muted border border-border rounded overflow-hidden">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                unoptimized
              />
            </div>

            {/* Content */}
            <div>
              <div className="mb-6">
                <span className="inline-block px-3 py-1 bg-muted rounded text-sm font-medium mb-4">
                  {product.category === 'gloves' ? 'Gloves' : 'Apparel'}
                </span>
                <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
                <p className="text-lg text-muted-foreground">{product.description}</p>
              </div>

              {/* Key Info */}
              <div className="bg-muted border border-border rounded p-6 space-y-4 mb-8">
                {product.productionCapacity && (
                  <div>
                    <span className="font-semibold text-sm">Production Capacity</span>
                    <p className="text-lg text-foreground font-bold">
                      {product.productionCapacity}
                    </p>
                  </div>
                )}
                {product.moq && (
                  <div>
                    <span className="font-semibold text-sm">Minimum Order Quantity</span>
                    <p className="text-lg text-foreground font-bold">{product.moq}</p>
                  </div>
                )}
              </div>

              {/* Features */}
              <div className="mb-8">
                <h3 className="font-bold text-lg mb-4">Key Features</h3>
                <ul className="space-y-2">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-start space-x-3">
                      <span className="text-foreground font-bold mt-1">✓</span>
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Button */}
              <Link
                href={`/contact?product=${product.slug}`}
                className="inline-block bg-foreground text-white px-8 py-3 rounded font-medium hover:bg-gray-800 transition"
              >
                Request Quote for This Product
              </Link>
            </div>
          </div>

          {/* Specifications */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16 py-12 border-t border-border">
            <div>
              <h3 className="font-bold text-lg mb-4">Materials</h3>
              <ul className="space-y-2">
                {product.materials.map((material) => (
                  <li key={material} className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-foreground rounded-full"></span>
                    <span className="text-muted-foreground">{material}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Customization Options</h3>
              <ul className="space-y-2">
                {product.customization.map((option) => (
                  <li key={option} className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-foreground rounded-full"></span>
                    <span className="text-muted-foreground">{option}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Quote Form */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 py-16 border-t border-border">
            <div>
              <h2 className="text-2xl font-bold mb-6">Ready to Order?</h2>
              <p className="text-muted-foreground mb-8">
                Complete the form to open an email draft about a quote or customization options.
              </p>
            </div>
            <ContactForm title="Request a Quote" subtitle="Tell us about your order" />
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="py-16 border-t border-border">
              <h2 className="text-2xl font-bold mb-8">Related Products</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedProducts.map((relatedProduct) => (
                  <Link
                    key={relatedProduct.id}
                    href={`/products/${relatedProduct.slug}`}
                    className="bg-muted border border-border rounded p-4 hover:shadow-md transition"
                  >
                    <div className="relative h-40 bg-white rounded mb-4 overflow-hidden">
                      <Image
                        src={relatedProduct.image}
                        alt={relatedProduct.name}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                    <h3 className="font-semibold mb-2">{relatedProduct.name}</h3>
                    <p className="text-muted-foreground text-sm line-clamp-2">
                      {relatedProduct.shortDescription}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
