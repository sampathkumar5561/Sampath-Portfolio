'use client';

import React, { useState } from 'react';
import { useCMS } from '@/context/CMSContext';
import { Layers, Check, AlertTriangle, ShieldCheck, Flame, ChevronDown, ChevronUp, Leaf } from 'lucide-react';

export default function MaterialLibraryPage() {
  const { data } = useCMS();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [expandedMaterial, setExpandedMaterial] = useState<string | null>(null);

  const categories = ['All', 'Mineral Monolith', 'Earthen Composite', 'Bio-Based Structural', 'Ceramics & Vernacular', 'Metals & Hardware'];

  const filteredMaterials = data.materials.filter(
    (m) => selectedCategory === 'All' || m.category === selectedCategory
  );

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 space-y-12 font-sans">
      {/* Header Monograph Title */}
      <div className="space-y-4 border-b border-[#DDDDDD] dark:border-[#222222] pb-8">
        <span className="font-mono text-[10px] uppercase tracking-widest text-[#203A31] dark:text-[#709A8A]">
          03 • Tactile Exploration & Assemblies
        </span>
        <h1 className="text-4xl sm:text-6xl font-light tracking-tight">Architectural Material Library</h1>
        <p className="font-mono text-xs text-[#555555] dark:text-[#AAAAAA] max-w-2xl">
          An interactive monograph of tectonic materials, thermal performance specs, embodied carbon ratings, and regional construction notes.
        </p>
      </div>

      {/* Category Filter Bar */}
      <div className="flex flex-wrap gap-2 font-mono text-xs border-b border-[#DDDDDD] dark:border-[#222222] pb-4">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 transition-all text-[11px] uppercase ${
              selectedCategory === cat
                ? 'bg-[#203A31] text-white dark:bg-white dark:text-black font-bold'
                : 'border border-[#DDDDDD] dark:border-[#333333] text-[#555555] dark:text-[#AAAAAA] hover:border-[#111111]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Material Library Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredMaterials.map((mat) => {
          const isExpanded = expandedMaterial === mat.id;
          return (
            <div
              key={mat.id}
              id={mat.slug}
              className="bg-[#ECEBE8] dark:bg-[#181818] border border-[#DDDDDD] dark:border-[#2A2A2A] flex flex-col justify-between overflow-hidden group transition-all"
            >
              {/* Texture Header Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={mat.textureImage}
                  alt={mat.name}
                  className="w-full h-full object-cover img-reveal-hover"
                />
                <div className="absolute top-3 left-3 bg-[#111111]/80 text-white font-mono text-[9px] uppercase px-2.5 py-1 tracking-wider backdrop-blur-md">
                  {mat.category}
                </div>
                <div className="absolute top-3 right-3 bg-[#203A31] text-white font-mono text-[9px] uppercase px-2.5 py-1 tracking-wider">
                  Rating: {mat.sustainabilityRating}/5 ★
                </div>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-[#111111] dark:text-white">
                    {mat.name}
                  </h3>
                  <p className="text-xs text-[#555555] dark:text-[#AAAAAA] mt-2 leading-relaxed">
                    {mat.description}
                  </p>
                </div>

                {/* Rating Badges */}
                <div className="grid grid-cols-2 gap-2 font-mono text-[10px] pt-3 border-t border-[#DDDDDD] dark:border-[#2D2D2D]">
                  <div className="p-2 bg-[#F7F6F2] dark:bg-[#111111] border border-[#DDDDDD] dark:border-[#333333]">
                    <span className="block text-[#888888] uppercase">Thermal Mass</span>
                    <span className="font-bold text-[#203A31] dark:text-[#709A8A]">{mat.thermalMassRating} Rating</span>
                  </div>
                  <div className="p-2 bg-[#F7F6F2] dark:bg-[#111111] border border-[#DDDDDD] dark:border-[#333333]">
                    <span className="block text-[#888888] uppercase">Embodied Carbon</span>
                    <span className="font-bold text-[#203A31] dark:text-[#709A8A]">{mat.embodiesCarbonRating} Impact</span>
                  </div>
                </div>

                {/* Expand / Collapse Button */}
                <button
                  onClick={() => setExpandedMaterial(isExpanded ? null : mat.id)}
                  className="w-full py-2 bg-[#203A31] text-white dark:bg-white dark:text-black font-mono text-xs uppercase font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                >
                  <span>{isExpanded ? 'Hide Specs' : 'Inspect Full Specs & Notes'}</span>
                  {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>

              {/* Detailed Specs Drawer */}
              {isExpanded && (
                <div className="p-6 bg-[#F7F6F2] dark:bg-[#111111] border-t border-[#DDDDDD] dark:border-[#2A2A2A] space-y-4 font-sans text-xs">
                  <div>
                    <span className="font-mono text-[10px] uppercase font-bold text-[#203A31] dark:text-[#709A8A]">
                      Key Applications
                    </span>
                    <ul className="list-disc list-inside space-y-1 text-[#444444] dark:text-[#CCCCCC] mt-1">
                      {mat.applications.map((app, idx) => (
                        <li key={idx}>{app}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <span className="font-mono text-[10px] uppercase font-bold text-green-700 dark:text-green-400">
                      Advantages
                    </span>
                    <ul className="space-y-1 text-[#444444] dark:text-[#CCCCCC] mt-1 font-mono text-[11px]">
                      {mat.advantages.map((adv, idx) => (
                        <li key={idx} className="flex items-center gap-1.5">
                          <Check className="w-3.5 h-3.5 text-green-600 flex-shrink-0" />
                          <span>{adv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <span className="font-mono text-[10px] uppercase font-bold text-amber-700 dark:text-amber-400">
                      Disadvantages & Constraints
                    </span>
                    <ul className="space-y-1 text-[#444444] dark:text-[#CCCCCC] mt-1 font-mono text-[11px]">
                      {mat.disadvantages.map((dis, idx) => (
                        <li key={idx} className="flex items-center gap-1.5">
                          <AlertTriangle className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
                          <span>{dis}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 border-t border-[#DDDDDD] dark:border-[#333333]">
                    <span className="font-mono text-[10px] uppercase font-bold text-[#888888]">
                      On-Site Construction Detailing Notes
                    </span>
                    <p className="text-[#333333] dark:text-[#CCCCCC] font-mono text-[11px] leading-relaxed mt-1">
                      {mat.constructionNotes}
                    </p>
                  </div>

                  <div>
                    <span className="font-mono text-[10px] uppercase font-bold text-[#888888]">
                      Featured In Projects
                    </span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {mat.projectsUsed.map((proj, idx) => (
                        <span key={idx} className="px-2 py-0.5 bg-[#ECEBE8] dark:bg-[#222222] font-mono text-[9px]">
                          {proj}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
