import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hoverEffect = true,
  onClick,
}) => {
  return (
    <motion.div
      onClick={onClick}
      whileHover={hoverEffect ? { y: -4 } : undefined}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className={`bg-white rounded-2xl border border-[#DCEAFB] transition-all duration-300 ${
        hoverEffect
          ? 'hover:border-[#38BDF8] hover:shadow-[0_12px_32px_rgba(56,189,248,0.12)]'
          : ''
      } ${className}`}
    >
      {children}
    </motion.div>
  );
};
