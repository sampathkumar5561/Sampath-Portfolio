'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const BlueprintLoader: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Progress counter animation
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsLoading(false), 400);
          return 100;
        }
        return prev + 4;
      });
    }, 40);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 bg-concrete-900 text-concrete-100 flex flex-col justify-between p-8 font-mono select-none overflow-hidden"
        >
          {/* Top Architectural Drafting Scale Bar */}
          <div className="flex justify-between items-center text-[10px] uppercase tracking-widest text-terracotta-400 font-bold border-b border-concrete-700 pb-4">
            <div>[SCALE 1:100 @ A1] • BLUEPRINT INITIALIZATION</div>
            <div>SAMPATH KUMAR • ARCHITECTURAL MONOGRAPH</div>
          </div>

          {/* Central Monumental SK Monogram Logo */}
          <div className="flex flex-col items-center justify-center space-y-6 my-auto text-center">
            {/* Monumental SK Monogram Badge */}
            <motion.div
              initial={{ scale: 0.8, rotate: -10, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-32 h-32 md:w-40 md:h-40 bg-terracotta-500 text-white flex items-center justify-center font-display font-black text-6xl md:text-8xl tracking-tighter shadow-2xl border-4 border-concrete-100/20"
            >
              SK
              {/* Corner Architectural Crosshair Marks */}
              <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-white" />
              <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-white" />
              <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-white" />
              <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-white" />
            </motion.div>

            {/* Monograph Title */}
            <div className="space-y-1">
              <h1 className="font-display text-2xl md:text-4xl font-extrabold tracking-tight text-white">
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
                <motion.div
                  className="h-full bg-terracotta-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          {/* Bottom Coordinates */}
          <div className="flex justify-between items-center text-[10px] uppercase text-concrete-400 border-t border-concrete-700 pt-4">
            <div>+0.000 FINISHED FLOOR LEVEL (FFL)</div>
            <div>BANGALORE / CHENNAI • INDIA</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
