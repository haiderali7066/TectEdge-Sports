import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Products', description: 'Explore custom fitness gloves, boxing gloves, work gloves and apparel made by Tectedge Sports.', alternates: { canonical: '/products' } }
export default function ProductsLayout({ children }: { children: React.ReactNode }) { return children }
