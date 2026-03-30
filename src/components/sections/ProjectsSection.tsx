import { useState } from "react"
import { useScrollAnimation } from "@/hooks/useScrollAnimation"
import { cn } from "@/lib/utils"
import SectionHeading from "@/components/SectionHeading"
import { ExternalLink, Github, Server, Container, GitBranch, Cloud } from "lucide-react"

interface Project {
  title: string
  description: string
  longDescription: string
  tags: string[]
  icon: typeof Server
  metrics: string[]
  links: { label: string; url: string }[]
}

const projects: Project[] = [
  {
    title: "Multi-Cloud Kubernetes Platform",
    description: "Enterprise-grade K8s platform spanning AWS EKS and GCP GKE with automated failover",
    longDescription: "Designed and implemented a multi-cloud Kubernetes platform that provides seamless workload portability across AWS EKS and GCP GKE. Leveraged Istio service mesh for cross-cluster communication, Crossplane for infrastructure composition, and custom operators for automated scaling policies. The platform serves 200+ microservices with automated canary deployments via Flagger.",
    tags: ["Kubernetes", "AWS", "GCP", "Terraform", "Istio"],
    icon: Container,
    metrics: ["200+ Microservices", "99.99% Uptime", "60% Cost Savings"],
    links: [
      { label: "Case Study", url: "#" },
      { label: "Architecture", url: "#" },
    ],
  },
  {
    title: "GitOps CI/CD Pipeline Engine",
    description: "Fully automated deployment pipeline with GitOps principles and progressive delivery",
    longDescription: "Built a comprehensive CI/CD platform using ArgoCD, GitHub Actions, and custom Tekton pipelines. The system supports progressive delivery strategies including canary, blue-green, and A/B testing deployments. Integrated policy-as-code with OPA Gatekeeper and automated security scanning with Trivy and Snyk. Reduced deployment time from 45 minutes to under 3 minutes.",
    tags: ["ArgoCD", "GitHub Actions", "Tekton", "Go", "OPA"],
    icon: GitBranch,
    metrics: ["3 min Deployments", "500+ Deploys/Week", "Zero Rollback Failures"],
    links: [
      { label: "Source Code", url: "#" },
      { label: "Documentation", url: "#" },
    ],
  },
  {
    title: "Infrastructure Observability Stack",
    description: "Unified monitoring, logging, and tracing platform for distributed systems",
    longDescription: "Architected a comprehensive observability platform combining Prometheus, Grafana, Loki, and Tempo for metrics, logs, and traces. Built custom Grafana dashboards and alerting rules that reduced MTTR by 75%. Implemented SLO-based alerting with burn rate windows and automated incident response workflows. The platform processes 10M+ metrics per minute across 500+ nodes.",
    tags: ["Prometheus", "Grafana", "Loki", "Tempo", "Python"],
    icon: Server,
    metrics: ["10M+ Metrics/min", "75% MTTR Reduction", "500+ Nodes"],
    links: [
      { label: "Dashboard Demo", url: "#" },
      { label: "Blog Post", url: "#" },
    ],
  },
  {
    title: "Cloud Migration Framework",
    description: "Automated lift-and-shift to cloud-native migration toolkit for enterprise workloads",
    longDescription: "Developed an internal framework that automates the migration of legacy applications to cloud-native architectures. The toolkit handles infrastructure provisioning with Terraform, containerization with custom Dockerfiles and Buildpacks, database migration with zero-downtime strategies, and DNS cutover automation. Successfully migrated 150+ applications from on-premises data centers to AWS.",
    tags: ["Terraform", "Docker", "AWS", "Python", "Ansible"],
    icon: Cloud,
    metrics: ["150+ Apps Migrated", "40% Cost Reduction", "Zero Data Loss"],
    links: [
      { label: "Case Study", url: "#" },
      { label: "Framework Docs", url: "#" },
    ],
  },
]

export default function ProjectsSection() {
  const [expandedProject, setExpandedProject] = useState<number | null>(null)
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="container mx-auto px-6">
        <SectionHeading
          badge="Portfolio"
          title="Featured Projects"
          subtitle="Production-grade infrastructure solutions that power businesses at scale"
        />

        <div ref={ref} className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => {
            const isExpanded = expandedProject === i
            const Icon = project.icon

            return (
              <div
                key={project.title}
                className={cn(
                  "group relative rounded-2xl overflow-hidden transition-all duration-500 cursor-pointer opacity-0",
                  "glass hover:shadow-[var(--shadow-card-hover)]",
                  isExpanded && "md:col-span-2",
                  isVisible && "animate-fade-up"
                )}
                style={{ animationDelay: `${0.1 * i}s` }}
                onClick={() => setExpandedProject(isExpanded ? null : i)}
              >
                {/* Gold top border */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

                <div className={cn("p-6 sm:p-8", isExpanded && "md:flex md:gap-8")}>
                  {/* Main content */}
                  <div className={cn(isExpanded && "md:flex-1")}>
                    <div className="flex items-start gap-4 mb-4">
                      <div className="p-3 rounded-xl bg-gold/10 text-primary shrink-0">
                        <Icon size={24} />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold text-foreground group-hover:text-gradient-gold transition-all">
                          {project.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          {project.description}
                        </p>
                      </div>
                    </div>

                    {/* Expanded description */}
                    <div
                      className={cn(
                        "overflow-hidden transition-all duration-500",
                        isExpanded ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0"
                      )}
                    >
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {project.longDescription}
                      </p>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mt-4">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md bg-surface-elevated text-xs font-mono text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right side - metrics & links */}
                  <div className={cn("mt-6", isExpanded && "md:mt-0 md:w-64 md:shrink-0")}>
                    {/* Metrics */}
                    <div className={cn("flex gap-4", isExpanded ? "md:flex-col md:gap-3" : "flex-wrap")}>
                      {project.metrics.map((metric) => (
                        <div
                          key={metric}
                          className={cn(
                            "px-3 py-2 rounded-lg bg-gold/5 border border-gold/10",
                            isExpanded && "md:text-center"
                          )}
                        >
                          <span className="text-xs font-mono font-semibold text-gold-light">
                            {metric}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Links */}
                    <div className={cn(
                      "flex gap-3 mt-4",
                      isExpanded ? "md:flex-col" : ""
                    )}>
                      {project.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.url}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-gold-light transition-colors"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {link.label === "Source Code" ? <Github size={12} /> : <ExternalLink size={12} />}
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}