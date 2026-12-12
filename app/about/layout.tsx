import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'About Us', description: 'Get to know Tectedge Sports, a custom gloves and sportswear manufacturer based in Sialkot, Pakistan.', alternates: { canonical: '/about' } }
export default function AboutLayout({ children }: { children: React.ReactNode }) { return children }
