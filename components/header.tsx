'use client'

import Link from 'next/link'
import { COMPANY, NAVIGATION } from '@/lib/constants'
import { Menu, X, Phone, Mail, MapPin, ChevronDown } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Contact Bar */}
      <div className="bg-[#1a1a2e] text-white/80 text-xs py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a
              href={`tel:${COMPANY.phone}`}
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone size={12} />
              <span>{COMPANY.phone}</span>
            </a>
            <a
              href={`mailto:${COMPANY.email}`}
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail size={12} />
              <span>{COMPANY.email}</span>
            </a>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin size={12} />
            <span>{COMPANY.location}</span>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div
        className={`transition-all duration-300 ${
          isScrolled
            ? 'bg-white/98 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.12)]'
            : 'bg-white shadow-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-[#1a1a2e] rounded flex items-center justify-center">
              <span className="text-white font-black text-xs">TS</span>
            </div>
            <span className="font-black text-[#1a1a2e] text-lg tracking-tight group-hover:text-[#e63946] transition-colors">
              TECTEDGE
              <span className="font-light text-gray-400 ml-1 text-sm">SPORTS</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAVIGATION.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative px-4 py-2 text-sm font-medium text-gray-600 hover:text-[#1a1a2e] transition-colors group"
              >
                {item.label}
                <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-[#e63946] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={`https://wa.me/${COMPANY.whatsapp?.replace(/\D/g, '')}?text=Hello! I'm interested in Tectedge Sports products.`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-[#1a1a2e] hover:text-[#e63946] transition-colors"
            >
              WhatsApp
            </a>
            <Link
              href="/contact"
              className="bg-[#e63946] text-white px-5 py-2.5 rounded text-sm font-bold hover:bg-[#c1121f] transition-colors shadow-md hover:shadow-lg"
            >
              Quick Inquiry
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 rounded hover:bg-gray-100 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={22} className="text-[#1a1a2e]" /> : <Menu size={22} className="text-[#1a1a2e]" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div
        className={`md:hidden bg-white border-t border-gray-100 shadow-xl transition-all duration-300 overflow-hidden ${
          isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
          {/* Contact Info Mobile */}
          <div className="flex gap-4 py-3 border-b border-gray-100 mb-2">
            <a href={`tel:${COMPANY.phone}`} className="flex items-center gap-1.5 text-xs text-gray-500">
              <Phone size={12} />
              {COMPANY.phone}
            </a>
          </div>
          {NAVIGATION.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center justify-between px-3 py-3 rounded text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-[#1a1a2e] transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-2 pb-2 flex gap-2">
            <Link
              href="/contact"
              className="flex-1 bg-[#e63946] text-white px-4 py-3 rounded text-sm font-bold text-center hover:bg-[#c1121f] transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Quick Inquiry
            </Link>
            <a
              href={`https://wa.me/${COMPANY.whatsapp?.replace(/\D/g, '')}?text=Hello!`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-green-500 text-white px-4 py-3 rounded text-sm font-bold text-center hover:bg-green-600 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}