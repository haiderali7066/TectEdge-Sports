import Link from 'next/link'
import { Metadata } from 'next'
import { CLIENT_LOGOS } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Our Clients - Tectedge Sports',
  description: 'Trusted by global sports and fitness brands worldwide.',
}

export default function Clients() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-muted py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">Our Clients</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Trusted by global sports and fitness brands, wholesalers, and Amazon sellers worldwide.
          </p>
        </div>
      </section>

      {/* Client Logos Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {CLIENT_LOGOS.map((client) => (
              <div
                key={client.id}
                className="h-24 bg-white border border-border rounded flex items-center justify-center p-4 hover:shadow-md transition"
              >
                <div className="text-muted-foreground text-sm text-center font-medium">
                  {client.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Categories */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center">Who We Partner With</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Fitness Brands',
                description: 'Premium fitness equipment and apparel companies',
              },
              {
                title: 'Amazon Sellers',
                description: 'Successful e-commerce brands scaling globally',
              },
              {
                title: 'Wholesalers',
                description: 'Importers and bulk distributors worldwide',
              },
              {
                title: 'Startups',
                description: 'New brands launching innovative products',
              },
            ].map((item) => (
              <div key={item.title} className="bg-white border border-border p-6 rounded text-center">
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Benefits */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12">Why Brands Choose Us</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-bold mb-6">Proven Track Record</h3>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Years of experience working with leading international brands. We understand what it takes to succeed in competitive global markets.
              </p>
              <ul className="space-y-3 text-muted-foreground text-sm">
                <li className="flex items-start space-x-2">
                  <span className="font-bold">→</span>
                  <span>Consistent quality across all products</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="font-bold">→</span>
                  <span>On-time delivery, always</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="font-bold">→</span>
                  <span>Responsive communication</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-6">Partnership Benefits</h3>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                We view our clients as long-term partners, not one-off transactions. Your success is our success.
              </p>
              <ul className="space-y-3 text-muted-foreground text-sm">
                <li className="flex items-start space-x-2">
                  <span className="font-bold">→</span>
                  <span>Dedicated account managers</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="font-bold">→</span>
                  <span>Priority support and custom solutions</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="font-bold">→</span>
                  <span>Flexible terms and volume discounts</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl font-bold mb-12">Working With Us</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                stat: '500+',
                label: 'Brands Served',
              },
              {
                stat: '15M+',
                label: 'Units Produced Annually',
              },
              {
                stat: '50+',
                label: 'Countries',
              },
              {
                stat: '99%',
                label: 'On-Time Delivery',
              },
            ].map((item) => (
              <div key={item.label}>
                <div className="text-4xl font-bold text-foreground mb-2">{item.stat}</div>
                <p className="text-muted-foreground">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Reach */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-12 text-center">Global Reach</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                region: 'Europe & UK',
                markets: 'Fashion brands, fitness retailers, wholesalers',
              },
              {
                region: 'North America',
                markets: 'Amazon sellers, e-commerce platforms, sports brands',
              },
              {
                region: 'Asia & Middle East',
                markets: 'Importers, distributor networks, local brands',
              },
            ].map((item) => (
              <div key={item.region} className="bg-muted border border-border p-6 rounded text-center">
                <h3 className="font-semibold mb-2">{item.region}</h3>
                <p className="text-muted-foreground text-sm">{item.markets}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-foreground text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Join Our Network of Partners</h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-8">
            Let&apos;s discuss how we can support your brand&apos;s growth and success.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-foreground px-8 py-3 rounded font-medium hover:bg-gray-100 transition"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  )
}
