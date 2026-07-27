'use client';

import React, { useState, useRef, MouseEvent, TouchEvent } from 'react';

interface ImageComparisonSliderProps {
  sketchUrl: string;
  renderUrl: string;
  sketchLabel?: string;
  renderLabel?: string;
  description?: string;
}

export const ImageComparisonSlider: React.FC<ImageComparisonSliderProps> = ({
  sketchUrl,
  renderUrl,
  sketchLabel = 'Initial Hand Sketch',
  renderLabel = 'Final Render / Built Structure',
  description,
}) => {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPos(percentage);
  };

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging) handleMove(e.clientX);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (isDragging) handleMove(e.touches[0].clientX);
  };

  return (
    <div className="w-full space-y-3 my-8 font-sans">
      <div
        ref={containerRef}
        className="relative w-full h-[380px] md:h-[500px] overflow-hidden select-none cursor-ew-resize border border-[#DDDDDD] dark:border-[#333333]"
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onMouseMove={handleMouseMove}
        onTouchStart={handleMouseDown}
        onTouchEnd={handleMouseUp}
        onTouchMove={handleTouchMove}
      >
        {/* Render Image (Base background) */}
        <img
          src={renderUrl}
          alt={renderLabel}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 font-mono text-[10px] uppercase tracking-wider backdrop-blur-md">
          {renderLabel}
        </div>

        {/* Sketch Image (Clipped Top Layer) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${sliderPos}%` }}
        >
          <img
            src={sketchUrl}
            alt={sketchLabel}
            className="absolute inset-0 w-full h-full object-cover max-w-none"
            style={{ width: containerRef.current ? `${containerRef.current.offsetWidth}px` : '100%' }}
          />
          <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1 font-mono text-[10px] uppercase tracking-wider backdrop-blur-md">
            {sketchLabel}
          </div>
        </div>

        {/* Vertical Divider Bar */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow-2xl z-10"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white text-[#111111] flex items-center justify-center shadow-lg font-mono text-xs font-bold border border-[#DDDDDD]">
            ↔
          </div>
        </div>
      </div>

      {description && (
        <p className="text-xs font-mono text-[#555555] dark:text-[#AAAAAA] italic text-center">
          {description}
        </p>
      )}
    </div>
  );
};
