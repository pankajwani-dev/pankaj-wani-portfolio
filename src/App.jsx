import React, { useState, useEffect } from 'react';
import {
  initialProfile,
  aboutData,
  projectsData,
  experienceData,
  skillsData,
} from './data/portfolioData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WorkSection from './components/WorkSection';
import ExperienceSection from './components/ExperienceSection';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';
import CustomizerDrawer from './components/CustomizerDrawer';
import AboutSection from './components/AboutSection';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [profile, setProfile] = useState(initialProfile);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        profile={profile}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenHire={scrollToContact}
      />

      <main className="flex-1">
        <Hero
          profile={profile}
          onUpdateAvatar={(avatarUrl) => setProfile({ ...profile, avatarUrl })}
          onOpenHire={scrollToContact}
        />
        <AboutSection about={aboutData} onOpenHire={scrollToContact} />
        <WorkSection projects={projectsData} />
        <ExperienceSection experience={experienceData} />
        <SkillsSection skills={skillsData} />
        <ContactSection profile={profile} />
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 py-8 text-center text-xs text-slate-500 dark:text-slate-400">
        © {new Date().getFullYear()} {profile.name} · Senior App Developer | Freelance · Full-time opportunities
      </footer>

      {/* <CustomizerDrawer profile={profile} setProfile={setProfile} /> */}
    </div>
  );
}
