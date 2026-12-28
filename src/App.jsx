import { useState } from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import SkillsSection from './components/SkillsSection'
import ProjectsSection from './components/ProjectsSection'
import EducationExperienceSection from './components/EducationExperienceSection'
import ContactSection from './components/ContactSection'
import ContactModal from './components/ContactModal'

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false)

  return (
    <div className="flex min-h-screen flex-col bg-surface text-on-surface">
      <Navbar onOpenContact={() => setIsContactOpen(true)} />
      <main className="flex-1">
        <HeroSection onOpenContact={() => setIsContactOpen(true)} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationExperienceSection />
        <ContactSection onOpenContact={() => setIsContactOpen(true)} />
      </main>
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  )
}
