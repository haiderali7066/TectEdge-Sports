import type { MetadataRoute } from 'next'
import { PRODUCTS } from '@/lib/constants'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://tectedgesports.com'
  const pages = ['', '/about', '/products', '/capabilities', '/manufacturing-process', '/production-capacity', '/clients', '/contact']
  return [...pages, ...PRODUCTS.map((product) => `/products/${product.slug}`)].map((path) => ({ url: `${base}${path}` }))
}
