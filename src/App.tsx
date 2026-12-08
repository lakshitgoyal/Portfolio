/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { EducationAndLeadership } from './components/EducationAndLeadership';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { FreelanceSection } from './components/FreelanceSection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080C14] text-[#F1F5F9]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[#3B82F6] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <Hero />
          <AboutSection />
          <ExperienceSection />
          <FreelanceSection />
          <ProjectsSection />
          <SkillsSection />
          <EducationAndLeadership />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
