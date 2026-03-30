import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import ParticleField from "@/components/ParticleField"
import { ChevronDown, Terminal } from "lucide-react"

const roles = [
  "Cloud Architect",
  "DevOps Engineer",
  "Platform Engineer",
  "SRE Specialist",
  "Infrastructure Wizard",
]

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)
  }, [])

  // Typewriter effect
  useEffect(() => {
    const currentRole = roles[roleIndex]

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setDisplayText(currentRole.slice(0, displayText.length + 1))
          if (displayText.length === currentRole.length) {
            setTimeout(() => setIsDeleting(true), 2000)
          }
        } else {
          setDisplayText(currentRole.slice(0, displayText.length - 1))
          if (displayText.length === 0) {
            setIsDeleting(false)
            setRoleIndex((prev) => (prev + 1) % roles.length)
          }
        }
      },
      isDeleting ? 40 : 80
    )

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, roleIndex])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.png"
          alt=""
          className="w-full h-full object-cover opacity-40"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
      </div>

      {/* Gold radial glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] opacity-30"
        style={{ background: "var(--gradient-hero)" }}
        aria-hidden="true"
      />

      <ParticleField />

      <div className="relative z-10 container mx-auto px-6 text-center">
        {/* Status badge */}
        <div
          className={cn(
            "inline-flex items-center gap-2 px-4 py-2 rounded-full glass-gold mb-8 opacity-0",
            loaded && "animate-fade-up"
          )}
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <span className="text-xs font-mono font-medium text-gold-light tracking-wide">
            Available for new opportunities
          </span>
        </div>

        {/* Main heading */}
        <h1
          className={cn(
            "font-display font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.9] mb-6 opacity-0",
            loaded && "animate-fade-up [animation-delay:0.15s]"
          )}
        >
          <span className="text-foreground">Building the</span>
          <br />
          <span className="text-gradient-gold">Infrastructure</span>
          <br />
          <span className="text-foreground">of Tomorrow</span>
        </h1>

        {/* Typewriter role */}
        <div
          className={cn(
            "flex items-center justify-center gap-2 mb-8 opacity-0",
            loaded && "animate-fade-up [animation-delay:0.3s]"
          )}
        >
          <Terminal size={18} className="text-primary" />
          <span className="font-mono text-lg sm:text-xl text-muted-foreground">
            {"~ $ "}
            <span className="text-gold-light">{displayText}</span>
            <span className="cursor-blink text-primary" />
          </span>
        </div>

        {/* Description */}
        <p
          className={cn(
            "text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed opacity-0",
            loaded && "animate-fade-up [animation-delay:0.45s]"
          )}
        >
          Designing resilient cloud architectures, automating everything in sight, and
          shipping infrastructure that scales to millions. Kubernetes whisperer with a
          passion for zero-downtime deployments.
        </p>

        {/* CTA buttons */}
        <div
          className={cn(
            "flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 opacity-0",
            loaded && "animate-fade-up [animation-delay:0.6s]"
          )}
        >
          <button
            onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-3.5 rounded-lg bg-primary text-primary-foreground font-semibold text-base hover:shadow-[var(--shadow-gold)] hover:scale-[1.03] active:scale-[0.97] transition-all duration-300"
          >
            View My Work
          </button>
          <button
            onClick={() => document.querySelector("#blog")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-3.5 rounded-lg border border-gold/30 text-gold-light bg-transparent hover:bg-gold/10 hover:border-gold/50 font-medium text-base transition-all duration-300"
          >
            Read the Blog
          </button>
        </div>

        {/* Stats row */}
        <div
          className={cn(
            "grid grid-cols-3 gap-8 max-w-lg mx-auto opacity-0",
            loaded && "animate-fade-up [animation-delay:0.75s]"
          )}
        >
          {[
            { value: "8+", label: "Years Experience" },
            { value: "50+", label: "Projects Delivered" },
            { value: "99.9%", label: "Uptime Achieved" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-display font-bold text-gradient-gold">
                {stat.value}
              </div>
              <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })}
        className={cn(
          "absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors opacity-0",
          loaded && "animate-fade-in [animation-delay:1.2s]"
        )}
        aria-label="Scroll to about section"
      >
        <span className="text-xs font-mono tracking-widest uppercase">Scroll</span>
        <ChevronDown size={18} className="animate-bounce" />
      </button>
    </section>
  )
}