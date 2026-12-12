import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Play } from 'lucide-react';
import Button from '../components/Button';

const stats = ['6+ YRS EXP', 'UNITY · C#', 'PC · MOBILE · VR/AR'];

const HeroSection: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-16"
    >
      {/* Keeps the left column readable over the 3D scene */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-dark-950/60 to-dark-950/40 lg:bg-gradient-to-r lg:from-dark-950/80 lg:via-dark-950/30 lg:to-transparent" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-2xl">
          {/* Player tag */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-5 mb-8"
          >
            <div className="hex shrink-0 bg-gradient-to-br from-primary-400 to-secondary-400 p-[3px] w-24 h-24 md:w-28 md:h-28">
              <img
                src="/images/profile.jpg"
                alt="Salahuddin Gazi Fahim"
                className="hex w-full h-full object-cover"
              />
            </div>
            <div className="font-display text-xs tracking-[0.3em]">
              <div className="flex items-center gap-2 text-secondary-300">
                <span className="inline-block h-2 w-2 rounded-full bg-success-500 shadow-[0_0_8px_#10b981]" />
                PLAYER 1
              </div>
              <div className="mt-2 text-primary-300">READY TO PLAY</div>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase leading-tight text-white mb-3"
          >
            <span className="glitch block" data-text="Salahuddin">Salahuddin</span>
            <span className="glitch block" data-text="Gazi Fahim">Gazi Fahim</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="font-display text-xl md:text-2xl font-bold gradient-text mb-6"
          >
            Unity Game Developer
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-lg text-gray-300 mb-6 max-w-xl"
          >
            Creating immersive game experiences with cutting-edge Unity development,
            bringing virtual worlds to life with passion and technical expertise.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap gap-2 mb-8"
          >
            {stats.map((s) => (
              <span
                key={s}
                className="font-display text-[11px] tracking-[0.2em] px-3 py-1.5 border border-primary-400/40 bg-primary-400/10 text-primary-200"
              >
                {s}
              </span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button
              variant="primary"
              size="lg"
              icon={<Play size={16} fill="currentColor" />}
              onClick={() => scrollTo('videos')}
            >
              Start
            </Button>
            <Button variant="outline" size="lg" onClick={() => scrollTo('contact')}>
              Contact Me
            </Button>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 font-display text-[10px] tracking-[0.35em] text-primary-300/80"
      >
        SCROLL TO PLAY
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
          <ArrowDown size={18} className="cursor-pointer" onClick={() => scrollTo('about')} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
