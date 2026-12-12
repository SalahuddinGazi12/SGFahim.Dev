import React, { useState, useEffect } from 'react';
import { Menu, X, Gamepad2 } from 'lucide-react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { sections, sectionIds } from '../data/sections';
import { useActiveSection } from '../hooks/useActiveSection';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(sectionIds);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-dark-900/80 backdrop-blur-md py-3 border-b border-primary-400/20'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            onClick={() => scrollToSection('hero')}
            className="flex items-center space-x-3"
            aria-label="Back to top"
          >
            <div className="hex bg-gradient-to-br from-primary-400 to-secondary-400 p-[2px]">
              <div className="hex bg-dark-900 p-2.5">
                <Gamepad2 size={20} className="text-primary-300" />
              </div>
            </div>
            <span className="font-display text-lg font-bold tracking-widest text-white">
              SGF<span className="text-secondary-400">//</span>DEV
            </span>
          </motion.button>

          {/* Desktop Navigation */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="hidden md:flex space-x-4 lg:space-x-7"
          >
            {sections.map((link) => {
              const isActive = link.id === active;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`relative font-display text-xs uppercase tracking-[0.18em] py-1 transition-colors duration-300 ${
                    isActive ? 'text-primary-300 neon-text' : 'text-gray-400 hover:text-primary-300'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-px bg-secondary-400 transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0'
                    }`}
                  />
                </button>
              );
            })}
          </motion.div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-primary-300 focus:outline-none"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            transition={{ duration: 0.3 }}
            className="md:hidden mt-4 hud-panel p-4"
          >
            <div className="flex flex-col space-y-2">
              {sections.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`text-left font-display text-sm uppercase tracking-[0.18em] py-2 px-4 transition-colors ${
                    link.id === active
                      ? 'text-primary-300 bg-primary-400/10'
                      : 'text-gray-300 hover:text-primary-300 hover:bg-dark-600/60'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Scroll progress bar */}
      <motion.div
        style={{ scaleX: progress }}
        className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-primary-400 via-secondary-400 to-yellow-400"
      />
    </nav>
  );
};

export default Navbar;
