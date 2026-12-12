import Link from 'next/link'
import { Metadata } from 'next'
import CapabilityCard from '@/components/capability-card'
import { CAPABILITIES } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Our Capabilities',
  alternates: { canonical: '/capabilities' },
  description: 'Explore Tectedge Sports manufacturing capabilities including sampling, R&D, mass production, and custom development.',
}

export default function Capabilities() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-muted py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">Our Capabilities</h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            From prototyping to mass production, we provide comprehensive manufacturing solutions tailored to your needs.
          </p>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {CAPABILITIES.map((capability) => (
              <CapabilityCard key={capability.id} {...capability} />
            ))}
          </div>

          <div className="bg-muted border border-border rounded p-12 text-center">
            <h2 className="text-2xl font-bold mb-4">Custom Solutions</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Have a unique requirement? We&apos;re always happy to discuss custom solutions tailored to your specific needs.
            </p>
            <Link
              href="/contact"
              className="text-foreground font-medium hover:text-muted-foreground transition"
            >
              Tell Us Your Requirements →
            </Link>
          </div>
        </div>
      </section>

      {/* Detailed Capabilities */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12">How We Can Help</h2>

          <div className="space-y-12">
            {/* Prototyping */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-4">Rapid Prototyping</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Have an idea? We transform concepts into tangible samples quickly. Our prototyping service allows you to test designs before committing to full production.
                </p>
                <ul className="space-y-2 text-muted-foreground text-sm">
                  <li>✓ Quick turnaround (5-10 business days)</li>
                  <li>✓ Design consultation included</li>
                  <li>✓ Material recommendations</li>
                  <li>✓ Unlimited revisions</li>
                </ul>
              </div>
              <div className="bg-white border border-border rounded h-64 flex items-center justify-center">
                <span className="text-muted-foreground">Prototyping Image</span>
              </div>
            </div>

            {/* R&D */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="bg-white border border-border rounded h-64 flex items-center justify-center order-2 lg:order-1">
                <span className="text-muted-foreground">R&D Image</span>
              </div>
              <div className="order-1 lg:order-2">
                <h3 className="text-2xl font-bold mb-4">Research & Development</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Stay ahead of market trends with our R&D team. We develop innovative products using the latest materials and technologies.
                </p>
                <ul className="space-y-2 text-muted-foreground text-sm">
                  <li>✓ Custom material sourcing</li>
                  <li>✓ Design innovation</li>
                  <li>✓ Performance testing</li>
                  <li>✓ Trend analysis</li>
                </ul>
              </div>
            </div>

            {/* Mass Production */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-4">Scalable Mass Production</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Ready to scale? Our facilities handle everything from 500 units to millions of pieces annually with consistent quality.
                </p>
                <ul className="space-y-2 text-muted-foreground text-sm">
                  <li>✓ State-of-the-art machinery</li>
                  <li>✓ Real-time quality monitoring</li>
                  <li>✓ Flexible production schedules</li>
                  <li>✓ On-time delivery guarantee</li>
                </ul>
              </div>
              <div className="bg-white border border-border rounded h-64 flex items-center justify-center">
                <span className="text-muted-foreground">Production Image</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Assurance */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12">Quality Assurance</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Material Testing',
                description: 'All materials undergo rigorous testing for durability, safety, and compliance.',
              },
              {
                title: 'Production Monitoring',
                description: 'Real-time quality checks at every stage of production to maintain standards.',
              },
              {
                title: 'Final Inspection',
                description: 'Comprehensive inspection before shipping to ensure zero defects.',
              },
            ].map((item) => (
              <div key={item.title} className="bg-muted border border-border p-8 rounded">
                <h3 className="font-semibold text-lg mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-foreground text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-8">
            Let&apos;s discuss how we can help bring your vision to life.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-foreground px-8 py-3 rounded font-medium hover:bg-gray-100 transition"
          >
            Schedule a Consultation
          </Link>
        </div>
      </section>
    </div>
  )
}
