import React from 'react';

interface PillarMotifProps {
  className?: string;
  size?: number;
  color?: string;
  topColor?: string;
  sideColor?: string;
}

export const PillarMotif: React.FC<PillarMotifProps> = ({
  className = '',
  size = 20,
  color = '#38BDF8',
  topColor = '#7DD3FC',
  sideColor = '#1478D4',
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block shrink-0 ${className}`}
      aria-hidden="true"
    >
      {/* Top Face (Isometric rhombus) */}
      <path
        d="M12 2L20 6.5L12 11L4 6.5L12 2Z"
        fill={topColor}
      />
      {/* Left Face */}
      <path
        d="M4 6.5L12 11V21.5L4 17V6.5Z"
        fill={color}
      />
      {/* Right Face */}
      <path
        d="M12 11L20 6.5V17L12 21.5V11Z"
        fill={sideColor}
      />
    </svg>
  );
};
