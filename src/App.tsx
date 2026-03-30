import Navbar from "@/components/Navbar"
import HeroSection from "@/components/sections/HeroSection"
import AboutSection from "@/components/sections/AboutSection"
import SkillsSection from "@/components/sections/SkillsSection"
import ProjectsSection from "@/components/sections/ProjectsSection"
import BlogSection from "@/components/sections/BlogSection"

import ContactSection, { Footer } from "@/components/sections/ContactSection"
import SectionDivider from "@/components/SectionDivider"

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <HeroSection />
        <SectionDivider />
        <AboutSection />
        <SectionDivider />
        <SkillsSection />
        <SectionDivider />
        <ProjectsSection />
        <SectionDivider />
        <BlogSection />
        <SectionDivider />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

export default App