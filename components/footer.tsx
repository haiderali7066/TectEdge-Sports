import Link from 'next/link'
import { COMPANY, NAVIGATION } from '@/lib/constants'
import { MessageCircle, Mail, MapPin, Phone, Instagram, Facebook, Twitter, Youtube } from 'lucide-react'

const PRODUCT_LINKS = [
  { label: 'Fitness Gloves', href: '/products/fitness-gloves' },
  { label: 'Weightlifting Gloves', href: '/products/weightlifting-gloves' },
  { label: 'Work & Safety Gloves', href: '/products/work-gloves' },
  { label: 'Gym Wear', href: '/products/gym-wear' },
  { label: 'Hoodies & Streetwear', href: '/products/hoodies' },
  { label: 'Tracksuits', href: '/products/tracksuits' },
]

export default function Footer() {
  const whatsappUrl = `https://wa.me/${COMPANY.whatsapp?.replace(/\D/g, '')}?text=${encodeURIComponent(
    "Hello! I'm interested in Tectedge Sports products. Could you provide more information?"
  )}`

  return (
    <footer className="bg-[#0d0d1a] text-white">
      {/* CTA Banner */}
      <div className="bg-[#e63946]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-white/70 mb-1">Ready to start?</p>
            <h3 className="text-2xl font-black text-white">Get a Free Quote Today</h3>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-white text-[#e63946] px-6 py-3 rounded text-sm font-bold hover:bg-white/90 transition-colors shadow-lg"
            >
              <MessageCircle size={16} />
              WhatsApp Us
            </a>
            <Link
              href="/contact"
              className="flex items-center gap-2 border-2 border-white text-white px-6 py-3 rounded text-sm font-bold hover:bg-white/10 transition-colors"
            >
              Send Inquiry
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 bg-[#e63946] rounded flex items-center justify-center">
                <span className="text-white font-black text-sm">TS</span>
              </div>
              <span className="font-black text-white text-xl tracking-tight">
                TECTEDGE
                <span className="font-light text-white/50 ml-1 text-sm">SPORTS</span>
              </span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Pakistan-based sports goods manufacturer from Sialkot — the global hub of sports production.
              Premium gloves, activewear, and custom apparel for brands worldwide.
            </p>

            {/* Social Links */}
            <div className="flex gap-3">
              {[
                { Icon: Facebook, href: '#', label: 'Facebook' },
                { Icon: Instagram, href: '#', label: 'Instagram' },
                { Icon: Twitter, href: '#', label: 'Twitter' },
                { Icon: Youtube, href: '#', label: 'YouTube' },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded bg-white/10 flex items-center justify-center hover:bg-[#e63946] transition-colors"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2">
            <h4 className="font-bold text-white text-xs uppercase tracking-widest mb-5">Useful Links</h4>
            <ul className="space-y-3">
              {NAVIGATION.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/60 hover:text-white text-sm transition-colors hover:translate-x-1 inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div className="md:col-span-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-widest mb-5">Popular Categories</h4>
            <ul className="space-y-3">
              {PRODUCT_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/60 hover:text-white text-sm transition-colors hover:translate-x-1 inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h4 className="font-bold text-white text-xs uppercase tracking-widest mb-5">Contact Us</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href={`tel:${COMPANY.phone}`}
                  className="flex items-start gap-3 text-sm group"
                >
                  <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#e63946] transition-colors">
                    <Phone size={13} />
                  </div>
                  <div>
                    <p className="text-white/40 text-xs mb-0.5">Call Us</p>
                    <p className="text-white/80 group-hover:text-white transition-colors">{COMPANY.phone}</p>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-start gap-3 text-sm group"
                >
                  <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#e63946] transition-colors">
                    <Mail size={13} />
                  </div>
                  <div>
                    <p className="text-white/40 text-xs mb-0.5">Email Us</p>
                    <p className="text-white/80 group-hover:text-white transition-colors break-all">{COMPANY.email}</p>
                  </div>
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center flex-shrink-0">
                  <MapPin size={13} />
                </div>
                <div>
                  <p className="text-white/40 text-xs mb-0.5">Based In</p>
                  <p className="text-white/80">{COMPANY.location}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="text-white/40 hover:text-white/70 text-xs transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-white/40 hover:text-white/70 text-xs transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}