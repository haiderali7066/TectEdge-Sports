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
    <Link href={`/products/${slug}`}>
      <div className="bg-white border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 h-full cursor-pointer group">
        <div className="relative w-full h-56 bg-muted overflow-hidden">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            unoptimized
          />
        </div>
        <div className="p-6">
          <h3 className="font-bold text-lg mb-2 text-foreground">{name}</h3>
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
            {shortDescription}
          </p>
          <div className="text-foreground font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all duration-300">
            Learn More <span className="group-hover:translate-x-1 transition-transform">→</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
