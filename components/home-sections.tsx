import Image from 'next/image'
import Link from 'next/link'
import { FiArrowRight, FiCheck } from 'react-icons/fi'
import { cms } from '@/lib/cms'

export default async function HomeSections() {
  const entry = await cms.getEntry('homepage', 'home')
  if (!entry) return null
  const content = entry.data
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: content.faqs.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  }

  return <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c') }}
    />
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div><p className="eyebrow">From idea to production</p><h2 className="mt-3 max-w-2xl text-balance text-3xl font-bold tracking-tight md:text-5xl">{content.processHeading}</h2></div>
          <p className="max-w-md leading-relaxed text-muted-foreground">{content.processDescription}</p>
        </div>
        <div className="mt-12 grid gap-8 border-t border-border pt-8 md:grid-cols-3 md:gap-12">
          {content.steps.map((step, index) => <div key={step.title}><span className="font-mono text-sm font-semibold text-brand">{String(index + 1).padStart(2, '0')}</span><h3 className="mt-5 text-xl font-bold">{step.title}</h3><p className="mt-3 leading-relaxed text-muted-foreground">{step.description}</p></div>)}
        </div>
        <Link href="/manufacturing-process" className="mt-10 inline-flex items-center gap-3 border-b border-brand pb-2 text-sm font-bold">Explore the process <FiArrowRight aria-hidden="true" /></Link>
      </div>
    </section>
    <section className="bg-muted py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-end">
          <div>
            <p className="eyebrow">A little less back-and-forth</p>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight md:text-5xl">{content.partnershipHeading}</h2>
          </div>
          <p className="max-w-2xl leading-relaxed text-muted-foreground">{content.partnershipDescription}</p>
        </div>
        <div className="mt-10 grid gap-6 border-t border-border pt-8 md:grid-cols-3 md:gap-10">
          {content.partnershipSteps.map((step) => <article key={step.title} className="flex flex-col gap-3">
            <h3 className="text-lg font-bold">{step.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{step.description}</p>
          </article>)}
        </div>
      </div>
    </section>
    <section className="bg-foreground text-background">
      <div className="mx-auto grid max-w-7xl items-center md:grid-cols-2">
        <div className="relative min-h-80 self-stretch md:min-h-[520px]"><Image src="/images/products/fitness-gloves.jpg" alt="Fitness gloves ready for customization" fill className="object-cover" /></div>
        <div className="px-5 py-16 sm:px-8 md:px-14 md:py-20"><p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-light">Made yours</p><h2 className="mt-4 text-balance text-3xl font-bold tracking-tight md:text-5xl">{content.customHeading}</h2><p className="mt-6 leading-relaxed text-background/75">{content.customDescription}</p><ul className="mt-8 flex flex-col gap-4">{content.customDetails.map(detail => <li key={detail} className="flex items-start gap-3 text-sm font-semibold"><FiCheck className="mt-0.5 shrink-0 text-brand-light" aria-hidden="true" />{detail}</li>)}</ul><Link href="/contact" className="mt-10 inline-flex items-center gap-4 bg-brand px-6 py-4 text-sm font-bold text-background hover:opacity-90">Discuss your project <FiArrowRight aria-hidden="true" /></Link></div>
      </div>
    </section>
    <section className="bg-background py-20 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
        <div><p className="eyebrow">Good to know</p><h2 className="mt-3 text-balance text-3xl font-bold tracking-tight md:text-5xl">{content.faqHeading}</h2></div>
        <div className="divide-y divide-border border-y border-border">
          {content.faqs.map((faq) => <details key={faq.question} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-left font-semibold marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand">
              {faq.question}<span aria-hidden="true" className="text-xl text-brand transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="max-w-2xl pt-4 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
          </details>)}
        </div>
      </div>
    </section>
    <section className="bg-muted py-20 md:py-24"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-end"><div><p className="eyebrow">Let&apos;s make something together</p><h2 className="mt-3 max-w-2xl text-balance text-3xl font-bold tracking-tight md:text-5xl">{content.contactHeading}</h2><p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">{content.contactDescription}</p></div><Link href="/contact" className="inline-flex items-center justify-center gap-6 self-start bg-foreground px-7 py-4 text-sm font-bold text-background hover:opacity-90 md:self-auto">Start a conversation <FiArrowRight aria-hidden="true" /></Link></div></section>
  </>
}
