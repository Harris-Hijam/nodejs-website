import { useState } from "react"
import { useScrollAnimation } from "@/hooks/useScrollAnimation"
import { cn } from "@/lib/utils"
import SectionHeading from "@/components/SectionHeading"
import { Send, MapPin, Mail, Github, Linkedin, CheckCircle } from "lucide-react"

export default function ContactSection() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" })
  const [submitted, setSubmitted] = useState(false)
  const { ref, isVisible } = useScrollAnimation()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormState({ name: "", email: "", message: "" })
    }, 3000)
  }

  const socials = [
    { icon: Github, label: "GitHub", href: "#", handle: "@devops-engineer" },
    { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/harris-hijam-39062822b/", handle: "in/harris-hijam" },
  ]

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      {/* Subtle top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gold/3 blur-[120px] pointer-events-none" aria-hidden="true" />

      <div className="container mx-auto px-6">
        <SectionHeading
          badge="Get in Touch"
          title="Let's Build Together"
          subtitle="Have a project in mind or want to discuss infrastructure challenges? I'd love to hear from you."
        />

        <div ref={ref} className="grid lg:grid-cols-5 gap-12 max-w-5xl mx-auto">
          {/* Contact info */}
          <div className={cn("lg:col-span-2 opacity-0", isVisible && "animate-slide-right")}>
            <div className="space-y-6 mb-8">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-gold/10 text-primary">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Location</p>
                  <p className="text-xs text-muted-foreground">San Francisco, CA (Remote OK)</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-gold/10 text-primary">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Email</p>
                  <p className="text-xs text-muted-foreground">harrishijam@gmail.com</p>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div className="space-y-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="flex items-center gap-3 p-3 rounded-xl glass hover:glass-gold transition-all duration-300 group"
                >
                  <social.icon size={18} className="text-muted-foreground group-hover:text-primary transition-colors" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{social.label}</p>
                    <p className="text-xs text-muted-foreground">{social.handle}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Contact form */}
          <div className={cn("lg:col-span-3 opacity-0", isVisible && "animate-slide-left")}>
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 sm:p-8 border-gradient-gold">
              <div className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-surface-elevated border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-surface-elevated border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-surface-elevated border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all resize-none"
                    placeholder="Tell me about your project or infrastructure challenge..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitted}
                  className={cn(
                    "w-full py-3.5 rounded-lg font-semibold text-sm transition-all duration-300",
                    submitted
                      ? "bg-emerald-600 text-foreground"
                      : "bg-primary text-primary-foreground hover:shadow-[var(--shadow-gold)] hover:scale-[1.01] active:scale-[0.99]"
                  )}
                >
                  {submitted ? (
                    <span className="inline-flex items-center gap-2">
                      <CheckCircle size={16} />
                      Message Sent!
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-2">
                      <Send size={16} />
                      Send Message
                    </span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-border/50 py-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-sm text-gradient-gold">{"<DevOps/>"}</span>
            <span className="text-xs text-muted-foreground">
              Built with React, Tailwind CSS & deployed on Kubernetes
            </span>
          </div>
          <div className="flex items-center gap-6 text-xs text-muted-foreground">
            <span>&copy; {new Date().getFullYear()} All rights reserved</span>
            <div className="flex items-center gap-1">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>All systems operational</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}