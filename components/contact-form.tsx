'use client'

import { useState } from 'react'
import { FiArrowUpRight } from 'react-icons/fi'
import { COMPANY } from '@/lib/constants'

interface ContactFormProps { title?: string; subtitle?: string }
export default function ContactForm({ title, subtitle }: ContactFormProps) {
  const [form, setForm] = useState({ name: '', email: '', country: '', message: '' })
  const [opened, setOpened] = useState(false)
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const subject = encodeURIComponent(`Manufacturing inquiry from ${form.name}`)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nCountry: ${form.country}\n\n${form.message}`)
    window.location.href = `mailto:${COMPANY.email}?subject=${subject}&body=${body}`
    setOpened(true)
  }
  const inputClass = 'mt-2 w-full border border-border bg-background px-4 py-3 text-foreground outline-none focus:ring-2 focus:ring-brand'
  return <div className="w-full max-w-xl">{title && <h2 className="mb-2 text-2xl font-bold">{title}</h2>}{subtitle && <p className="mb-6 text-muted-foreground">{subtitle}</p>}
    <form onSubmit={submit} className="flex flex-col gap-5">
      <label className="text-sm font-semibold" htmlFor="inquiry-name">Your name <input required maxLength={100} id="inquiry-name" name="name" autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} /></label>
      <label className="text-sm font-semibold" htmlFor="inquiry-email">Email address <input required maxLength={254} type="email" id="inquiry-email" name="email" autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputClass} /></label>
      <label className="text-sm font-semibold" htmlFor="inquiry-country">Country <input required maxLength={100} id="inquiry-country" name="country" autoComplete="country-name" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} className={inputClass} /></label>
      <label className="text-sm font-semibold" htmlFor="inquiry-message">Tell us about your project <textarea required maxLength={4000} id="inquiry-message" name="message" rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={inputClass} placeholder="Product, quantity, customization, or any questions..." /></label>
      <button type="submit" className="inline-flex w-fit items-center gap-5 bg-brand px-6 py-4 text-sm font-bold text-background hover:opacity-90">Open email draft <FiArrowUpRight aria-hidden="true" /></button>
      <p className="text-sm leading-6 text-muted-foreground" role="status">{opened ? 'Your email app should open with a draft. Please review and send it to complete your inquiry.' : `This opens a draft in your email app addressed to ${COMPANY.email}.`}</p>
    </form>
  </div>
}
