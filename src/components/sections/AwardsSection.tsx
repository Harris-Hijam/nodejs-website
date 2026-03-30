import { useScrollAnimation } from "@/hooks/useScrollAnimation"
import { cn } from "@/lib/utils"
import SectionHeading from "@/components/SectionHeading"
import { Award, Trophy, Star, ExternalLink } from "lucide-react"

interface Certification {
  title: string
  issuer: string
  date: string
  credentialId: string
  icon: typeof Award
  tier: "gold" | "silver" | "bronze"
}

const certifications: Certification[] = [
  {
    title: "AWS Solutions Architect Professional",
    issuer: "Amazon Web Services",
    date: "2025",
    credentialId: "AWS-SAP-2025",
    icon: Trophy,
    tier: "gold",
  },
  {
    title: "Certified Kubernetes Administrator (CKA)",
    issuer: "Cloud Native Computing Foundation",
    date: "2024",
    credentialId: "CKA-2024-LF",
    icon: Award,
    tier: "gold",
  },
  {
    title: "HashiCorp Terraform Associate",
    issuer: "HashiCorp",
    date: "2024",
    credentialId: "HC-TERRA-2024",
    icon: Award,
    tier: "silver",
  },
  {
    title: "Google Cloud Professional DevOps Engineer",
    issuer: "Google Cloud",
    date: "2024",
    credentialId: "GCP-DEVOPS-2024",
    icon: Trophy,
    tier: "gold",
  },
  {
    title: "Certified Kubernetes Security Specialist (CKS)",
    issuer: "Cloud Native Computing Foundation",
    date: "2023",
    credentialId: "CKS-2023-LF",
    icon: Star,
    tier: "silver",
  },
  {
    title: "AWS DevOps Engineer Professional",
    issuer: "Amazon Web Services",
    date: "2023",
    credentialId: "AWS-DOP-2023",
    icon: Trophy,
    tier: "gold",
  },
]

const achievements = [
  { label: "KubeCon Speaker", year: "2025", description: "Presented on multi-cluster networking patterns" },
  { label: "Open Source Contributor", year: "2024", description: "Top 50 contributor to Terraform AWS provider" },
  { label: "DevOps Excellence Award", year: "2024", description: "Internal award for CI/CD platform redesign" },
  { label: "HashiCorp Ambassador", year: "2023", description: "Community advocacy for Terraform and Vault" },
]

const tierStyles = {
  gold: "border-gold/30 bg-gold/5 hover:bg-gold/10",
  silver: "border-border bg-surface hover:bg-surface-elevated",
  bronze: "border-border bg-surface hover:bg-surface-elevated",
}

export default function AwardsSection() {
  const { ref: certRef, isVisible: certVisible } = useScrollAnimation()
  const { ref: achRef, isVisible: achVisible } = useScrollAnimation()

  return (
    <section id="awards" className="relative py-24 sm:py-32">
      <div className="container mx-auto px-6">
        <SectionHeading
          badge="Recognition"
          title="Certifications & Awards"
          subtitle="Industry-recognized credentials and achievements that validate deep technical expertise"
        />

        {/* Certifications grid */}
        <div ref={certRef} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {certifications.map((cert, i) => {
            const Icon = cert.icon
            return (
              <div
                key={cert.credentialId}
                className={cn(
                  "group relative p-6 rounded-xl border transition-all duration-300 cursor-default opacity-0",
                  tierStyles[cert.tier],
                  "hover:shadow-[var(--shadow-card-hover)]",
                  certVisible && "animate-fade-up"
                )}
                style={{ animationDelay: `${0.08 * i}s` }}
              >
                {cert.tier === "gold" && (
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
                )}

                <div className="flex items-start gap-4">
                  <div className={cn(
                    "p-2.5 rounded-lg shrink-0",
                    cert.tier === "gold" ? "bg-gold/15 text-primary" : "bg-surface-elevated text-muted-foreground"
                  )}>
                    <Icon size={20} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-bold text-foreground mb-1 leading-tight">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-muted-foreground mb-2">{cert.issuer}</p>
                    <div className="flex items-center gap-3 text-[10px] font-mono text-muted-foreground/70">
                      <span>{cert.date}</span>
                      <span className="flex items-center gap-1 text-primary/70 hover:text-primary transition-colors cursor-pointer">
                        <ExternalLink size={10} />
                        Verify
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Achievements */}
        <div ref={achRef}>
          <h3 className={cn(
            "text-center font-display text-xl font-bold text-foreground mb-8 opacity-0",
            achVisible && "animate-fade-up"
          )}>
            Notable Achievements
          </h3>

          <div className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
            {achievements.map((ach, i) => (
              <div
                key={ach.label}
                className={cn(
                  "flex items-start gap-4 p-5 rounded-xl glass hover:glass-gold transition-all duration-300 opacity-0",
                  achVisible && "animate-fade-up"
                )}
                style={{ animationDelay: `${0.1 * i}s` }}
              >
                <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0">
                  <span className="text-xs font-mono font-bold text-primary">{ach.year}</span>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-1">{ach.label}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{ach.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}