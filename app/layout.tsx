import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import Header from '@/components/header'
import Footer from '@/components/footer'
import WhatsAppButton from '@/components/whatsapp-button'

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono' })
export const viewport: Viewport = { themeColor: '#05162e' }
export const metadata: Metadata = {
  metadataBase: new URL('https://tectedgesports.com'),
  title: { default: 'Tectedge Sports | Custom Gloves & Sportswear Manufacturer', template: '%s | Tectedge Sports' },
  description: 'Tectedge Sports manufactures custom fitness gloves, boxing gloves and sportswear in Sialkot, Pakistan for brands and businesses worldwide.',
  applicationName: 'Tectedge Sports',
  openGraph: { type: 'website', siteName: 'Tectedge Sports', title: 'Tectedge Sports | Custom Gloves & Sportswear', description: 'Custom gloves and sportswear made for your brand in Sialkot, Pakistan.', images: [{ url: '/images/hero-factory.jpg', alt: 'Tectedge Sports manufacturing' }] },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/icon.svg', apple: '/apple-icon.png' },
}
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${geist.variable} ${geistMono.variable} bg-background`}><head><style>{'*, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }'}</style></head><body className="bg-background font-sans text-foreground antialiased"><Header /><main className="min-h-screen">{children}</main><Footer /><WhatsAppButton />{process.env.NODE_ENV === 'production' && <Analytics />}</body></html>
}
