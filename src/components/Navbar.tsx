import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import { Menu, X } from "lucide-react"

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const handleClick = (href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    el?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled ? "glass py-3" : "py-5 bg-transparent"
      )}
    >
      <nav className="container mx-auto flex items-center justify-between px-6">
        <a
          href="#"
          className="font-display text-xl font-bold text-gradient-gold tracking-tight"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
        >
          {"<DevOps/>"}
        </a>

        {/* Desktop */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleClick(link.href)}
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-300 rounded-md hover:bg-gold/5"
              >
                {link.label}
              </button>
            </li>
          ))}
          <li className="ml-3">
            <button
              onClick={() => handleClick("#contact")}
              className="px-5 py-2.5 text-sm font-semibold rounded-md bg-primary text-primary-foreground hover:shadow-[var(--shadow-gold)] transition-all duration-300 hover:scale-[1.03] active:scale-[0.97]"
            >
              Hire Me
            </button>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={cn(
          "md:hidden overflow-hidden transition-all duration-400",
          mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <ul className="glass mx-4 mt-2 rounded-lg p-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleClick(link.href)}
                className="w-full text-left px-4 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-gold/5 rounded-md transition-colors"
              >
                {link.label}
              </button>
            </li>
          ))}
          <li className="mt-2">
            <button
              onClick={() => handleClick("#contact")}
              className="w-full px-4 py-3 text-sm font-semibold rounded-md bg-primary text-primary-foreground text-center"
            >
              Hire Me
            </button>
          </li>
        </ul>
      </div>
    </header>
  )
}