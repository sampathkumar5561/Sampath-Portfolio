'use client';

import React from 'react';
import { useCMS } from '@/context/CMSContext';

export const BlueprintOverlay: React.FC = () => {
  const { draftMode } = useCMS();

  if (!draftMode) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden opacity-30 select-none">
      {/* Blueprint Grid Lines */}
      <div 
        className="absolute inset-0" 
        style={{
          backgroundImage: `
            linear-gradient(to right, #203A31 1px, transparent 1px),
            linear-gradient(to bottom, #203A31 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />
      {/* Secondary Fine Sub-Grid */}
      <div 
        className="absolute inset-0" 
        style={{
          backgroundImage: `
            linear-gradient(to right, #203A31 0.5px, transparent 0.5px),
            linear-gradient(to bottom, #203A31 0.5px, transparent 0.5px)
          `,
          backgroundSize: '10px 10px',
          opacity: 0.4,
        }}
      />
      {/* Corner Scale Rulers & Coordinate Markers */}
      <div className="absolute top-2 left-4 font-mono text-[10px] tracking-widest text-[#203A31] dark:text-[#709A8A]">
        [SCALE 1:100 @ A1] • GRID REF: 77.2°E / 12.9°N • DRAFTING MODE ACTIVE
      </div>
      <div className="absolute top-2 right-4 font-mono text-[10px] tracking-widest text-[#203A31] dark:text-[#709A8A]">
        SAMPATH KUMAR • ARCHITECTURAL MONOGRAPH
      </div>
      <div className="absolute bottom-2 left-4 font-mono text-[10px] tracking-widest text-[#203A31] dark:text-[#709A8A]">
        +0.000 FINISHED FLOOR LEVEL (FFL)
      </div>
      <div className="absolute bottom-2 right-4 font-mono text-[10px] tracking-widest text-[#203A31] dark:text-[#709A8A]">
        AUTODESK CAD / RHINO MATRIX SYNC
      </div>
    </div>
  );
};
