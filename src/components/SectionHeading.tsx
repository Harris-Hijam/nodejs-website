import { useScrollAnimation } from "@/hooks/useScrollAnimation"
import { cn } from "@/lib/utils"

interface SectionHeadingProps {
  badge: string
  title: string
  subtitle?: string
  className?: string
}

export default function SectionHeading({ badge, title, subtitle, className }: SectionHeadingProps) {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <div ref={ref} className={cn("text-center mb-16", className)}>
      <span
        className={cn(
          "inline-block px-4 py-1.5 rounded-full text-xs font-mono font-medium tracking-wider uppercase border border-gold/20 bg-gold/5 text-gold-light mb-6 opacity-0",
          isVisible && "animate-fade-up"
        )}
      >
        {badge}
      </span>
      <h2
        className={cn(
          "text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4 opacity-0",
          isVisible && "animate-fade-up [animation-delay:0.1s]"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg opacity-0",
            isVisible && "animate-fade-up [animation-delay:0.2s]"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}