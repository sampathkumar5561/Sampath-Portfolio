'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const BlueprintLoader: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Extended 2.5 second intro animation
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsLoading(false), 500);
          return 100;
        }
        return prev + 2;
      });
    }, 40);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.98, y: -20 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 bg-concrete-900 text-concrete-100 flex flex-col justify-between p-8 font-mono select-none overflow-hidden"
        >
          {/* Top Architectural Drafting Scale Bar */}
          <div className="flex justify-between items-center text-[10px] uppercase tracking-widest text-terracotta-400 font-bold border-b border-concrete-800 pb-4">
            <div>[SCALE 1:100 @ A1] • BLUEPRINT MONOGRAPH MATRIX</div>
            <div>SAMPATH KUMAR • ARCHITECTURAL MONOGRAPH</div>
          </div>

          {/* Central Monumental SK Monogram Logo */}
          <div className="flex flex-col items-center justify-center space-y-6 my-auto text-center">
            {/* Monumental SK Monogram Badge */}
            <motion.div
              initial={{ scale: 0.7, rotate: -12, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-36 h-36 md:w-48 md:h-48 bg-terracotta-500 text-white flex items-center justify-center font-display font-black text-7xl md:text-9xl tracking-tighter shadow-2xl border-4 border-concrete-100/20"
            >
              SK
              {/* Corner Architectural Crosshair Marks */}
              <div className="absolute -top-3 -left-3 w-5 h-5 border-t-2 border-l-2 border-white" />
              <div className="absolute -top-3 -right-3 w-5 h-5 border-t-2 border-r-2 border-white" />
              <div className="absolute -bottom-3 -left-3 w-5 h-5 border-b-2 border-l-2 border-white" />
              <div className="absolute -bottom-3 -right-3 w-5 h-5 border-b-2 border-r-2 border-white" />
            </motion.div>

            {/* Monograph Title */}
            <div className="space-y-1">
              <h1 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight text-white uppercase">
                SAMPATH KUMAR
              </h1>
              <p className="text-xs uppercase tracking-widest text-terracotta-400 font-bold">
                Architectural Designer • Sustainable & Brutalist Monograph
              </p>
            </div>

            {/* Architectural Drafting Progress Bar */}
            <div className="w-64 md:w-80 space-y-2 pt-4">
              <div className="flex justify-between text-[10px] uppercase text-concrete-300">
                <span>Rendering Tectonic Grid...</span>
                <span>{progress}%</span>
              </div>
              <div className="w-full h-1.5 bg-concrete-800 border border-concrete-700 overflow-hidden">
                <div
                  className="h-full bg-terracotta-500 transition-all duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          {/* Bottom Coordinates */}
          <div className="flex justify-between items-center text-[10px] uppercase text-concrete-400 border-t border-concrete-800 pt-4">
            <div>+0.000 FINISHED FLOOR LEVEL (FFL)</div>
            <div>BANGALORE / CHENNAI • INDIA</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
