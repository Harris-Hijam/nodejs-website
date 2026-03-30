import { useState } from "react"
import { useScrollAnimation } from "@/hooks/useScrollAnimation"
import { cn } from "@/lib/utils"
import SectionHeading from "@/components/SectionHeading"

interface Skill {
  name: string
  level: number
  category: string
}

const categories = ["All", "Cloud", "Containers", "CI/CD", "IaC", "Monitoring", "Languages"]

const skills: Skill[] = [
  { name: "AWS", level: 95, category: "Cloud" },
  { name: "Google Cloud", level: 85, category: "Cloud" },
  { name: "Azure", level: 75, category: "Cloud" },
  { name: "Docker", level: 95, category: "Containers" },
  { name: "Kubernetes", level: 92, category: "Containers" },
  { name: "Helm", level: 88, category: "Containers" },
  { name: "Jenkins", level: 90, category: "CI/CD" },
  { name: "GitHub Actions", level: 92, category: "CI/CD" },
  { name: "GitLab CI", level: 85, category: "CI/CD" },
  { name: "ArgoCD", level: 88, category: "CI/CD" },
  { name: "Terraform", level: 94, category: "IaC" },
  { name: "Ansible", level: 88, category: "IaC" },
  { name: "Pulumi", level: 78, category: "IaC" },
  { name: "CloudFormation", level: 82, category: "IaC" },
  { name: "Prometheus", level: 90, category: "Monitoring" },
  { name: "Grafana", level: 92, category: "Monitoring" },
  { name: "Datadog", level: 85, category: "Monitoring" },
  { name: "ELK Stack", level: 87, category: "Monitoring" },
  { name: "Python", level: 88, category: "Languages" },
  { name: "Go", level: 80, category: "Languages" },
  { name: "Bash", level: 95, category: "Languages" },
  { name: "TypeScript", level: 75, category: "Languages" },
]

const toolLogos: Record<string, string> = {
  AWS: "https://cdn.simpleicons.org/amazonaws/white",
  "Google Cloud": "https://cdn.simpleicons.org/googlecloud/white",
  Azure: "https://cdn.simpleicons.org/microsoftazure/white",
  Docker: "https://cdn.simpleicons.org/docker/white",
  Kubernetes: "https://cdn.simpleicons.org/kubernetes/white",
  Helm: "https://cdn.simpleicons.org/helm/white",
  Jenkins: "https://cdn.simpleicons.org/jenkins/white",
  "GitHub Actions": "https://cdn.simpleicons.org/githubactions/white",
  "GitLab CI": "https://cdn.simpleicons.org/gitlab/white",
  ArgoCD: "https://cdn.simpleicons.org/argo/white",
  Terraform: "https://cdn.simpleicons.org/terraform/white",
  Ansible: "https://cdn.simpleicons.org/ansible/white",
  Pulumi: "https://cdn.simpleicons.org/pulumi/white",
  CloudFormation: "https://cdn.simpleicons.org/amazonaws/white",
  Prometheus: "https://cdn.simpleicons.org/prometheus/white",
  Grafana: "https://cdn.simpleicons.org/grafana/white",
  Datadog: "https://cdn.simpleicons.org/datadog/white",
  "ELK Stack": "https://cdn.simpleicons.org/elasticstack/white",
  Python: "https://cdn.simpleicons.org/python/white",
  Go: "https://cdn.simpleicons.org/go/white",
  Bash: "https://cdn.simpleicons.org/gnubash/white",
  TypeScript: "https://cdn.simpleicons.org/typescript/white",
}

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState("All")
  const { ref, isVisible } = useScrollAnimation()

  const filtered = activeCategory === "All"
    ? skills
    : skills.filter((s) => s.category === activeCategory)

  return (
    <section id="skills" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Subtle bg glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gold/3 blur-[120px] pointer-events-none" aria-hidden="true" />

      <div className="container mx-auto px-6">
        <SectionHeading
          badge="Tech Stack"
          title="Skills & Tools"
          subtitle="Battle-tested tools and technologies I use daily to build and maintain infrastructure at scale"
        />

        {/* Category filter */}
        <div ref={ref} className={cn("flex flex-wrap justify-center gap-2 mb-12 opacity-0", isVisible && "animate-fade-up")}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
                activeCategory === cat
                  ? "bg-primary text-primary-foreground shadow-[var(--shadow-gold)]"
                  : "bg-surface-elevated text-muted-foreground hover:text-foreground hover:bg-gold/10"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((skill, i) => (
            <div
              key={skill.name}
              className={cn(
                "group relative p-5 rounded-xl glass hover:glass-gold hover:shadow-[var(--shadow-card-hover)] transition-all duration-300 cursor-default opacity-0",
                isVisible && "animate-fade-up"
              )}
              style={{ animationDelay: `${0.05 * i}s` }}
            >
              <div className="flex items-center gap-3 mb-3">
                <img
                  src={toolLogos[skill.name]}
                  alt={`${skill.name} logo`}
                  className="w-6 h-6 opacity-70 group-hover:opacity-100 transition-opacity"
                  loading="lazy"
                />
                <span className="font-medium text-sm text-foreground">{skill.name}</span>
              </div>

              {/* Progress bar */}
              <div className="w-full h-1.5 rounded-full bg-border overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-1000 ease-out"
                  style={{
                    width: isVisible ? `${skill.level}%` : "0%",
                    background: "var(--gradient-gold)",
                    transitionDelay: `${0.1 * i}s`,
                  }}
                />
              </div>
              <span className="text-xs text-muted-foreground mt-1.5 block text-right font-mono">
                {skill.level}%
              </span>

              {/* Category tag */}
              <span className="absolute top-3 right-3 text-[10px] font-mono text-muted-foreground/50 uppercase tracking-wider">
                {skill.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}