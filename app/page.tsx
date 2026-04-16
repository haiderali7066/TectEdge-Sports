'use client'

import Link from 'next/link'
import Image from 'next/image'
import { COMPANY, PRODUCTS, PRODUCTION_CAPACITY, CLIENT_LOGOS } from '@/lib/constants'
import {
  ArrowRight, Check, Shield, Globe, Headphones, BadgeDollarSign,
  Scissors, FlaskConical, Layers, Zap, PackageCheck, Truck,
  ChevronDown, ChevronUp, MessageCircle,
} from 'lucide-react'
import { useState } from 'react'

// ─── Data ────────────────────────────────────────────────────────────────────

const FEATURES = [
  {
    icon: Shield,
    title: 'Quality Focus',
    desc: 'We aim to provide the best quality as per our customer expectations.',
  },
  {
    icon: Globe,
    title: 'Worldwide Shipping',
    desc: 'We offer worldwide shipping using top services like DHL & FedEx.',
  },
  {
    icon: Headphones,
    title: 'Expert Help',
    desc: 'Not sure where to start? Get free consultation with our experts via WhatsApp.',
  },
  {
    icon: BadgeDollarSign,
    title: 'Best Prices',
    desc: 'We offer premium products at the lowest price as per our customer expectations.',
  },
]

const CATEGORIES = [
  {
    title: 'Gloves Catalogue',
    subtitle: 'Fitness, Weightlifting & Safety Gloves',
    image: '/images/category-gloves.jpg',
    href: '/products/gloves',
    accent: '#e63946',
  },
  {
    title: 'Active Wear',
    subtitle: 'Gym wear & performance activewear',
    image: '/images/category-activewear.jpg',
    href: '/products/activewear',
    accent: '#457b9d',
  },
  {
    title: 'Casual Wear',
    subtitle: 'Hoodies, streetwear & tracksuits',
    image: '/images/category-casual.jpg',
    href: '/products/casualwear',
    accent: '#2d6a4f',
  },
  {
    title: 'Accessories',
    subtitle: 'Custom branded accessories',
    image: '/images/category-accessories.jpg',
    href: '/products/accessories',
    accent: '#e9c46a',
  },
]

const WORKFLOW = [
  {
    step: '01',
    icon: Scissors,
    title: 'Pattern Making',
    desc: 'Patterns are designed according to the required sizes and designs. Each product has a different pattern, designed with accuracy and precision.',
  },
  {
    step: '02',
    icon: FlaskConical,
    title: 'Pre-Production Sample',
    desc: 'Before bulk production, we get your approval by making a sample and shipping it to you. Once approved, we move to the next step.',
  },
  {
    step: '03',
    icon: Layers,
    title: 'Material & Fabric Sourcing',
    desc: 'Fabric is sourced from the most reliable and trusted fabric suppliers. Strict quality inspection is done before shifting it to the cutting department.',
  },
  {
    step: '04',
    icon: Zap,
    title: 'Cutting & Printing',
    desc: 'After sourcing, the fabric is cut down into panels. According to client requirements, pieces have printing or embroidery.',
  },
  {
    step: '05',
    icon: PackageCheck,
    title: 'Sewing & Quality Check',
    desc: 'Cut panels are sewn together and the design finally comes to life. All items are carefully inspected to ensure the highest quality standards.',
  },
  {
    step: '06',
    icon: Truck,
    title: 'Packing & Delivery',
    desc: 'After quality checks, items get pressed, logos are installed, and packed in poly bags. Orders are shipped using reliable delivery services.',
  },
]

const FAQS = [
  {
    q: 'Can I Order a Sample?',
    a: 'Yes! We understand you may want to check quality of stitching and fabric before ordering in bulk. Generally it takes us one week to manufacture a sample and three to four days to get it delivered to you.',
  },
  {
    q: 'What Is the Turnaround Time for Club Orders?',
    a: 'Standard turnaround for club/team orders is typically 3–4 weeks from design approval to dispatch. Rush production can be arranged for urgent requirements.',
  },
  {
    q: 'What Is the Minimum Order Quantity (MOQ) Per Article?',
    a: 'We offer low MOQs to support startups and growing brands. Minimum orders start from as low as 50 pieces per style, depending on the product.',
  },
  {
    q: 'Where Can We Ship To?',
    a: 'We ship worldwide using DHL, FedEx, and other top carriers. We export primarily to the UK, USA, Europe, and the Middle East.',
  },
  {
    q: 'What Payment Methods Do You Accept?',
    a: 'We accept bank transfers (T/T), PayPal, and Western Union. A 50% advance is typically required to confirm the order, with the remainder before shipment.',
  },
]

