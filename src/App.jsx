import { useState } from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import SkillsSection from './components/SkillsSection'
import ProjectsSection from './components/ProjectsSection'
import ExperienceSection from './components/ExperienceSection'
import EducationSection from './components/EducationSection'
import ContactSection from './components/ContactSection'
import ContactModal from './components/ContactModal'

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white text-neutral-950">
      <Navbar onOpenContact={() => setIsContactOpen(true)} />
      <main>
        {/* 01. Home */}
        <HeroSection />
        {/* 02. About */}
        <AboutSection />
        {/* 03. Technical Skills */}
        <SkillsSection />
        {/* 04. Projects */}
        <ProjectsSection />
        {/* 05. Experience */}
        <ExperienceSection />
        {/* 06. Education */}
        <EducationSection />
        {/* 07. Contact */}
        <ContactSection onOpenContact={() => setIsContactOpen(true)} />
      </main>
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  )
}
