import type { IconType } from 'react-icons'
import { FiEdit3, FiSettings, FiSun, FiZap } from 'react-icons/fi'

const iconMap: Record<string, IconType> = {
  Zap: FiZap,
  Lightbulb: FiSun,
  Factory: FiSettings,
  Palette: FiEdit3,
}

interface CapabilityCardProps {
  title: string
  description: string
  icon: string
}

export default function CapabilityCard({
  title,
  description,
  icon,
}: CapabilityCardProps) {
  const Icon = iconMap[icon] || FiZap

  return (
    <div className="bg-card border border-border p-8 rounded-xl hover:border-primary hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 group cursor-pointer h-full">
      <div className="inline-block p-3 bg-primary/10 rounded-lg mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
        <Icon size={28} className="text-primary" />
      </div>
      <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">{title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
    </div>
  )
}
