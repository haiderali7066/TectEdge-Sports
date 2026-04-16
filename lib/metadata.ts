import { Metadata } from 'next'

export const siteConfig = {
  name: 'Tectedge Sports',
  description: 'Pakistan-based manufacturer of premium sports gloves and custom apparel. Trusted by international brands for quality and reliability.',
  url: 'https://tectedgesports.com',
  ogImage: 'https://tectedgesports.com/og-image.jpg',
  keywords: ['sports gloves', 'fitness gloves', 'boxing gloves', 'manufacturing', 'Pakistan', 'sportswear'],
}

export function createMetadata(
  title: string,
  description: string,
  path?: string
): Metadata {
  const url = path ? `${siteConfig.url}${path}` : siteConfig.url

  return {
    title: `${title} | ${siteConfig.name}`,
    description,
    keywords: siteConfig.keywords,
    authors: [{ name: siteConfig.name }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url,
      siteName: siteConfig.name,
      title,
      description,
      images: [
        {
          url: siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [siteConfig.ogImage],
      creator: '@tectedgesports',
    },
    robots: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    alternates: {
      canonical: url,
    },
  }
}
