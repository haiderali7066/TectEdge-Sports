import Link from 'next/link'
import { Metadata } from 'next'
import { PRODUCTION_CAPACITY } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Production Capacity',
  alternates: { canonical: '/production-capacity' },
  description: 'View our annual production capacity for gloves and apparel across all product categories.',
}

export default function ProductionCapacity() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-muted py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">Production Capacity</h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            View our annual production capabilities across all product categories.
          </p>
        </div>
      </section>

      {/* Capacity Overview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Gloves */}
            <div>
              <h2 className="text-2xl font-bold mb-8">Gloves Production</h2>
              <div className="space-y-4">
                {PRODUCTION_CAPACITY.gloves.map((item) => (
                  <div
                    key={item.name}
                    className="bg-muted border border-border rounded p-6 flex justify-between items-center"
                  >
                    <span className="font-medium text-foreground">{item.name}</span>
                    <span className="text-2xl font-bold text-foreground">{item.capacity}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 bg-foreground text-white rounded p-6">
                <p className="font-semibold mb-2">Total Glove Capacity</p>
                <p className="text-3xl font-bold">
                  2,750,000 <span className="text-sm font-medium">pairs annually</span>
                </p>
              </div>
            </div>

            {/* Apparel */}
            <div>
              <h2 className="text-2xl font-bold mb-8">Apparel Production</h2>
              <div className="space-y-4">
                {PRODUCTION_CAPACITY.apparel.map((item) => (
                  <div
                    key={item.name}
                    className="bg-muted border border-border rounded p-6 flex justify-between items-center"
                  >
                    <span className="font-medium text-foreground">{item.name}</span>
                    <span className="text-2xl font-bold text-foreground">{item.capacity}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 bg-foreground text-white rounded p-6">
                <p className="font-semibold mb-2">Total Apparel Capacity</p>
                <p className="text-3xl font-bold">
                  3,900,000 <span className="text-sm font-medium">pieces annually</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capacity Details */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12">What This Means for You</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Scalability',
                description:
                  'From small startups to large wholesale orders, we can handle projects of any size.',
              },
              {
                title: 'Flexibility',
                description:
                  'Our production capabilities allow us to accommodate custom orders and rush requests.',
              },
              {
                title: 'Consistency',
                description:
                  'Large volumes maintained with consistent quality across all production batches.',
              },
            ].map((item) => (
              <div key={item.title} className="bg-white border border-border p-8 rounded">
                <h3 className="font-semibold text-lg mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Production Timeline */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12">Production Timeline</h2>

          <div className="bg-muted border border-border rounded p-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-foreground mb-2">1-2 weeks</div>
                <p className="text-muted-foreground">Sampling & Design Approval</p>
              </div>
              <div className="text-center border-l border-r border-border">
                <div className="text-4xl font-bold text-foreground mb-2">4-8 weeks</div>
                <p className="text-muted-foreground">Full Production Run</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-foreground mb-2">1-2 weeks</div>
                <p className="text-muted-foreground">QC & International Shipping</p>
              </div>
            </div>
            <p className="text-center text-muted-foreground mt-8 text-sm">
              *Timeline varies based on order complexity and volume. Rush orders available on request.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-muted">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-bold mb-12">Capacity Questions</h2>

          <div className="space-y-8">
            {[
              {
                q: 'What if my order exceeds current capacity?',
                a: 'We can prioritize your order and expand production. Contact us to discuss large orders.',
              },
              {
                q: 'Are there any minimum order limits?',
                a: 'MOQs vary by product. Some products have no MOQ for custom orders. Check product details or contact us.',
              },
              {
                q: 'Can you handle seasonal peaks?',
                a: 'Yes! We have the capacity and flexibility to handle seasonal fluctuations in demand.',
              },
              {
                q: 'How do you maintain quality with high volumes?',
                a: 'Real-time quality monitoring at every production stage ensures consistency regardless of volume.',
              },
            ].map((item) => (
              <div key={item.q}>
                <h3 className="font-semibold mb-2">{item.q}</h3>
                <p className="text-muted-foreground">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Need Custom Capacity?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Have a unique requirement? Let's discuss how we can meet your specific production needs.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-foreground text-white px-8 py-3 rounded font-medium hover:bg-gray-800 transition"
          >
            Discuss Your Order
          </Link>
        </div>
      </section>
    </div>
  )
}
