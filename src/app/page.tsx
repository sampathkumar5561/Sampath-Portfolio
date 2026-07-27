'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useCMS } from '@/context/CMSContext';
import { ImageComparisonSlider } from '@/components/ImageComparisonSlider';
import { ArrowUpRight, ArrowRight, BookOpen, CheckCircle2, RefreshCw } from 'lucide-react';

export default function HomePage() {
  const { data } = useCMS();
  const [activeTagline, setActiveTagline] = useState(0);

  const featuredProjects = data.projects.filter((p) => p.isFeatured);
  const featuredMaterials = data.materials.slice(0, 4);
  const featuredPhotos = data.photos.slice(0, 4);

  return (
    <div className="w-full space-y-24 pb-20 font-sans">
      {/* MONUMENTAL SK ARCHITECTURAL BANNER */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pt-4">
        <div className="bg-concrete-900 text-concrete-100 p-8 md:p-12 border-2 border-terracotta-500 relative overflow-hidden shadow-2xl space-y-8">
          {/* Architectural Drafting Watermark Grid */}
          <div 
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage: `
                linear-gradient(to right, #C85A32 1px, transparent 1px),
                linear-gradient(to bottom, #C85A32 1px, transparent 1px)
              `,
              backgroundSize: '24px 24px',
            }}
          />

          {/* Banner Top Status Bar */}
          <div className="flex flex-wrap justify-between items-center text-[10px] font-mono uppercase tracking-widest text-terracotta-400 font-bold border-b border-concrete-800 pb-4 gap-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-terracotta-500 rounded-full animate-ping" />
              <span>[SCALE 1:100 @ A1] • OFFICIAL ARCHITECTURAL MONOGRAPH</span>
            </div>
            <div>BANGALORE / CHENNAI • INDIA</div>
          </div>

          {/* Main SK Badge & Title Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Monumental SK Monogram Emblem */}
            <div className="lg:col-span-4 flex justify-center lg:justify-start">
              <div className="relative w-40 h-40 md:w-48 md:h-48 bg-terracotta-500 text-white flex items-center justify-center font-display font-black text-7xl md:text-8xl tracking-tighter shadow-2xl border-4 border-concrete-100/20 group hover:rotate-3 transition-transform">
                SK
                {/* Precision Corner Crosshair Markers */}
                <div className="absolute -top-3 -left-3 w-5 h-5 border-t-2 border-l-2 border-white" />
                <div className="absolute -top-3 -right-3 w-5 h-5 border-t-2 border-r-2 border-white" />
                <div className="absolute -bottom-3 -left-3 w-5 h-5 border-b-2 border-l-2 border-white" />
                <div className="absolute -bottom-3 -right-3 w-5 h-5 border-b-2 border-r-2 border-white" />
              </div>
            </div>

            {/* Typography & Subtitle */}
            <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-extrabold tracking-tight uppercase leading-none text-white">
                SAMPATH KUMAR
              </h1>
              <p className="font-mono text-xs sm:text-sm text-terracotta-400 uppercase tracking-widest font-bold">
                Architecture Student • Sustainable & Brutalist Monolithic Tectonics
              </p>
              <p className="text-sm md:text-base text-concrete-300 font-light max-w-2xl">
                Designing climate-responsive structures, raw material assemblies, and high-density tropical habitats through rigorous research and spatial exploration.
              </p>

              <div className="pt-4 flex flex-wrap gap-3 justify-center lg:justify-start font-mono text-xs">
                <Link
                  href="/projects"
                  className="px-6 py-3 bg-terracotta-500 text-white font-bold uppercase tracking-wider hover:bg-terracotta-600 transition-colors shadow-sm flex items-center gap-2"
                >
                  <span>Explore Projects</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/resume"
                  className="px-6 py-3 border border-concrete-700 text-concrete-200 font-bold uppercase tracking-wider hover:border-terracotta-400 hover:text-terracotta-400 transition-colors"
                >
                  View Resume & CV
                </Link>
              </div>
            </div>
          </div>

          {/* Banner Footer Scale Bar */}
          <div className="pt-4 border-t border-concrete-800 flex justify-between items-center font-mono text-[10px] text-concrete-400">
            <div>+0.000 FINISHED FLOOR LEVEL (FFL)</div>
            <div className="text-terracotta-400 font-bold">SK MONOGRAPH MATRIX v2.0</div>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="relative flex flex-col justify-between px-4 md:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Hero Monograph Typography */}
          <div className="lg:col-span-8 space-y-8">
            <div className="inline-flex items-center gap-2 border border-terracotta-500/30 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-terracotta-500 dark:text-terracotta-400 bg-terracotta-500/10 font-bold">
              <span className="w-2 h-2 rounded-full bg-terracotta-500 dark:bg-terracotta-400 animate-pulse" />
              <span>Personal Digital Identity & Brutalist Monograph</span>
            </div>

            {/* Dynamic Interactive Tagline Switcher */}
            <div className="space-y-4">
              <p className="text-xl sm:text-2xl md:text-3xl font-display font-light text-concrete-900 dark:text-concrete-200 leading-relaxed italic">
                "{data.bio.taglines[activeTagline]}"
              </p>
              <div className="flex gap-2 font-mono text-[10px]">
                {data.bio.taglines.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveTagline(idx)}
                    className={`px-3 py-1 border transition-all ${
                      activeTagline === idx
                        ? 'border-terracotta-500 bg-terracotta-500 text-white font-bold'
                        : 'border-concrete-300 dark:border-concrete-700 text-concrete-800 dark:text-concrete-300 hover:border-terracotta-500'
                    }`}
                  >
                    0{idx + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Metrics & Call to Actions */}
          <div className="lg:col-span-4 bg-concrete-200 dark:bg-concrete-800 p-6 border border-concrete-300 dark:border-concrete-700 space-y-6 shadow-sm">
            <div className="font-display font-bold text-xs uppercase tracking-widest text-terracotta-500 dark:text-terracotta-400 border-b border-concrete-300 dark:border-concrete-700 pb-2">
              Key Focus Areas
            </div>
            <ul className="space-y-2.5 text-xs font-mono text-concrete-900 dark:text-concrete-200">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-terracotta-500 dark:text-terracotta-400" />
                <span>Sustainable Mass Timber & Earth Systems</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-terracotta-500 dark:text-terracotta-400" />
                <span>Brutalist Monolithic Spatial Tectonics</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-terracotta-500 dark:text-terracotta-400" />
                <span>Tropical Climate Micro-Modeling</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-terracotta-500 dark:text-terracotta-400" />
                <span>Architectural Photography & Publishing</span>
              </li>
            </ul>

            <div className="pt-4 border-t border-concrete-300 dark:border-concrete-700 space-y-3">
              <Link
                href="/projects"
                className="w-full flex items-center justify-between px-4 py-3 bg-terracotta-500 text-white font-mono text-xs uppercase tracking-wider hover:bg-terracotta-600 transition-colors shadow-sm font-bold"
              >
                <span>Explore Full Portfolio</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/thesis"
                className="w-full flex items-center justify-between px-4 py-3 border border-terracotta-500 text-terracotta-500 dark:border-terracotta-400 dark:text-terracotta-400 font-mono text-xs uppercase tracking-wider hover:bg-terracotta-500 hover:text-white transition-all font-bold"
              >
                <span>View Thesis Monograph</span>
                <BookOpen className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Fullscreen Hero Banner Image */}
        <div className="relative mt-12 w-full h-[450px] md:h-[580px] overflow-hidden border border-concrete-300 dark:border-concrete-700 group shadow-md">
          <img
            src={data.projects[0].heroImage}
            alt={data.projects[0].title}
            className="w-full h-full object-cover img-reveal-hover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex flex-col justify-end p-6 md:p-12 text-white font-sans">
            <div className="font-mono text-xs uppercase tracking-widest text-terracotta-400 font-bold mb-1">
              Featured Case Study
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight">{data.projects[0].title}</h2>
            <p className="font-mono text-xs text-concrete-200 mt-2 max-w-2xl line-clamp-1">
              {data.projects[0].subtitle}
            </p>
            <div className="mt-6 flex gap-4 font-mono text-[11px]">
              <Link
                href={`/projects/${data.projects[0].slug}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-terracotta-500 text-white font-bold uppercase hover:bg-terracotta-600 transition-colors shadow-sm"
              >
                <span>Inspect Monograph</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Grid Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-concrete-300 dark:border-concrete-700 pb-6 gap-4">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-terracotta-500 dark:text-terracotta-400 font-bold">
              Curated Selection
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">Key Architectural Projects</h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-terracotta-500 dark:text-terracotta-400 hover:underline font-bold"
          >
            <span>View All Projects ({data.projects.length})</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-concrete-200 dark:bg-concrete-800 border border-concrete-300 dark:border-concrete-700 flex flex-col justify-between group overflow-hidden shadow-sm"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.heroImage}
                  alt={project.title}
                  className="w-full h-full object-cover img-reveal-hover"
                />
                <div className="absolute top-3 left-3 bg-concrete-900/90 text-white font-mono text-[10px] uppercase px-2.5 py-1 tracking-wider backdrop-blur-md">
                  {project.category}
                </div>
                <div className="absolute top-3 right-3 bg-terracotta-500 text-white font-mono text-[10px] uppercase px-2.5 py-1 tracking-wider font-bold">
                  {project.year}
                </div>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-concrete-800 dark:text-concrete-400">
                    {project.location} • {project.area}
                  </span>
                  <h3 className="text-2xl font-display font-bold tracking-tight text-concrete-900 dark:text-white mt-1 group-hover:text-terracotta-500 dark:group-hover:text-terracotta-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-concrete-800 dark:text-concrete-300 mt-2 line-clamp-2 leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-concrete-300 dark:border-concrete-700 flex items-center justify-between font-mono text-xs">
                  <span className="text-[10px] uppercase text-concrete-800 dark:text-concrete-400">{project.role}</span>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1 text-terracotta-500 dark:text-terracotta-400 font-bold group-hover:translate-x-1 transition-transform"
                  >
                    <span>Inspect</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Sketch vs Render Comparison Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 space-y-6">
        <div className="border-b border-concrete-300 dark:border-concrete-700 pb-4">
          <span className="font-mono text-[10px] uppercase tracking-widest text-terracotta-500 dark:text-terracotta-400 font-bold">
            Design Process & Visualization
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">Hand Sketch vs Ray-Traced Execution</h2>
          <p className="text-xs font-mono text-concrete-800 dark:text-concrete-300 mt-1">
            Drag the divider slider to compare conceptual structural drawings against environmental simulation renders.
          </p>
        </div>

        <ImageComparisonSlider
          sketchUrl={data.projects[0].sketchVsRender?.sketchUrl || data.projects[0].heroImage}
          renderUrl={data.projects[0].sketchVsRender?.renderUrl || data.projects[0].heroImage}
          sketchLabel="01 • Conceptual Structural Sketch"
          renderLabel="02 • Environmental Ray-Traced Monograph"
          description={data.projects[0].sketchVsRender?.description}
        />
      </section>

      {/* Material Exploration Library Teaser */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-concrete-300 dark:border-concrete-700 pb-6 gap-4">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-terracotta-500 dark:text-terracotta-400 font-bold">
              Tactile Experimentation
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">Architectural Material Library</h2>
          </div>
          <Link
            href="/materials"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-terracotta-500 dark:text-terracotta-400 hover:underline font-bold"
          >
            <span>Explore All Materials ({data.materials.length})</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredMaterials.map((mat) => (
            <Link
              key={mat.id}
              href={`/materials#${mat.slug}`}
              className="bg-concrete-200 dark:bg-concrete-800 border border-concrete-300 dark:border-concrete-700 p-5 space-y-4 group hover:border-terracotta-500 transition-all shadow-sm"
            >
              <div className="h-40 overflow-hidden relative">
                <img
                  src={mat.textureImage}
                  alt={mat.name}
                  className="w-full h-full object-cover img-reveal-hover"
                />
                <div className="absolute top-2 left-2 bg-concrete-900/90 text-white font-mono text-[9px] uppercase px-2 py-0.5">
                  {mat.category}
                </div>
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-concrete-900 dark:text-white group-hover:text-terracotta-500 dark:group-hover:text-terracotta-400 transition-colors">
                  {mat.name}
                </h3>
                <p className="text-xs text-concrete-800 dark:text-concrete-300 mt-1 line-clamp-2">
                  {mat.description}
                </p>
              </div>
              <div className="pt-3 border-t border-concrete-300 dark:border-concrete-700 flex justify-between items-center text-[10px] font-mono text-concrete-800 dark:text-concrete-400">
                <span>Rating: {mat.sustainabilityRating}/5 ★</span>
                <span className="uppercase text-terracotta-500 dark:text-terracotta-400 font-bold">{mat.thermalMassRating} Mass</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Architectural Photography Teaser Wall */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-concrete-300 dark:border-concrete-700 pb-6 gap-4">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-terracotta-500 dark:text-terracotta-400 font-bold">
              Visual Observation
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight">Architectural Photography Gallery</h2>
          </div>
          <Link
            href="/photography"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-terracotta-500 dark:text-terracotta-400 hover:underline font-bold"
          >
            <span>View Full Lightbox ({data.photos.length})</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {featuredPhotos.map((photo) => (
            <Link
              key={photo.id}
              href="/photography"
              className="relative h-64 overflow-hidden group border border-concrete-300 dark:border-concrete-700 shadow-sm"
            >
              <img
                src={photo.imageUrl}
                alt={photo.title}
                className="w-full h-full object-cover img-reveal-hover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end text-white font-sans">
                <span className="font-mono text-[9px] uppercase tracking-widest text-terracotta-400 font-bold">
                  {photo.category}
                </span>
                <h4 className="text-xs font-display font-bold">{photo.title}</h4>
                <span className="font-mono text-[9px] text-concrete-200">{photo.camera} • {photo.focalLength}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Design Philosophy & Manifesto Quote */}
      <section className="bg-concrete-200 dark:bg-concrete-800 border-y border-concrete-300 dark:border-concrete-700 py-16 transition-colors shadow-inner">
        <div className="max-w-5xl mx-auto px-4 md:px-8 text-center space-y-6">
          <span className="font-mono text-[10px] uppercase tracking-widest text-terracotta-500 dark:text-terracotta-400 font-bold">
            Design Manifesto
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold leading-snug tracking-tight text-concrete-900 dark:text-concrete-100 italic">
            "Architecture is not merely the enclosing of space, but a thermodynamic and tactile dialogue with site, sun, wind, and material."
          </h2>
          <div className="font-mono text-xs text-concrete-800 dark:text-concrete-300 tracking-wider">
            SAMPATH KUMAR • ARCHITECTURAL DESIGN PHILOSOPHY
          </div>
        </div>
      </section>
    </div>
  );
}