// ─── Components ──────────────────────────────────────────────────────────────

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <button
        className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
        onClick={() => setOpen(!open)}
      >
        <span className="font-semibold text-[#1a1a2e] text-sm pr-4">{q}</span>
        {open ? (
          <ChevronUp size={18} className="text-[#e63946] flex-shrink-0" />
        ) : (
          <ChevronDown size={18} className="text-gray-400 flex-shrink-0" />
        )}
      </button>
      {open && (
        <div className="px-5 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
          {a}
        </div>
      )}
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', country: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const msg = `Hello! I'm reaching out from the website.\n\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nCountry: ${formData.country}\n\n${formData.message}`
    window.open(`https://wa.me/${COMPANY.whatsapp?.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`, '_blank')
  }

  return (
    <div className="pt-[104px] md:pt-[88px]">

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-[600px] md:min-h-[680px] flex items-center overflow-hidden bg-[#0d0d1a]">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero-factory.jpg"
            alt="Tectedge Sports manufacturing"
            fill
            className="object-cover opacity-40"
            priority
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d1a]/90 via-[#0d0d1a]/60 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-[#e63946]/20 border border-[#e63946]/30 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#e63946] animate-pulse" />
              <span className="text-[#e63946] text-xs font-bold uppercase tracking-widest">Sialkot, Pakistan</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] mb-6">
              Custom Sportswear{' '}
              <span className="text-[#e63946]">Manufacture</span>
            </h1>

            <p className="text-white/70 text-lg mb-8 leading-relaxed max-w-xl">
              Custom sportswear manufacturer based in Sialkot. Order single or bulk items; prices may vary.
              Tailored to your needs, we deliver quality garments for teams, events, and personal use.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#e63946] text-white px-8 py-4 rounded font-bold hover:bg-[#c1121f] transition-all duration-300 shadow-lg shadow-[#e63946]/30 hover:shadow-xl hover:-translate-y-0.5"
              >
                Order Yours Now
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-8 py-4 rounded font-bold hover:border-white/60 hover:bg-white/5 transition-all duration-300"
              >
                View Products
              </Link>
            </div>

            {/* Mini stats */}
            <div className="flex flex-wrap gap-6 mt-12 pt-8 border-t border-white/10">
              {[
                { val: '10+', label: 'Years Experience' },
                { val: '50+', label: 'Countries Served' },
                { val: 'Low MOQ', label: 'Startup Friendly' },
              ].map(({ val, label }) => (
                <div key={label}>
                  <p className="text-2xl font-black text-white">{val}</p>
                  <p className="text-white/50 text-xs mt-0.5">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURE PILLS ────────────────────────────────────────────────── */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-gray-100">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-start gap-4 p-6 md:p-8 hover:bg-gray-50 transition-colors group">
                <div className="w-10 h-10 rounded-lg bg-[#e63946]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#e63946] transition-colors">
                  <Icon size={18} className="text-[#e63946] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <p className="font-bold text-[#1a1a2e] text-sm mb-1">{title}</p>
                  <p className="text-gray-500 text-xs leading-relaxed hidden md:block">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ────────────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <div className="relative h-80 md:h-[480px] rounded-2xl overflow-hidden">
              <Image
                src="/images/about-manufacturing.jpg"
                alt="Tectedge manufacturing facility"
                fill
                className="object-cover"
                unoptimized
              />
              {/* Floating stat card */}
              <div className="absolute bottom-6 left-6 bg-white rounded-xl shadow-xl p-5">
                <p className="text-3xl font-black text-[#1a1a2e]">10+</p>
                <p className="text-gray-500 text-xs mt-0.5">Years of Manufacturing Excellence</p>
              </div>
            </div>

            {/* Text */}
            <div>
              <p className="text-[#e63946] font-bold text-xs uppercase tracking-widest mb-3">About Us</p>
              <h2 className="text-3xl md:text-4xl font-black text-[#1a1a2e] leading-tight mb-6">
                Sialkot's Trusted<br />Sports Manufacturer
              </h2>
              <p className="text-gray-600 text-base leading-relaxed mb-6">
                Tectedge Sports is a Pakistan-based manufacturing company from Sialkot — the global hub of sports
                goods production, trusted by international brands for delivering high-quality gloves and custom apparel.
              </p>
              <p className="text-gray-600 text-base leading-relaxed mb-8">
                We specialize in fitness and work gloves, designed for performance, durability, and long-term use.
                Our products are built to meet the expectations of modern fitness brands, Amazon sellers, and
                industrial buyers in the UK, USA, and worldwide markets.
              </p>

              <ul className="space-y-3 mb-8">
                {['Consistent quality across every order', 'Clear communication at every step', 'Reliable on-time production & delivery'].map((point) => (
                  <li key={point} className="flex items-center gap-3 text-sm text-gray-700">
                    <div className="w-5 h-5 rounded-full bg-[#e63946] flex items-center justify-center flex-shrink-0">
                      <Check size={11} className="text-white" />
                    </div>
                    {point}
                  </li>
                ))}
              </ul>

              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-[#1a1a2e] text-white px-7 py-3.5 rounded font-bold text-sm hover:bg-[#e63946] transition-colors"
              >
                Know More About Us
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ───────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-[#e63946] font-bold text-xs uppercase tracking-widest mb-3">Our Range</p>
              <h2 className="text-3xl md:text-4xl font-black text-[#1a1a2e]">Explore By Categories</h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 border border-[#1a1a2e] text-[#1a1a2e] px-6 py-3 rounded font-bold text-sm hover:bg-[#1a1a2e] hover:text-white transition-colors self-start md:self-auto"
            >
              View All Products
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {CATEGORIES.map((cat) => (
              <Link key={cat.href} href={cat.href} className="group block">
                <div className="relative h-52 md:h-72 rounded-xl overflow-hidden">
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    unoptimized
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-white font-black text-base leading-tight mb-1">{cat.title}</p>
                    <p className="text-white/70 text-xs mb-3 hidden md:block">{cat.subtitle}</p>
                    <span
                      className="inline-flex items-center gap-1.5 text-white text-xs font-bold px-3 py-1.5 rounded"
                      style={{ backgroundColor: cat.accent }}
                    >
                      Order Now
                      <ArrowRight size={12} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── WORKFLOW ─────────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-[#e63946] font-bold text-xs uppercase tracking-widest mb-3">Work Process</p>
            <h2 className="text-3xl md:text-4xl font-black text-[#1a1a2e]">Our Workflow</h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto text-sm">
              From design to delivery — a transparent, proven process that guarantees quality at every step.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {WORKFLOW.map(({ step, icon: Icon, title, desc }) => (
              <div
                key={step}
                className="group relative bg-gray-50 rounded-2xl p-7 hover:bg-[#1a1a2e] transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                {/* Step number */}
                <span className="absolute top-5 right-5 text-gray-200 group-hover:text-white/10 font-black text-3xl transition-colors">
                  {step}
                </span>

                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-[#e63946]/10 group-hover:bg-[#e63946] flex items-center justify-center mb-5 transition-colors">
                  <Icon size={22} className="text-[#e63946] group-hover:text-white transition-colors" />
                </div>

                <h3 className="font-black text-[#1a1a2e] group-hover:text-white text-base mb-3 transition-colors">
                  {title}
                </h3>
                <p className="text-gray-500 group-hover:text-white/70 text-sm leading-relaxed transition-colors">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS BAND ───────────────────────────────────────────────────── */}
      <section className="bg-[#e63946] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { val: '10+', label: 'Years in Business' },
              { val: '50+', label: 'Countries Exported To' },
              { val: '500+', label: 'Happy Clients' },
              { val: 'Low MOQ', label: 'Startup Friendly' },
            ].map(({ val, label }) => (
              <div key={label}>
                <p className="text-4xl md:text-5xl font-black text-white">{val}</p>
                <p className="text-white/70 text-sm mt-2 uppercase tracking-wider font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ + CONTACT FORM ───────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* FAQ */}
            <div>
              <p className="text-[#e63946] font-bold text-xs uppercase tracking-widest mb-3">FAQ</p>
              <h2 className="text-3xl font-black text-[#1a1a2e] mb-8">Frequently Asked Questions</h2>
              <div className="space-y-3">
                {FAQS.map((faq) => (
                  <FAQItem key={faq.q} q={faq.q} a={faq.a} />
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <p className="text-[#e63946] font-bold text-xs uppercase tracking-widest mb-2">Get In Touch</p>
              <h3 className="text-2xl font-black text-[#1a1a2e] mb-6">Have Something Else in Mind?</h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                {[
                  { name: 'name', placeholder: 'Name', type: 'text' },
                  { name: 'email', placeholder: 'Email', type: 'email' },
                  { name: 'phone', placeholder: 'Phone Number', type: 'tel' },
                  { name: 'country', placeholder: 'Country', type: 'text' },
                ].map(({ name, placeholder, type }) => (
                  <input
                    key={name}
                    type={type}
                    placeholder={placeholder}
                    value={formData[name as keyof typeof formData]}
                    onChange={(e) => setFormData({ ...formData, [name]: e.target.value })}
                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#e63946] focus:ring-1 focus:ring-[#e63946] transition-colors"
                    required
                  />
                ))}
                <textarea
                  placeholder="Your Question..."
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#e63946] focus:ring-1 focus:ring-[#e63946] transition-colors resize-none"
                />
                <button
                  type="submit"
                  className="w-full bg-[#1a1a2e] text-white py-4 rounded-lg font-bold text-sm hover:bg-[#e63946] transition-colors flex items-center justify-center gap-2"
                >
                  <MessageCircle size={16} />
                  SEND MESSAGE
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ── CLIENT LOGOS ─────────────────────────────────────────────────── */}
      {CLIENT_LOGOS && CLIENT_LOGOS.length > 0 && (
        <section className="py-14 md:py-20 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-center text-gray-400 text-xs font-bold uppercase tracking-widest mb-10">
              Trusted by Leading Brands Worldwide
            </p>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-6 items-center">
              {CLIENT_LOGOS.map((client) => (
                <div
                  key={client.id}
                  className="h-14 flex items-center justify-center px-4 py-2 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                >
                  <img
                    src={client.logo}
                    alt={client.name}
                    className="h-8 w-auto object-contain grayscale hover:grayscale-0 transition-all"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}