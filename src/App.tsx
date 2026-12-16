import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SomeBitsAboutMeSection } from './components/SomeBitsAboutMeSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AcademicProjectsSection } from './components/AcademicProjectsSection';
import { SkillsEducationSection } from './components/SkillsEducationSection';
import { ObsessionsSection } from './components/ObsessionsSection';
import { LittleThingsSection } from './components/LittleThingsSection';
import { ContactSection } from './components/ContactSection';
import { ResumeModal } from './components/ResumeModal';
import { EditorialDivider } from './components/EditorialOrnaments';
import { PROFILE } from './data/portfolioData';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FBF8F6] text-[#2B2121]">
      <Navbar />

      <main className="no-print">
        <HeroSection />
        <EditorialDivider />
        <AboutSection />
        <SomeBitsAboutMeSection />
        <ExperienceSection />
        <ProjectsSection />
        <AcademicProjectsSection />
        <SkillsEducationSection />
        <LittleThingsSection />
        <ObsessionsSection />
        <ContactSection onOpenResume={() => setResumeOpen(true)} />
      </main>

      <footer className="no-print border-t border-[#E6D5D5] bg-[#FBF8F6] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs text-[#6B5757] sm:flex-row lg:px-10">
          <p className="font-serif italic text-sm text-[#2B2121]">
            {PROFILE.name} · {PROFILE.tagline}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#about" className="hover:text-[#6E1D32] transition-colors">
              About
            </a>
            <a href="#experience" className="hover:text-[#6E1D32] transition-colors">
              Experience
            </a>
            <a href="#projects" className="hover:text-[#6E1D32] transition-colors">
              Projects
            </a>
            <a href="#academic" className="hover:text-[#6E1D32] transition-colors">
              Academic
            </a>
            <a href="#little-things" className="hover:text-[#6E1D32] transition-colors">
              Little Things
            </a>
            <a href="#contact" className="hover:text-[#6E1D32] transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>

      {resumeOpen && <ResumeModal onClose={() => setResumeOpen(false)} />}
    </div>
  );
}
