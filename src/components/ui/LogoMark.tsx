import React from 'react';

interface LogoMarkProps {
  className?: string;
  size?: number;
}

export const LogoMark: React.FC<LogoMarkProps> = ({
  className = '',
  size = 38,
}) => {
  return (
    <img
      src="/android-chrome-192x192.png"
      alt="Officien Hub Logo"
      width={size}
      height={size}
      className={`inline-block shrink-0 rounded-xl object-contain ${className}`}
      style={{ width: `${size}px`, height: `${size}px` }}
    />
  );
};
