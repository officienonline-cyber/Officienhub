import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'white';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  as?: 'button' | 'a';
  href?: string;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  as = 'button',
  href,
  ...props
}) => {
  const baseStyles =
    'relative inline-flex items-center justify-center font-medium rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1478D4] focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer select-none';

  const sizeStyles = {
    sm: 'px-5 py-2.5 text-xs',
    md: 'px-6 py-3 text-sm tracking-wide',
    lg: 'px-8 py-4 text-base font-semibold tracking-wide',
  };

  const variantStyles = {
    primary:
      'bg-gradient-to-r from-[#1478D4] via-[#0E6CC7] to-[#1478D4] text-white border border-[#38BDF8]/40 shadow-[0_6px_20px_rgba(20,120,212,0.3)] hover:shadow-[0_12px_32px_rgba(56,189,248,0.45)] hover:border-[#38BDF8]',
    secondary:
      'bg-white text-[#0B2545] border border-[#DCEAFB] hover:border-[#38BDF8] hover:bg-[#F4F9FF] shadow-[0_4px_14px_rgba(11,37,69,0.06)] hover:shadow-[0_10px_28px_rgba(56,189,248,0.22)]',
    white:
      'bg-white text-[#0B2545] hover:bg-[#F4F9FF] shadow-[0_6px_20px_rgba(0,0,0,0.1)] hover:shadow-[0_12px_28px_rgba(0,0,0,0.18)] border border-white/40',
  };

  const combinedClasses = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  if (as === 'a' && href) {
    return (
      <motion.a
        href={href}
        className={combinedClasses}
        whileHover={{ y: -3, scale: 1.02 }}
        whileTap={{ y: 1, scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 450, damping: 25 }}
      >
        {/* Top edge 3D light reflection highlight */}
        <span className="absolute inset-x-4 top-0 h-[1px] bg-white/30 rounded-full pointer-events-none" />
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      className={combinedClasses}
      whileHover={{ y: -3, scale: 1.02 }}
      whileTap={{ y: 1, scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 450, damping: 25 }}
      {...(props as any)}
    >
      {/* Top edge 3D light reflection highlight */}
      <span className="absolute inset-x-4 top-0 h-[1px] bg-white/30 rounded-full pointer-events-none" />
      {children}
    </motion.button>
  );
};
