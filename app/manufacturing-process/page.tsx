import Link from 'next/link'
import { Metadata } from 'next'
import TimelineStep from '@/components/timeline-step'
import { MANUFACTURING_STEPS } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Manufacturing Process',
  alternates: { canonical: '/manufacturing-process' },
  description: 'Learn about our transparent 7-step manufacturing process from inquiry to worldwide delivery.',
}

export default function ManufacturingProcess() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-muted py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">Our Manufacturing Process</h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            A transparent, structured approach to ensure quality and reliability at every stage of production.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          {MANUFACTURING_STEPS.map((step, index) => (
            <TimelineStep
              key={step.step}
              {...step}
              isLast={index === MANUFACTURING_STEPS.length - 1}
            />
          ))}
        </div>
      </section>

      {/* Process Details */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12">The Details</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Initial Phase */}
            <div>
              <h3 className="text-xl font-bold mb-6">Initial Phase (Steps 1-3)</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-2">Quick Communication</h4>
                  <p className="text-muted-foreground text-sm">
                    We respond to inquiries within 24 hours. Your dedicated account manager will guide you through the entire process.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Detailed Consultation</h4>
                  <p className="text-muted-foreground text-sm">
                    We understand your requirements, target market, and specifications to create the perfect product.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Design & Sampling</h4>
                  <p className="text-muted-foreground text-sm">
                    Our design team creates prototypes and samples for your evaluation, with revisions included.
                  </p>
                </div>
              </div>
            </div>

            {/* Production & Delivery */}
            <div>
              <h3 className="text-xl font-bold mb-6">Production Phase (Steps 4-7)</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-2">Approval & Setup</h4>
                  <p className="text-muted-foreground text-sm">
                    Once you approve the samples, we finalize specifications and set up the production line.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Full-Scale Manufacturing</h4>
                  <p className="text-muted-foreground text-sm">
                    Production begins with regular updates sent to you. We maintain strict timelines to meet your deadline.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Quality Control & Shipping</h4>
                  <p className="text-muted-foreground text-sm">
                    Every product undergoes rigorous inspection before packaging and fast shipping via DHL or FedEx.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Commitments */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12">Our Commitments</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Speed',
                description: 'Fast turnaround without compromising quality.',
              },
              {
                title: 'Transparency',
                description: 'Real-time updates on production progress.',
              },
              {
                title: 'Quality',
                description: 'Strict quality control at every stage.',
              },
              {
                title: 'Reliability',
                description: 'On-time delivery, always.',
              },
            ].map((item) => (
              <div key={item.title} className="bg-muted border border-border p-6 rounded text-center">
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ-style Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-bold mb-12">Common Questions</h2>

          <div className="space-y-8">
            {[
              {
                q: 'How long does the entire process take?',
                a: 'From inquiry to delivery typically takes 6-10 weeks depending on order size and complexity.',
              },
              {
                q: 'Can I request modifications during production?',
                a: 'Minor changes can be accommodated if requested early. Major changes would require sample revision.',
              },
              {
                q: 'What payment terms do you offer?',
                a: 'We offer flexible payment terms. Typically 50% deposit and 50% before shipping.',
              },
              {
                q: 'Do you provide private labeling?',
                a: 'Yes! Private label and OEM services are available for all our products.',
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
          <h2 className="text-3xl font-bold mb-6">Start Your Manufacturing Journey</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            Ready to bring your product to life? Get in touch to discuss your project.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-foreground text-white px-8 py-3 rounded font-medium hover:bg-gray-800 transition"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  )
}
