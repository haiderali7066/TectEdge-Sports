'use client'

import Link from 'next/link'
import { useState } from 'react'
import { FiArrowRight, FiArrowUpRight, FiChevronDown, FiMail, FiMapPin, FiMenu, FiX } from 'react-icons/fi'
import { COMPANY } from '@/lib/constants'

const productCollections = [
  {
    label: 'Sports & work gloves',
    description: 'Training, performance and work styles',
    href: '/products#gloves',
  },
  {
    label: 'Custom footballs',
    description: 'Match and training constructions',
    href: '/products#footballs',
  },
  {
    label: 'Hoodies & tracksuits',
    description: 'Teamwear and off-pitch apparel',
    href: '/products#hoodies',
  },
  {
    label: 'Sportswear & essentials',
    description: 'Activewear and everyday apparel',
    href: '/products#other-apparel',
  },
]

const groups = [
  { label: 'Products' },
  { label: 'Manufacturing', links: [
    { label: 'Our capabilities', href: '/capabilities' },
    { label: 'Our process', href: '/manufacturing-process' },
    { label: 'Production capacity', href: '/production-capacity' },
  ] },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="relative z-50 bg-background text-foreground">
      <div className="bg-foreground text-background">
        <div className="mx-auto flex max-w-screen-2xl items-center justify-between gap-4 px-5 py-2 text-xs sm:px-8">
          <span className="flex items-center gap-2"><FiMapPin aria-hidden="true" /> Made in Sialkot, Pakistan</span>
          <a href={`mailto:${COMPANY.email}`} className="hidden items-center gap-2 hover:underline sm:flex"><FiMail aria-hidden="true" /> {COMPANY.email}</a>
        </div>
      </div>
      <div className="border-b border-border">
        <div className="mx-auto flex h-20 max-w-screen-2xl items-center justify-between gap-6 px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-3" aria-label="Tectedge Sports home">
            <span className="flex size-10 items-center justify-center rounded-sm bg-brand text-sm font-black text-background">TE</span>
            <span className="flex flex-col leading-none"><span className="text-xl font-black tracking-tight">TECTEDGE</span><span className="mt-1 text-[10px] font-bold tracking-[0.3em] text-muted-foreground">SPORTS</span></span>
          </Link>
          <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
            <Link className="nav-link" href="/about">About</Link>
            {groups.map((group) => <div className="group relative py-7" key={group.label}>
              <button type="button" className="nav-link flex items-center gap-2" aria-haspopup="true">{group.label}<FiChevronDown aria-hidden="true" className="transition-transform group-hover:rotate-180 group-focus-within:rotate-180" /></button>
              {group.label === 'Products' ? (
                <div className="invisible absolute left-1/2 top-full w-[min(92vw,760px)] -translate-x-1/2 translate-y-2 border border-border bg-background p-5 opacity-0 shadow-2xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 sm:p-7">
                  <div className="flex flex-col justify-between gap-5 border-b border-border pb-5 sm:flex-row sm:items-end">
                    <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">Explore the range</p><p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">Custom-made sports goods, developed around your specifications.</p></div>
                    <Link href="/products" className="inline-flex items-center gap-2 text-sm font-bold hover:text-brand">View all products <FiArrowRight aria-hidden="true" /></Link>
                  </div>
                  <div className="mt-3 grid sm:grid-cols-2">
                    {productCollections.map((collection) => <Link key={collection.href} href={collection.href} className="group/item flex items-start justify-between gap-4 border-b border-border px-3 py-4 transition-colors hover:bg-muted focus-visible:bg-muted sm:border-b-0">
                      <span><span className="block text-sm font-bold">{collection.label}</span><span className="mt-1 block text-xs leading-relaxed text-muted-foreground">{collection.description}</span></span>
                      <FiArrowUpRight aria-hidden="true" className="mt-0.5 shrink-0 text-muted-foreground transition-transform group-hover/item:-translate-y-0.5 group-hover/item:translate-x-0.5 group-hover/item:text-brand" />
                    </Link>)}
                  </div>
                </div>
              ) : (
                <div className="invisible absolute left-0 top-full min-w-56 translate-y-1 border border-border bg-background p-2 opacity-0 shadow-xl transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  {group.links?.map((link) => <Link className="block px-4 py-3 text-sm font-medium hover:bg-muted hover:text-brand focus:bg-muted" href={link.href} key={link.href}>{link.label}</Link>)}
                </div>
              )}
            </div>)}
            <Link className="nav-link" href="/clients">Who we work with</Link>
            <Link className="nav-link" href="/contact">Contact</Link>
          </nav>
          <Link href="/contact" className="hidden items-center gap-3 bg-brand px-5 py-3 text-sm font-bold text-background transition-opacity hover:opacity-90 lg:flex">Start a project <FiArrowUpRight aria-hidden="true" /></Link>
          <button className="flex size-11 items-center justify-center border border-border lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <FiX size={22} /> : <FiMenu size={22} />}</button>
        </div>
      </div>
      {open && <nav id="mobile-navigation" aria-label="Mobile navigation" className="max-h-[75vh] overflow-y-auto border-b border-border bg-background px-5 py-5 lg:hidden">
        <div className="flex flex-col gap-1"><Link href="/about" onClick={() => setOpen(false)} className="py-3 font-semibold">About</Link>
          {groups.map((group) => <details key={group.label} className="border-t border-border py-3"><summary className="cursor-pointer font-semibold">{group.label}</summary><div className="flex flex-col gap-4 px-4 pt-4">{group.label === 'Products' ? <><Link href="/products" onClick={() => setOpen(false)} className="text-sm font-semibold">All products</Link>{productCollections.map((collection) => <Link key={collection.href} href={collection.href} onClick={() => setOpen(false)} className="text-sm text-muted-foreground">{collection.label}</Link>)}</> : group.links?.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="text-sm text-muted-foreground">{link.label}</Link>)}</div></details>)}
          <Link href="/clients" onClick={() => setOpen(false)} className="border-t border-border py-3 font-semibold">Who we work with</Link>
          <Link href="/contact" onClick={() => setOpen(false)} className="bg-brand px-5 py-4 text-center font-bold text-background">Start a project</Link>
        </div>
      </nav>}
    </header>
  )
}
