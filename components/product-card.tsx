import Link from 'next/link'
import Image from 'next/image'

interface ProductCardProps {
  slug: string
  name: string
  image: string
  shortDescription: string
}

export default function ProductCard({
  slug,
  name,
  image,
  shortDescription,
}: ProductCardProps) {
  return (
    <Link href={`/products/${slug}`} className="group flex h-full flex-col overflow-hidden border border-border bg-background transition-shadow hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <Image src={image} alt={name} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
      </div>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h3 className="text-lg font-bold tracking-tight text-foreground">{name}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{shortDescription}</p>
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand">
          Explore product <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
        </span>
      </div>
    </Link>
  )
}
