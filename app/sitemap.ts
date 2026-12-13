import type { MetadataRoute } from 'next'
import { getProducts } from '@/lib/products'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = 'https://tectedgesports.com'
  const pages = ['', '/about', '/products', '/capabilities', '/manufacturing-process', '/production-capacity', '/clients', '/contact']
  const products = await getProducts()
  return [...pages, ...products.map((product) => `/products/${product.slug}`)].map((path) => ({ url: `${base}${path}` }))
}
