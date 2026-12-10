import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ImpactMarqueeAndStats from './components/ImpactMarqueeAndStats';
import SkillSandbox from './components/SkillSandbox';
import CaseStudiesSection from './components/CaseStudiesSection';
import ExperienceAndServices from './components/ExperienceAndServices';
import ContactSection from './components/ContactSection';
import CvModal from './components/CvModal';

export default function App() {
  const [cvOpen, setCvOpen] = useState(false);
  const [contactPreset, setContactPreset] = useState({ mode: 'fulltime', topic: '' });

  const handleQuickHire = (mode, topic) => {
    setContactPreset({ mode, topic: topic || '' });
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#111113]">
      <Navbar onOpenCv={() => setCvOpen(true)} onQuickHire={handleQuickHire} />

      <main className="flex-1">
        <HeroSection
          onQuickHire={handleQuickHire}
          onOpenCv={() => setCvOpen(true)}
        />
        <ImpactMarqueeAndStats />
        <SkillSandbox />
        <CaseStudiesSection onSelectEngagement={handleQuickHire} />
        <ExperienceAndServices onSelectEngagement={handleQuickHire} />
      </main>

      <ContactSection
        presetMode={contactPreset.mode}
        presetTopic={contactPreset.topic}
        onOpenCv={() => setCvOpen(true)}
      />

      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}
