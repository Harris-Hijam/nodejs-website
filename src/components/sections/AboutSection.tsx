import { useScrollAnimation, useAnimatedCounter } from "@/hooks/useScrollAnimation"
import { cn } from "@/lib/utils"
import SectionHeading from "@/components/SectionHeading"
import { Cloud, GitBranch, Shield, Zap } from "lucide-react"

const highlights = [
  {
    icon: Cloud,
    title: "Cloud Native",
    description: "Multi-cloud expertise across AWS, GCP, and Azure with cost-optimized architectures",
  },
  {
    icon: GitBranch,
    title: "CI/CD Mastery",
    description: "End-to-end pipeline automation from commit to production with zero-touch deployments",
  },
  {
    icon: Shield,
    title: "Security First",
    description: "DevSecOps practitioner embedding security at every stage of the pipeline",
  },
  {
    icon: Zap,
    title: "Performance",
    description: "Infrastructure optimization achieving sub-second response times at scale",
  },
]

function StatCounter({ target, suffix, label }: { target: number; suffix: string; label: string }) {
  const { ref, count } = useAnimatedCounter(target)

  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl sm:text-4xl font-display font-bold text-gradient-gold">
        {count}{suffix}
      </div>
      <div className="text-sm text-muted-foreground mt-2">{label}</div>
    </div>
  )
}

export default function AboutSection() {
  const { ref: sectionRef, isVisible } = useScrollAnimation()

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="container mx-auto px-6">
        <SectionHeading
          badge="About Me"
          title="Engineering Excellence"
          subtitle="Bridging the gap between development and operations with automation, reliability, and scalable solutions"
        />

        <div ref={sectionRef} className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Portrait */}
          <div
            className={cn(
              "relative opacity-0",
              isVisible && "animate-slide-right"
            )}
          >
            <div className="relative rounded-2xl overflow-hidden border-gradient-gold">
              <img
                src="/images/about-portrait.png"
                alt="DevOps Engineer portrait"
                className="w-full aspect-[4/5] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />

              {/* Floating terminal card */}
              <div className="absolute bottom-6 left-6 right-6 glass rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                  <span className="text-xs text-muted-foreground font-mono ml-2">terminal</span>
                </div>
                <code className="text-xs font-mono text-gold-light block">
                  $ kubectl get pods --all-namespaces
                  <br />
                  <span className="text-emerald-400">All systems operational</span>
                </code>
              </div>
            </div>

            {/* Decorative glow */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] rounded-full bg-gold/5 blur-[80px]" aria-hidden="true" />
          </div>

          {/* Content */}
          <div className={cn("opacity-0", isVisible && "animate-slide-left")}>
            <p className="text-muted-foreground leading-relaxed mb-6">
              With over 8 years in the DevOps and cloud infrastructure space, I have architected
              and maintained platforms handling millions of requests daily. My approach combines
              deep technical expertise with a relentless focus on automation, observability,
              and developer experience.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-10">
              From migrating monoliths to microservices, building Kubernetes clusters from
              scratch, to designing GitOps workflows that empower entire engineering teams,
              I thrive on solving complex infrastructure challenges that unlock business velocity.
            </p>

            {/* Highlight cards */}
            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {highlights.map((item, i) => (
                <div
                  key={item.title}
                  className={cn(
                    "p-4 rounded-xl glass-gold hover:bg-gold/10 transition-all duration-300 group opacity-0",
                    isVisible && "animate-fade-up",
                  )}
                  style={{ animationDelay: `${0.3 + i * 0.1}s` }}
                >
                  <item.icon size={20} className="text-primary mb-2 group-hover:scale-110 transition-transform" />
                  <h3 className="text-sm font-semibold text-foreground mb-1">{item.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>

            {/* Counters */}
            <div className="grid grid-cols-3 gap-6">
              <StatCounter target={500} suffix="+" label="Deployments / Month" />
              <StatCounter target={99} suffix=".9%" label="Uptime SLA" />
              <StatCounter target={40} suffix="%" label="Cost Reduction" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}