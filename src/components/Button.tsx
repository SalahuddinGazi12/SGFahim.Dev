import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  onClick?: () => void;
  className?: string;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  onClick,
  className = '',
  href,
  type = 'button',
  disabled = false,
}) => {
  // Chunky "arcade button" look: thick bottom edge that squashes when pressed
  const baseClasses =
    'inline-flex items-center justify-center rounded-sm font-display font-bold uppercase tracking-widest border-b-4 transition-all duration-200 focus:outline-none active:border-b-0 active:translate-y-1 disabled:opacity-60 disabled:pointer-events-none';

  const variantClasses = {
    primary:
      'bg-primary-400 border-primary-700 text-dark-900 hover:bg-primary-300 hover:shadow-neon-cyan',
    secondary:
      'bg-secondary-400 border-secondary-700 text-dark-900 hover:bg-secondary-300 hover:shadow-neon-pink',
    outline:
      'bg-dark-900/40 border-2 border-b-4 border-primary-400 text-primary-300 hover:bg-primary-400/10 hover:shadow-neon-cyan',
  };

  const sizeClasses = {
    sm: 'text-xs py-2 px-4',
    md: 'text-sm py-2.5 px-5',
    lg: 'text-sm md:text-base py-3 px-7',
  };

  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  const content = (
    <>
      {icon && <span className="mr-2">{icon}</span>}
      {children}
    </>
  );

  if (href) {
    const external = /^https?:\/\//.test(href);
    return (
      <motion.a
        href={href}
        className={classes}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
    >
      {content}
    </motion.button>
  );
};

export default Button;
