import React from 'react';
import { useBackground } from '../../context/BackgroundContext';

export const ScientificBackdrop: React.FC = () => {
  const { currentPreset } = useBackground();

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Crystal-Clear Sharp Photographic Research Wallpaper */}
      <img
        key={currentPreset.id}
        src={currentPreset.url}
        alt={currentPreset.name}
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
      />

      {/* Unified Dark Obsidian Tint for Contrast (NO BLUR, crisp image visibility) */}
      <div className="absolute inset-0 bg-[#050914]/65 transition-colors duration-500" />

      {/* Subtle Depth Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050914]/90 via-transparent to-[#050914]/70" />

      {/* Subtle Coordinate Grid Accent */}
      <svg
        className="absolute inset-0 w-full h-full opacity-15 pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="100%"
      >
        <defs>
          <pattern id="scientific-grid-dots" width="48" height="48" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.2" className="fill-blue-400" />
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="rgba(59, 130, 246, 0.12)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#scientific-grid-dots)" />
      </svg>
    </div>
  );
};
