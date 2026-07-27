'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useCMS } from '@/context/CMSContext';
import { ImageComparisonSlider } from '@/components/ImageComparisonSlider';
import { BookOpen, Download, CheckCircle2, ArrowRight, Sun, Wind, ShieldAlert, Cpu, Sparkles, Layers } from 'lucide-react';

export default function ThesisPage() {
  const { data } = useCMS();
  const thesis = data.thesis;

  const handleDownloadPDF = () => {
    alert('Initiating download for "Sampath_Kumar_Architectural_Thesis_Monograph_2026.pdf"');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 space-y-16 font-sans">
      {/* Thesis Header Monograph */}
      <div className="space-y-6 border-b border-[#DDDDDD] dark:border-[#222222] pb-10">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
          <span className="px-3 py-1 bg-[#203A31] text-white font-bold uppercase tracking-widest">
            Academic Thesis Highlight
          </span>
          <span className="px-3 py-1 border border-[#DDDDDD] dark:border-[#333333] text-[#555555] dark:text-[#AAAAAA]">
            {thesis.year}
          </span>
          <span className="px-3 py-1 border border-[#203A31] dark:border-[#709A8A] text-[#203A31] dark:text-[#709A8A] font-bold">
            {thesis.status}
          </span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-light tracking-tight text-[#111111] dark:text-white">
          {thesis.title}
        </h1>
        <p className="text-xl font-light text-[#444444] dark:text-[#CCCCCC] max-w-3xl leading-relaxed">
          {thesis.subtitle}
        </p>

        {/* Download PDF Trigger & Actions */}
        <div className="flex flex-wrap gap-4 pt-4 font-mono text-xs">
          <button
            onClick={handleDownloadPDF}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#203A31] text-white dark:bg-white dark:text-black font-bold uppercase hover:opacity-90 transition-opacity shadow-md"
          >
            <Download className="w-4 h-4" />
            <span>Download Full Thesis PDF (18.4 MB)</span>
          </button>
          <Link
            href={`/projects/${thesis.slug}`}
            className="inline-flex items-center gap-2 px-6 py-3 border border-[#203A31] text-[#203A31] dark:border-[#709A8A] dark:text-[#709A8A] font-bold uppercase hover:bg-[#203A31] hover:text-white transition-all"
          >
            <span>View Case Study Matrix</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Thermodynamic Metrics Showcase */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-[#ECEBE8] dark:bg-[#181818] p-8 border border-[#DDDDDD] dark:border-[#2D2D2D] font-mono">
        <div className="space-y-2 border-b md:border-b-0 md:border-r border-[#DDDDDD] dark:border-[#333333] pb-4 md:pb-0 md:pr-4">
          <div className="flex items-center gap-2 text-[#203A31] dark:text-[#709A8A]">
            <Sun className="w-5 h-5" />
            <span className="text-[10px] uppercase font-bold tracking-widest">Solar Gain Reduction</span>
          </div>
          <div className="text-3xl font-light text-[#111111] dark:text-white">{thesis.solarRadiationScore}</div>
          <p className="text-[11px] text-[#666666] font-sans">Ladybug simulation verified shading performance.</p>
        </div>

        <div className="space-y-2 border-b md:border-b-0 md:border-r border-[#DDDDDD] dark:border-[#333333] pb-4 md:pb-0 md:pr-4">
          <div className="flex items-center gap-2 text-[#203A31] dark:text-[#709A8A]">
            <Wind className="w-5 h-5" />
            <span className="text-[10px] uppercase font-bold tracking-widest">Carbon Sequestration</span>
          </div>
          <div className="text-3xl font-light text-[#111111] dark:text-white">{thesis.carbonOffsetEstimate}</div>
          <p className="text-[11px] text-[#666666] font-sans">Sequesters atmospheric carbon in structural CLT timber.</p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[#203A31] dark:text-[#709A8A]">
            <Layers className="w-5 h-5" />
            <span className="text-[10px] uppercase font-bold tracking-widest">HVAC Energy Reduction</span>
          </div>
          <div className="text-3xl font-light text-[#111111] dark:text-white">64.2% Lower Energy</div>
          <p className="text-[11px] text-[#666666] font-sans">Achieved via stack ventilation chasms & sky courtyards.</p>
        </div>
      </div>

      {/* Main Thesis Body Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Thesis Core Text */}
        <div className="lg:col-span-8 space-y-10">
          {/* Research Question */}
          <div className="space-y-3 bg-[#ECEBE8] dark:bg-[#181818] p-6 border-l-4 border-[#203A31] dark:border-[#709A8A]">
            <span className="font-mono text-xs uppercase font-bold tracking-widest text-[#203A31] dark:text-[#709A8A]">
              Central Research Question
            </span>
            <p className="text-xl font-light text-[#111111] dark:text-white leading-relaxed italic">
              "{thesis.researchQuestion}"
            </p>
          </div>

          {/* Project Background */}
          <div className="space-y-4">
            <h2 className="text-2xl font-light tracking-tight text-[#111111] dark:text-white border-b border-[#DDDDDD] dark:border-[#222222] pb-2">
              01 • Project Background & Context
            </h2>
            <p className="text-base text-[#333333] dark:text-[#DDDDDD] leading-relaxed font-light">
              {thesis.background}
            </p>
          </div>

          {/* Site Selection & Historical Precedents */}
          <div className="space-y-4">
            <h2 className="text-2xl font-light tracking-tight text-[#111111] dark:text-white border-b border-[#DDDDDD] dark:border-[#222222] pb-2">
              02 • Site Selection & Architectural Precedents
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 font-sans text-xs">
              <div className="bg-[#ECEBE8] dark:bg-[#181818] p-5 border border-[#DDDDDD] dark:border-[#2D2D2D] space-y-2">
                <span className="font-mono text-[10px] uppercase font-bold text-[#203A31] dark:text-[#709A8A]">
                  Site Selection Rationale
                </span>
                <p className="text-[#444444] dark:text-[#CCCCCC] leading-relaxed">
                  {thesis.siteSelectionReason}
                </p>
              </div>
              <div className="bg-[#ECEBE8] dark:bg-[#181818] p-5 border border-[#DDDDDD] dark:border-[#2D2D2D] space-y-2">
                <span className="font-mono text-[10px] uppercase font-bold text-[#203A31] dark:text-[#709A8A]">
                  Historical Precedents
                </span>
                <p className="text-[#444444] dark:text-[#CCCCCC] leading-relaxed">
                  {thesis.historicalContext}
                </p>
              </div>
            </div>
          </div>

          {/* Passive Design Strategies */}
          <div className="space-y-4">
            <h2 className="text-2xl font-light tracking-tight text-[#111111] dark:text-white border-b border-[#DDDDDD] dark:border-[#222222] pb-2">
              03 • Passive Thermodynamic Strategies
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
              {thesis.passiveDesignStrategies.map((strat, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-[#ECEBE8] dark:bg-[#181818] border border-[#DDDDDD] dark:border-[#2D2D2D] flex items-center gap-3 text-[#222222] dark:text-[#DDDDDD]"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#203A31] dark:text-[#709A8A] flex-shrink-0" />
                  <span>{strat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Master Plan Description */}
          <div className="space-y-4">
            <h2 className="text-2xl font-light tracking-tight text-[#111111] dark:text-white border-b border-[#DDDDDD] dark:border-[#222222] pb-2">
              04 • Master Plan & Spatial Layout
            </h2>
            <p className="text-base text-[#333333] dark:text-[#DDDDDD] leading-relaxed font-light">
              {thesis.masterPlanDescription}
            </p>
          </div>
        </div>

        {/* Right Column: Hero Monograph Photo & Drawings */}
        <div className="lg:col-span-4 space-y-6">
          <div className="border border-[#DDDDDD] dark:border-[#2A2A2A] overflow-hidden">
            <img
              src={thesis.heroImage}
              alt={thesis.title}
              className="w-full h-80 object-cover"
            />
            <div className="p-4 bg-[#ECEBE8] dark:bg-[#181818] font-mono text-xs text-[#555555]">
              Rendered solar analysis view of the central sky courtyard chasm.
            </div>
          </div>

          {thesis.drawings.map((dwg, idx) => (
            <div key={idx} className="border border-[#DDDDDD] dark:border-[#2A2A2A] overflow-hidden">
              <img src={dwg.imageUrl} alt={dwg.title} className="w-full h-56 object-cover" />
              <div className="p-4 bg-[#ECEBE8] dark:bg-[#181818] font-mono text-xs">
                <span className="text-[10px] uppercase font-bold text-[#203A31] dark:text-[#709A8A] block">
                  {dwg.type}
                </span>
                <span className="font-bold text-[#111111] dark:text-white">{dwg.title}</span>
                <p className="text-[#666666] text-[11px] mt-1">{dwg.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
