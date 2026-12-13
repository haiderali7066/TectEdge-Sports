import Link from 'next/link'
import { FiArrowUpRight, FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import { COMPANY } from '@/lib/constants'

const links = [
  { title: 'Explore', items: [{ label: 'About us', href: '/about' }, { label: 'Our products', href: '/products' }, { label: 'Our capabilities', href: '/capabilities' }, { label: 'Who we work with', href: '/clients' }] },
  { title: 'Manufacturing', items: [{ label: 'Our process', href: '/manufacturing-process' }, { label: 'Production capacity', href: '/production-capacity' }, { label: 'Get in touch', href: '/contact' }] },
]
export default function Footer() {
  return <footer className="bg-foreground text-background">
    <div className="border-b border-background/20"><div className="mx-auto flex max-w-screen-2xl flex-col justify-between gap-8 px-5 py-14 sm:px-8 md:flex-row md:items-end">
      <div><p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-background/70">Let’s make something great</p><h2 className="max-w-2xl text-balance text-3xl font-bold tracking-tight md:text-4xl">Your next product starts with a conversation.</h2></div>
      <Link href="/contact" className="inline-flex w-fit items-center gap-5 bg-brand px-6 py-4 text-sm font-bold text-background">Tell us about your project <FiArrowUpRight aria-hidden="true" /></Link>
    </div></div>
    <div className="mx-auto max-w-screen-2xl px-5 py-16 sm:px-8"><div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
      <div className="lg:col-span-4"><Link href="/" className="text-2xl font-black tracking-tight">TECTEDGE <span className="text-sm font-medium tracking-widest text-background/60">SPORTS</span></Link><p className="mt-5 max-w-xs text-sm leading-6 text-background/70">Thoughtfully made gloves and apparel for brands, teams, and businesses around the world. Proudly based in Sialkot.</p></div>
      {links.map((group) => <div className="lg:col-span-2" key={group.title}><h3 className="mb-5 text-xs font-bold uppercase tracking-widest text-background/60">{group.title}</h3><ul className="flex flex-col gap-3">{group.items.map((item) => <li key={item.href}><Link href={item.href} className="text-sm text-background/80 hover:text-background">{item.label}</Link></li>)}</ul></div>)}
      <div className="lg:col-span-4"><h3 className="mb-5 text-xs font-bold uppercase tracking-widest text-background/60">Get in touch</h3><div className="flex flex-col gap-4 text-sm text-background/80"><a className="flex items-center gap-3 hover:text-background" href={`mailto:${COMPANY.email}`}><FiMail aria-hidden="true" />{COMPANY.email}</a><a className="flex items-center gap-3 hover:text-background" href={`tel:${COMPANY.phone}`}><FiPhone aria-hidden="true" />{COMPANY.phone}</a><p className="flex items-center gap-3"><FiMapPin aria-hidden="true" />{COMPANY.location}</p></div></div>
    </div><div className="mt-16 flex flex-col justify-between gap-3 border-t border-background/20 pt-6 text-xs text-background/60 sm:flex-row"><p>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p><p>Developed by <a href="https://devntomsolutions.com" target="_blank" rel="noopener noreferrer" className="text-background underline underline-offset-4">Devntom Solutions</a></p></div></div>
  </footer>
}
