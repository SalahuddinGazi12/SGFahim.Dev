import React from 'react';
import { Heart } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { socialLinks } from '../data/social';

type IconName = keyof typeof LucideIcons;

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 bg-dark-950/85 border-t border-primary-400/20 text-gray-400 py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <div className="flex items-center space-x-3">
              <div className="hex bg-gradient-to-br from-primary-400 to-secondary-400 p-[2px]">
                <div className="hex bg-dark-900 p-2">
                  <LucideIcons.Gamepad2 size={18} className="text-primary-300" />
                </div>
              </div>
              <span className="font-display text-lg font-bold tracking-widest text-white">
                SGF<span className="text-secondary-400">//</span>DEV
              </span>
            </div>
            <p className="mt-3 max-w-xs">
              Creating immersive game experiences with cutting-edge Unity development.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end">
            <div className="flex space-x-4 mb-4">
              {socialLinks.map(link => {
                const IconComponent = LucideIcons[link.icon as IconName];
                return (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-sm bg-dark-700 border border-primary-400/20 flex items-center justify-center text-gray-400 hover:bg-primary-400 hover:text-dark-900 hover:shadow-neon-cyan transition-all duration-300"
                  >
                    <IconComponent size={16} />
                  </a>
                );
              })}
            </div>
            <p className="text-sm">
              &copy; {currentYear} Unity Game Developer. All rights reserved.
            </p>
            <p className="text-sm flex items-center mt-1">
              Made with <Heart size={14} className="text-secondary-400 mx-1" /> React &amp; three.js
            </p>
          </div>
        </div>
        <p className="mt-10 text-center font-display text-[10px] tracking-[0.4em] text-primary-300/70">
          THANKS FOR PLAYING <span className="animate-blink text-secondary-400">&#9646;</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
