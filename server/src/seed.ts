import pool from "./db.js";

interface SeedPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  read_time: string;
  tags: string[];
  featured: boolean;
}

const seedPosts: SeedPost[] = [
  {
    id: "kubernetes-zero-downtime",
    title: "Zero-Downtime Deployments on Kubernetes: A Battle-Tested Guide",
    excerpt:
      "Learn how to achieve truly seamless deployments using rolling updates, readiness probes, PodDisruptionBudgets, and progressive delivery strategies.",
    content: `Achieving zero-downtime deployments isn't just about setting strategy: RollingUpdate in your deployment spec. It requires a holistic approach combining proper health checks, graceful shutdown handling, and connection draining.

**Key Strategies:**

1. **Readiness Probes**: Configure probes that actually verify your app can serve traffic, not just that the process is running. Check database connections, cache availability, and downstream service health.

2. **PodDisruptionBudgets**: Always define PDBs to prevent Kubernetes from evicting too many pods during node maintenance. A good rule: maxUnavailable: 1 for critical services.

3. **Graceful Shutdown**: Handle SIGTERM properly. Your app should stop accepting new requests, finish in-flight ones, close database connections, and then exit. Set terminationGracePeriodSeconds accordingly.

4. **Progressive Delivery**: Use tools like Flagger or Argo Rollouts for canary deployments. Start with 5% traffic, monitor error rates and latency, then gradually increase.

The difference between "mostly works" and "production-grade" lies in these details.`,
    date: "Mar 15, 2026",
    read_time: "8 min read",
    tags: ["Kubernetes", "DevOps", "Deployment"],
    featured: true,
  },
  {
    id: "terraform-at-scale",
    title: "Scaling Terraform: From Single Repo to Enterprise Platform",
    excerpt:
      "How we evolved our Terraform workflow from a single monolithic repository to a self-service platform serving 200+ engineers.",
    content: `When your Terraform codebase grows beyond a handful of engineers, the monolithic approach breaks down. State file conflicts, slow plan times, and lack of governance become major blockers.

**Our Evolution:**

- **Phase 1: Mono-repo with workspaces** - Works for small teams but state locking becomes a bottleneck
- **Phase 2: Module-based architecture** - Shared modules with versioning via git tags. Each team owns their state files
- **Phase 3: Platform approach** - Custom wrapper with Atlantis for PR-based workflows, OPA policies for guardrails, and cost estimation via Infracost

The key insight: treat your Terraform modules like internal products with proper versioning, documentation, and deprecation cycles.`,
    date: "Feb 28, 2026",
    read_time: "12 min read",
    tags: ["Terraform", "IaC", "Platform Engineering"],
    featured: true,
  },
  {
    id: "observability-slo",
    title: "SLO-Based Alerting: Stop Getting Paged for Nothing",
    excerpt:
      "Replace noisy threshold alerts with meaningful SLO-based alerting using burn rates and error budgets.",
    content: `Traditional alerting based on static thresholds generates noise. CPU at 80%? That might be perfectly fine for a batch processing workload. Error rate at 1%? Could be normal during a deploy.

**SLO-Based Approach:**

Define what "good" means for your users. A 99.9% availability SLO means you have a 43-minute error budget per month. Alert when you're burning through that budget too fast, not when an arbitrary number crosses a line.

Use multi-window burn rate alerts: a fast burn (14.4x in 1 hour) pages immediately, while a slow burn (1x over 3 days) creates a ticket for investigation.

Tools: Prometheus recording rules for SLI metrics, Grafana for SLO dashboards, and Alertmanager with proper routing.`,
    date: "Feb 10, 2026",
    read_time: "6 min read",
    tags: ["Monitoring", "SRE", "Observability"],
    featured: false,
  },
  {
    id: "docker-multi-stage",
    title: "The Art of Multi-Stage Docker Builds for Production",
    excerpt:
      "Craft minimal, secure container images using multi-stage builds, distroless base images, and build cache optimization.",
    content: `Your Docker images don't need to be 1.2GB. With multi-stage builds and distroless base images, you can often get production images under 50MB.

**Best Practices:**

1. Use specific base image tags (never :latest in production)
2. Leverage BuildKit cache mounts for package managers
3. Copy only what's needed in the final stage
4. Use distroless or Alpine for the runtime stage
5. Run as non-root user
6. Scan with Trivy in your CI pipeline`,
    date: "Jan 20, 2026",
    read_time: "5 min read",
    tags: ["Docker", "Containers", "Security"],
    featured: false,
  },
  {
    id: "gitops-argocd",
    title: "GitOps with ArgoCD: Real-World Patterns and Pitfalls",
    excerpt:
      "Practical patterns for implementing GitOps at scale, including multi-tenancy, secrets management, and sync strategies.",
    content: `GitOps promises declarative infrastructure managed through Git. ArgoCD delivers on that promise, but real-world implementations require careful architectural decisions.

**Patterns that work:**

- App-of-Apps pattern for managing multiple applications
- ApplicationSets for templating across environments
- Sealed Secrets or External Secrets Operator for sensitive data
- Wave-based sync for dependency ordering
- PreSync hooks for database migrations

**Common pitfalls:** Don't put Helm values and chart definitions in the same repo as your application code. Separate the deployment config to allow independent release cadences.`,
    date: "Jan 5, 2026",
    read_time: "10 min read",
    tags: ["GitOps", "ArgoCD", "Kubernetes"],
    featured: false,
  },
];

export async function seedDatabase(): Promise<void> {
  let inserted = 0;
  for (const post of seedPosts) {
    const result = await pool.query(
      `INSERT INTO blog_posts (id, title, excerpt, content, date, read_time, tags, featured)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       ON CONFLICT (id) DO NOTHING`,
      [
        post.id,
        post.title,
        post.excerpt,
        post.content,
        post.date,
        post.read_time,
        post.tags,
        post.featured,
      ]
    );
    if (result.rowCount && result.rowCount > 0) inserted++;
  }
  console.log(`Seeded ${inserted} new blog posts (${seedPosts.length} total seed entries)`);
}
