'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Metadata } from 'next'
import { useEffect } from 'react'
import { COMPANY } from '@/lib/constants'
import { Award, Users, Zap, Globe } from 'lucide-react'

// export const metadata = {
//   title: 'About Tectedge Sports - Premium Manufacturing Partner',
//   description: 'Learn about Tectedge Sports, Sialkot-based manufacturer of fitness gloves and sportswear for global brands.',
// }

export default function About() {
  const expertise = [
    {
      title: 'Gloves (Our Core Strength)',
      items: [
        'Fitness & Weightlifting Gloves',
        'Boxing & Training Gloves',
        'Work & Safety Gloves',
        'Custom Private Label Gloves',
      ],
    },
    {
      title: 'Custom Apparel',
      items: [
        'Gym Wear & Activewear',
        'Hoodies & Streetwear',
        'Tracksuits & Training Apparel',
      ],
    },
  ]

  const benefits = [
    'Specialized in glove manufacturing',
    'Low MOQs for startups',
    'Private label & OEM support',
    'Competitive pricing',
    'Strict quality control',
    'On-time delivery',
  ]

  const values = [
    {
      icon: Award,
      title: 'Quality First',
      description: 'Uncompromising standards in every product we manufacture'
    },
    {
      icon: Users,
      title: 'Partnership Focus',
      description: 'Building long-term relationships with all our clients'
    },
    {
      icon: Zap,
      title: 'Fast Execution',
      description: 'Quick turnarounds without sacrificing quality standards'
    },
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'Serving clients across North America, Europe, and beyond'
    },
  ]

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
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div data-animate className="opacity-0">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
              About <span className="text-primary">Tectedge Sports</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl leading-relaxed">
              A Pakistan-based manufacturing company from Sialkot—the global hub of sports goods production, trusted by international brands for delivering high-quality gloves and custom apparel.
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <div data-animate className="opacity-0">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">Our <span className="text-secondary">Story</span></h2>
              <p className="text-muted-foreground mb-4 leading-relaxed text-base md:text-lg">
                We specialize in fitness and work gloves designed for performance, durability, and long-term use. Our products are built to meet the expectations of modern fitness brands, Amazon sellers, and industrial buyers in the UK, USA, and worldwide markets.
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed text-base md:text-lg">
                What sets us apart is simple: consistent quality, clear communication, and reliable production. We don&apos;t just manufacture products—we help build brands.
              </p>
              <Link href="/contact" className="text-primary font-semibold hover:gap-2 transition-all duration-300 inline-flex items-center gap-1 group">
                Partner With Us <span className="group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>
            <div data-animate className="opacity-0 relative h-80 md:h-96">
              <Image
                src="/images/about-company.jpg"
                alt="Tectedge Sports Team"
                fill
                className="object-cover rounded-2xl shadow-xl"
                unoptimized
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 md:py-24 bg-muted relative">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary rounded-full mix-blend-multiply filter blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div data-animate className="opacity-0 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Our <span className="text-accent">Core Values</span></h2>
            <p className="text-muted-foreground max-w-2xl text-base md:text-lg">
              These principles guide every decision we make and every product we create.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, idx) => {
              const Icon = value.icon
              return (
                <div key={value.title} data-animate className="opacity-0 animate-fadeInUp p-6 rounded-xl border border-border bg-background hover:border-primary hover:shadow-lg transition-all duration-300 group" style={{ animationDelay: `${idx * 100}ms`, animationFillMode: 'forwards' }}>
                  <div className="inline-block p-3 bg-primary/10 rounded-lg mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                    <Icon size={28} className="text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Sialkot Advantage */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div data-animate className="opacity-0 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">The <span className="text-primary">Sialkot</span> Advantage</h2>
            <p className="text-muted-foreground max-w-2xl text-base md:text-lg">
              Located in the world's premier sports goods manufacturing hub, we benefit from decades of expertise, established supply chains, and a culture of quality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              { title: '70+ Years of Heritage', desc: 'Built on decades of sports goods manufacturing expertise' },
              { title: 'Expert Supply Chain', desc: 'Access to premium materials and suppliers' },
              { title: 'Competitive Pricing', desc: 'Cost advantages from established infrastructure' },
            ].map((item, idx) => (
              <div key={item.title} data-animate className="opacity-0 animate-fadeInUp p-8 rounded-xl border-2 border-primary/20 hover:border-primary hover:bg-primary/5 transition-all duration-300 group" style={{ animationDelay: `${idx * 100}ms`, animationFillMode: 'forwards' }}>
                <h3 className="font-bold text-lg mb-2 text-primary group-hover:text-secondary transition-colors">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div data-animate className="opacity-0 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Our <span className="text-secondary">Expertise</span></h2>
            <p className="text-muted-foreground max-w-2xl text-base md:text-lg">
              Specialized manufacturing across multiple categories with consistent quality standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {expertise.map((category, idx) => (
              <div key={category.title} data-animate className="opacity-0 animate-fadeInUp" style={{ animationDelay: `${idx * 100}ms`, animationFillMode: 'forwards' }}>
                <h3 className="font-bold text-2xl mb-6 text-primary">{category.title}</h3>
                <ul className="space-y-3">
                  {category.items.map((item, itemIdx) => (
                    <li key={item} className="flex items-center space-x-3 animate-fadeInUp opacity-0" style={{ animationDelay: `${(idx * 100) + (itemIdx * 50)}ms`, animationFillMode: 'forwards' }}>
                      <div className="w-2 h-2 bg-gradient-to-br from-primary to-secondary rounded-full flex-shrink-0"></div>
                      <span className="text-foreground font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div data-animate className="opacity-0 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Why <span className="text-accent">Choose Tectedge</span></h2>
            <p className="text-muted-foreground max-w-2xl text-base md:text-lg">
              When you partner with us, you get more than a manufacturer—you get a committed partner invested in your success.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {benefits.map((benefit, idx) => (
              <div key={benefit} data-animate className="opacity-0 animate-fadeInUp p-6 rounded-xl bg-gradient-to-br from-primary/5 to-secondary/5 border border-primary/10 hover:border-primary hover:shadow-lg transition-all duration-300 group flex items-start gap-3" style={{ animationDelay: `${idx * 50}ms`, animationFillMode: 'forwards' }}>
                <div className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center flex-shrink-0 font-bold text-sm mt-0.5 group-hover:bg-secondary transition-colors">
                  ✓
                </div>
                <span className="font-medium text-foreground group-hover:text-primary transition-colors">{benefit}</span>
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance text-white">Ready to Work Together?</h2>
            <p className="text-white/80 max-w-2xl mx-auto mb-8 text-base md:text-lg">
              Let&apos;s discuss how we can support your brand&apos;s growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="bg-white text-foreground px-8 py-3.5 rounded-lg font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105 inline-block">
                Get in Touch
              </Link>
              <Link href="/products" className="border-2 border-white text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-white hover:text-foreground transition-all duration-300 transform hover:scale-105 inline-block">
                View Products
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
