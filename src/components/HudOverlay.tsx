import React, { useState } from 'react';
import { useMotionValueEvent, useScroll } from 'framer-motion';
import { sections, sectionIds } from '../data/sections';
import { useActiveSection } from '../hooks/useActiveSection';

/** Small corner HUD: current stage (bottom-left) and scroll "XP" (bottom-right). */
const HudOverlay: React.FC = () => {
  const active = useActiveSection(sectionIds);
  const index = Math.max(0, sections.findIndex((s) => s.id === active));
  const { scrollYProgress } = useScroll();
  const [xp, setXp] = useState(0);
  useMotionValueEvent(scrollYProgress, 'change', (v) => setXp(Math.round(v * 100)));

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="hidden md:block pointer-events-none fixed inset-x-0 bottom-0 z-40 p-4 font-display text-[10px] tracking-[0.25em] text-primary-300/80">
      <div className="flex items-end justify-between">
        <div>
          <div className="text-secondary-300">
            STAGE {pad(index + 1)}/{pad(sections.length)}
          </div>
          <div className="uppercase">{sections[index].label}</div>
        </div>
        <div className="w-40 text-right">
          <div className="mb-1">XP {pad(xp)}%</div>
          <div className="h-1.5 w-full bg-dark-600/80 border border-primary-400/30">
            <div
              className="h-full bg-gradient-to-r from-primary-400 to-secondary-400"
              style={{ width: `${xp}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HudOverlay;
