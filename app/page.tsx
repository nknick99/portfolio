import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { TechStackSection } from "@/components/tech-stack-section"
import { ProjectsSection } from "@/components/projects-section"
import { ExperienceSection } from "@/components/experience-section"
import { EducationSection } from "@/components/education-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { MotionReveal } from "@/components/motion-reveal"

export default function Page() {
  return (
    <>
      <MotionReveal />
      <Navbar />
      <main>
        <HeroSection />
        <ProjectsSection />
        <ExperienceSection />
        <TechStackSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
