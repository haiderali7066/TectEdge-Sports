'use client'

import { Metadata } from 'next'
import { useEffect } from 'react'
import ProductCard from '@/components/product-card'
import { PRODUCTS } from '@/lib/constants'
import Link from 'next/link'

// export const metadata = {
//   title: 'Products - Tectedge Sports',
//   description: 'Browse our complete range of fitness gloves, boxing gloves, work gloves, and custom sportswear.',
// }

export default function Products() {
  const gloves = PRODUCTS.filter((p) => p.category === 'gloves')
  const apparel = PRODUCTS.filter((p) => p.category === 'apparel')

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px',
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fadeInUp')
          observer.unobserve(entry.target)
        }
      })
    }, observerOptions)

    document.querySelectorAll('[data-animate]').forEach((el) => {
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="pt-24 md:pt-28">
      {/* Hero */}
      <section className="bg-gradient-to-b from-background to-muted py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          <div className="absolute -bottom-8 left-10 w-72 h-72 bg-secondary rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div data-animate className="opacity-0">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
              Our <span className="text-primary">Premium</span> Products
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl leading-relaxed">
              Premium quality gloves and apparel manufactured to meet international standards. Choose from our ready collection or request custom products tailored to your needs.
            </p>
          </div>
        </div>
      </section>

      {/* Gloves Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div data-animate className="opacity-0 mb-12">
            <div className="inline-block bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-4">
              <span className="text-primary font-semibold text-sm">Our Specialty</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Premium <span className="text-primary">Gloves</span></h2>
            <p className="text-muted-foreground max-w-2xl text-base md:text-lg">
              Our core strength. Premium-quality gloves for fitness, boxing, work, and sports applications crafted with precision and durability.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {gloves.map((product, idx) => (
              <div key={product.id} data-animate className="opacity-0 animate-fadeInUp" style={{ animationDelay: `${idx * 100}ms`, animationFillMode: 'forwards' }}>
                <ProductCard {...product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Apparel Section */}
      <section className="py-16 md:py-24 bg-muted relative">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-secondary rounded-full mix-blend-multiply filter blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div data-animate className="opacity-0 mb-12">
            <div className="inline-block bg-secondary/10 border border-secondary/20 rounded-full px-4 py-1.5 mb-4">
              <span className="text-secondary font-semibold text-sm">Expanding Range</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Custom <span className="text-secondary">Apparel</span></h2>
            <p className="text-muted-foreground max-w-2xl text-base md:text-lg">
              Complete your brand&apos;s product line with our custom sportswear and activewear options designed for performance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {apparel.map((product, idx) => (
              <div key={product.id} data-animate className="opacity-0 animate-fadeInUp" style={{ animationDelay: `${idx * 100}ms`, animationFillMode: 'forwards' }}>
                <ProductCard {...product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customization Info */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div data-animate className="opacity-0 bg-gradient-to-br from-primary/10 to-secondary/10 border-2 border-primary/20 rounded-2xl p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Custom Products Available</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8 text-base md:text-lg leading-relaxed">
              Can&apos;t find exactly what you&apos;re looking for? We offer complete customization for all products with flexible MOQs and no hidden costs. From design to delivery, we&apos;re here to support your vision.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-primary text-primary-foreground px-8 py-3.5 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              Request Custom Product
            </Link>
          </div>
        </div>
      </section>

      {/* Why Our Products */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div data-animate className="opacity-0 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Why Our <span className="text-primary">Products</span></h2>
            <p className="text-muted-foreground max-w-2xl text-base md:text-lg">
              Quality, consistency, and attention to detail set our products apart in the market.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              { title: 'Premium Materials', desc: 'Only the finest fabrics and components sourced from trusted suppliers' },
              { title: 'Expert Craftsmanship', desc: 'Skilled artisans with years of experience in sports goods manufacturing' },
              { title: 'Quality Assurance', desc: 'Rigorous testing at every stage to ensure consistent excellence' },
              { title: 'Competitive Pricing', desc: 'Direct manufacturing means better value for your investment' },
              { title: 'Fast Delivery', desc: 'Efficient production processes ensure timely fulfillment' },
              { title: 'Customization Support', desc: 'Full design and development support for your unique needs' },
            ].map((item, idx) => (
              <div key={item.title} data-animate className="opacity-0 animate-fadeInUp p-6 rounded-xl border border-border hover:border-primary hover:shadow-lg transition-all duration-300 group" style={{ animationDelay: `${idx * 50}ms`, animationFillMode: 'forwards' }}>
                <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-foreground to-foreground/90 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div data-animate className="opacity-0 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance text-white">Ready to Order?</h2>
            <p className="text-white/80 max-w-2xl mx-auto mb-8 text-base md:text-lg">
              Get in touch with our sales team to place an order or request samples.
            </p>
            <Link href="/contact" className="inline-block bg-white text-foreground px-8 py-3.5 rounded-lg font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              Start Your Order
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
