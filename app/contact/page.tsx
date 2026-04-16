'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { Mail, Phone, MapPin, MessageCircle, Clock } from 'lucide-react'
import ContactForm from '@/components/contact-form'
import { COMPANY } from '@/lib/constants'

export default function Contact() {
  const whatsappMessage = `Hello! I'm interested in learning more about Tectedge Sports products and services.`
  const whatsappUrl = `https://wa.me/${COMPANY.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(whatsappMessage)}`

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

  const contactMethods = [
    {
      icon: Phone,
      title: 'Phone',
      content: COMPANY.phone,
      href: `tel:${COMPANY.phone}`,
      color: 'text-primary'
    },
    {
      icon: Mail,
      title: 'Email',
      content: COMPANY.email,
      href: `mailto:${COMPANY.email}`,
      color: 'text-secondary'
    },
    {
      icon: MapPin,
      title: 'Location',
      content: COMPANY.location,
      color: 'text-accent'
    },
    {
      icon: Clock,
      title: 'Response Time',
      content: 'Within 24 hours',
      color: 'text-primary'
    },
  ]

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
              Get in <span className="text-primary">Touch</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl leading-relaxed">
              Ready to discuss your manufacturing needs? We&apos;re here to help and respond within 24 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16">
            {/* Contact Form */}
            <div data-animate className="opacity-0">
              <div className="mb-6">
                <h2 className="text-2xl md:text-3xl font-bold mb-2 text-balance">Send us an Inquiry</h2>
                <p className="text-muted-foreground">Fill out the form and we'll get back to you soon.</p>
              </div>
              <ContactForm />
            </div>

            {/* Contact Information */}
            <div data-animate className="opacity-0">
              <h2 className="text-2xl md:text-3xl font-bold mb-8 text-balance">Contact <span className="text-secondary">Information</span></h2>

              <div className="space-y-6 mb-12">
                {contactMethods.map((method, idx) => {
                  const Icon = method.icon
                  return (
                    <div key={method.title} className="group animate-fadeInUp opacity-0" style={{ animationDelay: `${idx * 100}ms`, animationFillMode: 'forwards' }}>
                      <div className="flex items-start gap-4 p-6 rounded-xl border border-border hover:border-primary hover:bg-primary/5 transition-all duration-300">
                        <div className={`w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform ${method.color}`}>
                          <Icon size={24} />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-foreground mb-1">{method.title}</h3>
                          {method.href ? (
                            <a
                              href={method.href}
                              target={method.href.startsWith('http') ? '_blank' : undefined}
                              rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                              className="text-muted-foreground hover:text-primary transition-colors font-medium"
                            >
                              {method.content}
                            </a>
                          ) : (
                            <p className="text-muted-foreground font-medium">{method.content}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* WhatsApp CTA */}
              <div data-animate className="opacity-0 animate-fadeInUp" style={{ animationDelay: '400ms', animationFillMode: 'forwards' }}>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 w-full bg-green-500 hover:bg-green-600 text-white px-6 py-4 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-green-500/30 transform hover:scale-105"
                >
                  <MessageCircle size={24} />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-muted relative">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary rounded-full mix-blend-multiply filter blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div data-animate className="opacity-0 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Frequently Asked <span className="text-primary">Questions</span></h2>
            <p className="text-muted-foreground max-w-2xl text-base md:text-lg">
              Can't find what you're looking for? Check our FAQ or reach out to our team.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {[
              {
                q: 'What is your minimum order quantity (MOQ)?',
                a: 'We offer flexible MOQs starting from 100 units for most products. Contact us for custom arrangements based on your needs.'
              },
              {
                q: 'How long does production take?',
                a: 'Production timelines vary from 4-8 weeks depending on product type and customization. We\'ll provide an exact timeline upon order confirmation.'
              },
              {
                q: 'Do you offer custom products?',
                a: 'Yes! We provide complete customization services including design, material selection, and branding for all our products.'
              },
              {
                q: 'What payment methods do you accept?',
                a: 'We accept bank transfers, letters of credit, and other standard international payment methods. Contact us for specific arrangements.'
              },
              {
                q: 'Can you provide samples?',
                a: 'Yes, we provide samples for evaluation. Sample costs and shipping are typically covered by the buyer.'
              },
              {
                q: 'What is your quality assurance process?',
                a: 'We maintain strict quality control with testing at multiple production stages, final inspection, and packaging verification.'
              },
            ].map((item, idx) => (
              <div key={item.q} data-animate className="opacity-0 animate-fadeInUp p-6 rounded-xl border border-border hover:border-primary hover:shadow-lg transition-all duration-300 group" style={{ animationDelay: `${idx * 50}ms`, animationFillMode: 'forwards' }}>
                <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors text-base md:text-lg">{item.q}</h3>
                <p className="text-muted-foreground text-sm md:text-base leading-relaxed">{item.a}</p>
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance text-white">Ready to Start?</h2>
            <p className="text-white/80 max-w-2xl mx-auto mb-8 text-base md:text-lg">
              Submit your inquiry above or call us directly. We look forward to partnering with you.
            </p>
            <Link href="/products" className="inline-block bg-white text-foreground px-8 py-3.5 rounded-lg font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              Browse Our Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
