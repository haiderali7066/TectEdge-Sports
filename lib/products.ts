import { cms } from '@/lib/cms'

export type Product = {
  slug: string
  title: string
  category: 'gloves' | 'footballs' | 'apparel'
  group: 'gloves' | 'footballs' | 'hoodies' | 'other-apparel'
  image: string
  shortDescription: string
  description: string
  features: string[]
  materials: string[]
  moq: string
  customization: string[]
  productionCapacity: string
}

export async function getProducts(): Promise<Product[]> {
  const entries = await cms.getEntries('products')
  return entries
    .filter((entry) => entry.data.status === 'published')
    .map((entry) => ({ ...entry.data, slug: entry.slug }))
}
