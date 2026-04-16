interface TimelineStepProps {
  step: number
  title: string
  description: string
  isLast?: boolean
}

export default function TimelineStep({
  step,
  title,
  description,
  isLast = false,
}: TimelineStepProps) {
  return (
    <div className="flex gap-4">
      {/* Step indicator */}
      <div className="flex flex-col items-center">
        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-foreground text-white font-bold text-sm">
          {step}
        </div>
        {!isLast && (
          <div className="w-0.5 h-24 bg-border mt-2"></div>
        )}
      </div>

      {/* Content */}
      <div className="pb-8">
        <h3 className="font-semibold text-lg mb-2">{title}</h3>
        <p className="text-muted-foreground text-sm">{description}</p>
      </div>
    </div>
  )
}
