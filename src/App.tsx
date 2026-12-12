import React, { useEffect } from 'react';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HudOverlay from './components/HudOverlay';
import Scene3D from './components/three/Scene3D';

// Sections
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import ExperienceSection from './sections/ExperienceSection';
import SkillsSection from './sections/SkillsSection';
import VideoSection from './sections/VideoSection';
import PublishedGamesSection from './sections/PublishedGamesSection';
import PlayableGamesSection from './sections/PlayableGamesSection';
import ContactSection from './sections/ContactSection';

function App() {
  useEffect(() => {
    // Update document title
    document.title = "S Gazi Fahim | Unity Game Developer";

    // Add meta description for SEO
    const metaDescription = document.createElement('meta');
    metaDescription.name = 'description';
    metaDescription.content = 'Unity Game Developer portfolio showcasing game development projects, skills, and experience';
    document.head.appendChild(metaDescription);

    return () => {
      // Clean up meta tag when component unmounts
      document.head.removeChild(metaDescription);
    };
  }, []);

  return (
    <div className="relative text-gray-200 min-h-screen">
      {/* Fixed 3D game world behind everything */}
      <Scene3D />
      <div className="crt-overlay" aria-hidden="true" />

      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <VideoSection />
        <PublishedGamesSection />
        <PlayableGamesSection />
        <ExperienceSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
      <HudOverlay />
    </div>
  );
}

export default App;
