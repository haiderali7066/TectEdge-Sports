import type { Metadata } from 'next'
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import ContactForm from '@/components/contact-form'
import { COMPANY } from '@/lib/constants'

export const metadata: Metadata = { title: 'Contact', description: 'Talk to Tectedge Sports about custom gloves, sportswear, samples and manufacturing in Sialkot.', alternates: { canonical: '/contact' } }

export default function Contact() {
  return <main>
    <section className="bg-foreground py-20 text-background md:py-28"><div className="mx-auto max-w-screen-2xl px-5 sm:px-8"><p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-light">Let’s talk</p><h1 className="mt-4 max-w-3xl text-balance text-4xl font-bold tracking-tight md:text-6xl">Have a product in mind? Let’s make it happen.</h1><p className="mt-6 max-w-xl text-lg leading-relaxed text-background/75">Tell us what you’re working on. We’re here to help with product ideas, samples, and manufacturing questions.</p></div></section>
    <section className="bg-background py-20"><div className="mx-auto grid max-w-screen-2xl gap-16 px-5 sm:px-8 lg:grid-cols-2"><div><p className="eyebrow">Start a conversation</p><h2 className="mt-3 text-3xl font-bold">Tell us a little about your project.</h2><p className="mb-8 mt-4 max-w-xl leading-relaxed text-muted-foreground">Share as much detail as you can, and we’ll take it from there.</p><ContactForm /></div><div className="bg-muted p-8 md:p-10"><h2 className="text-2xl font-bold">Prefer to reach out directly?</h2><p className="mt-3 leading-relaxed text-muted-foreground">Our team in Sialkot would be happy to hear from you.</p><div className="mt-10 flex flex-col gap-7"><a href={`mailto:${COMPANY.email}`} className="flex items-start gap-4"><FiMail className="mt-1 text-brand" size={22} /><span><span className="block text-sm text-muted-foreground">Email</span><span className="mt-1 block break-all font-semibold">{COMPANY.email}</span></span></a><a href={`tel:${COMPANY.phone}`} className="flex items-start gap-4"><FiPhone className="mt-1 text-brand" size={22} /><span><span className="block text-sm text-muted-foreground">Phone</span><span className="mt-1 block font-semibold">{COMPANY.phone}</span></span></a><div className="flex items-start gap-4"><FiMapPin className="mt-1 text-brand" size={22} /><span><span className="block text-sm text-muted-foreground">Based in</span><span className="mt-1 block font-semibold">{COMPANY.location}</span></span></div></div></div></div>    </section>
  </main>
}
