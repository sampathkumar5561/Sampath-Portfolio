'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCMS } from '@/context/CMSContext';
import { ImageComparisonSlider } from '@/components/ImageComparisonSlider';
import { ArrowLeft, ArrowRight, Layers, FileText, CheckCircle2, Maximize2, Compass, Cpu, MapPin, Calendar, Building, User } from 'lucide-react';

export default function CaseStudyPage() {
  const params = useParams();
  const router = useRouter();
  const { data } = useCMS();
  const [activeTab, setActiveTab] = useState<'overview' | 'site' | 'drawings' | 'materials' | 'comparison' | 'lessons'>('overview');
  const [selectedDrawing, setSelectedDrawing] = useState<string | null>(null);

  const slug = params?.slug as string;
  const project = data.projects.find((p) => p.slug === slug) || data.projects[0];

  const currentIdx = data.projects.findIndex((p) => p.slug === project.slug);
  const nextProject = data.projects[(currentIdx + 1) % data.projects.length];

  return (
    <div className="w-full space-y-12 pb-20 font-sans">
      {/* Case Study Header & Hero */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 space-y-8 pt-6">
        {/* Back Link */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-mono text-xs text-[#555555] dark:text-[#AAAAAA] hover:text-[#111111] dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Portfolio Index</span>
        </Link>

        {/* Title Monograph */}
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2 font-mono text-xs">
            <span className="px-2.5 py-1 bg-[#203A31] text-white font-bold uppercase tracking-wider">
              {project.category}
            </span>
            <span className="px-2.5 py-1 border border-[#DDDDDD] dark:border-[#333333] text-[#555555] dark:text-[#AAAAAA]">
              {project.year}
            </span>
            <span className="px-2.5 py-1 border border-[#DDDDDD] dark:border-[#333333] text-[#203A31] dark:text-[#709A8A] font-bold">
              {project.status}
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-light tracking-tight text-[#111111] dark:text-white">
            {project.title}
          </h1>
          <p className="text-xl font-light text-[#444444] dark:text-[#CCCCCC] max-w-3xl leading-relaxed">
            {project.subtitle}
          </p>
        </div>

        {/* Project Technical Data Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 bg-[#ECEBE8] dark:bg-[#181818] p-6 border border-[#DDDDDD] dark:border-[#2D2D2D] font-mono text-xs">
          <div>
            <span className="block text-[10px] uppercase text-[#888888]">Location</span>
            <span className="font-bold text-[#111111] dark:text-white">{project.location}</span>
          </div>
          <div>
            <span className="block text-[10px] uppercase text-[#888888]">Area / Scale</span>
            <span className="font-bold text-[#111111] dark:text-white">{project.area}</span>
          </div>
          <div>
            <span className="block text-[10px] uppercase text-[#888888]">Studio / Institution</span>
            <span className="font-bold text-[#111111] dark:text-white">{project.studio || 'Academic Studio'}</span>
          </div>
          <div>
            <span className="block text-[10px] uppercase text-[#888888]">Role & Contribution</span>
            <span className="font-bold text-[#111111] dark:text-white">{project.role}</span>
          </div>
          <div className="col-span-2">
            <span className="block text-[10px] uppercase text-[#888888]">Software Stack</span>
            <div className="flex flex-wrap gap-1 mt-1">
              {project.software.map((sw, idx) => (
                <span key={idx} className="px-1.5 py-0.5 bg-[#F7F6F2] dark:bg-[#111111] border border-[#DDDDDD] dark:border-[#333333] text-[9px]">
                  {sw}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative h-[450px] md:h-[600px] w-full overflow-hidden border border-[#DDDDDD] dark:border-[#222222]">
          <img
            src={project.heroImage}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Case Study Tabbed Content Engine */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 space-y-8">
        {/* Tab Selector Bar */}
        <div className="flex flex-wrap gap-2 border-b border-[#DDDDDD] dark:border-[#222222] pb-4 font-mono text-xs">
          {[
            { id: 'overview', label: '01 • Concept & Overview' },
            { id: 'site', label: '02 • Site & Climate Response' },
            { id: 'drawings', label: `03 • Drawings & Axons (${project.drawings.length})` },
            { id: 'materials', label: `04 • Materials (${project.materials.length})` },
            { id: 'comparison', label: '05 • Sketch vs Render' },
            { id: 'lessons', label: '06 • Lessons Learned' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 border transition-all text-[11px] uppercase ${
                activeTab === tab.id
                  ? 'border-[#203A31] bg-[#203A31] text-white dark:border-white dark:bg-white dark:text-black font-bold'
                  : 'border-[#DDDDDD] dark:border-[#333333] text-[#555555] dark:text-[#AAAAAA] hover:border-[#111111]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 01: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-2xl font-light tracking-tight text-[#111111] dark:text-white">
                Executive Summary
              </h2>
              <p className="text-base text-[#333333] dark:text-[#DDDDDD] leading-relaxed font-light">
                {project.summary}
              </p>

              <div className="pt-6 border-t border-[#DDDDDD] dark:border-[#222222] space-y-4">
                <h3 className="text-xl font-light text-[#111111] dark:text-white">
                  Concept: {project.concept.title}
                </h3>
                <p className="text-sm text-[#555555] dark:text-[#AAAAAA] leading-relaxed">
                  {project.concept.description}
                </p>

                <div className="space-y-2 pt-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#203A31] dark:text-[#709A8A]">
                    Key Architectural Drivers
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {project.concept.keyDrivers.map((driver, idx) => (
                      <div
                        key={idx}
                        className="p-3 bg-[#ECEBE8] dark:bg-[#181818] border border-[#DDDDDD] dark:border-[#2D2D2D] font-mono text-xs flex items-center gap-2"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#203A31] dark:text-[#709A8A]" />
                        <span>{driver}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#888888]">
                Final Architectural Outcome
              </h3>
              <div className="p-6 bg-[#ECEBE8] dark:bg-[#181818] border border-[#DDDDDD] dark:border-[#2A2A2A] space-y-4">
                <p className="text-sm text-[#333333] dark:text-[#DDDDDD] leading-relaxed italic font-light">
                  "{project.finalOutcome}"
                </p>
              </div>

              {project.secondaryImages.length > 0 && (
                <div className="space-y-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#888888]">
                    Secondary Monograph Imagery
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {project.secondaryImages.map((img, idx) => (
                      <img
                        key={idx}
                        src={img}
                        alt="Secondary photo"
                        className="w-full h-32 object-cover border border-[#DDDDDD] dark:border-[#333333]"
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 02: SITE & CLIMATE RESPONSE */}
        {activeTab === 'site' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-sans">
            <div className="bg-[#ECEBE8] dark:bg-[#181818] p-6 border border-[#DDDDDD] dark:border-[#2A2A2A] space-y-4">
              <span className="font-mono text-xs uppercase font-bold text-[#203A31] dark:text-[#709A8A]">
                Site Context & Constraints
              </span>
              <p className="text-sm text-[#333333] dark:text-[#CCCCCC] leading-relaxed">
                {project.siteAnalysis.context}
              </p>
            </div>

            <div className="bg-[#ECEBE8] dark:bg-[#181818] p-6 border border-[#DDDDDD] dark:border-[#2A2A2A] space-y-4">
              <span className="font-mono text-xs uppercase font-bold text-[#203A31] dark:text-[#709A8A]">
                Thermodynamic Climate Response
              </span>
              <p className="text-sm text-[#333333] dark:text-[#CCCCCC] leading-relaxed">
                {project.siteAnalysis.climateResponse}
              </p>
            </div>

            <div className="bg-[#ECEBE8] dark:bg-[#181818] p-6 border border-[#DDDDDD] dark:border-[#2A2A2A] space-y-4">
              <span className="font-mono text-xs uppercase font-bold text-[#203A31] dark:text-[#709A8A]">
                Sun Path & Wind Orientation Strategy
              </span>
              <p className="text-sm text-[#333333] dark:text-[#CCCCCC] leading-relaxed">
                {project.siteAnalysis.sunWindStrategy}
              </p>
            </div>

            <div className="bg-[#ECEBE8] dark:bg-[#181818] p-6 border border-[#DDDDDD] dark:border-[#2A2A2A] space-y-4">
              <span className="font-mono text-xs uppercase font-bold text-[#203A31] dark:text-[#709A8A]">
                Topography & Site Drainage Notes
              </span>
              <p className="text-sm text-[#333333] dark:text-[#CCCCCC] leading-relaxed">
                {project.siteAnalysis.topographyNotes}
              </p>
            </div>
          </div>
        )}

        {/* TAB 03: DRAWINGS & AXONOMETRICS */}
        {activeTab === 'drawings' && (
          <div className="space-y-6">
            <p className="text-xs font-mono text-[#555555] dark:text-[#AAAAAA]">
              Architectural plans, longitudinal sections, and exploded structural axonometrics. Click any drawing to view in high resolution.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {project.drawings.map((drawing, idx) => (
                <div
                  key={idx}
                  onClick={() => setSelectedDrawing(drawing.imageUrl)}
                  className="bg-[#ECEBE8] dark:bg-[#181818] border border-[#DDDDDD] dark:border-[#2A2A2A] p-4 space-y-3 cursor-pointer group hover:border-[#203A31] transition-all"
                >
                  <div className="relative h-72 overflow-hidden bg-black/5 dark:bg-black/50 flex items-center justify-center">
                    <img
                      src={drawing.imageUrl}
                      alt={drawing.title}
                      className="max-h-full object-contain img-reveal-hover"
                    />
                    <div className="absolute top-2 right-2 bg-black/70 text-white p-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-[#203A31] dark:text-[#709A8A]">
                        {drawing.type}
                      </span>
                      <h4 className="font-bold text-sm text-[#111111] dark:text-white">{drawing.title}</h4>
                    </div>
                  </div>
                  <p className="text-xs font-mono text-[#666666] dark:text-[#AAAAAA]">
                    {drawing.caption}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 04: MATERIALS & CONSTRUCTION DETAILS */}
        {activeTab === 'materials' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {project.materials.map((mat, idx) => (
                <div
                  key={idx}
                  className="bg-[#ECEBE8] dark:bg-[#181818] p-6 border border-[#DDDDDD] dark:border-[#2A2A2A] space-y-4"
                >
                  <span className="font-mono text-[10px] uppercase px-2 py-0.5 bg-[#203A31]/10 text-[#203A31] dark:bg-[#709A8A]/20 dark:text-[#709A8A]">
                    {mat.type}
                  </span>
                  <h3 className="font-bold text-base text-[#111111] dark:text-white">{mat.name}</h3>
                  <p className="text-xs text-[#555555] dark:text-[#AAAAAA] leading-relaxed">
                    {mat.description}
                  </p>
                  <div className="pt-2 font-mono text-[10px] text-[#777777]">
                    Sustainability Rating: {mat.sustainabilityRating}/5 ★
                  </div>
                </div>
              ))}
            </div>

            {project.constructionDetails && project.constructionDetails.length > 0 && (
              <div className="space-y-4 pt-6 border-t border-[#DDDDDD] dark:border-[#222222]">
                <h3 className="text-xl font-light text-[#111111] dark:text-white">
                  Construction Detailing Sheets
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {project.constructionDetails.map((detail, idx) => (
                    <div
                      key={idx}
                      className="bg-[#ECEBE8] dark:bg-[#181818] border border-[#DDDDDD] dark:border-[#2A2A2A] p-4 flex gap-4 items-center"
                    >
                      <img
                        src={detail.detailImageUrl}
                        alt={detail.title}
                        className="w-24 h-24 object-cover border border-[#DDDDDD] dark:border-[#333333]"
                      />
                      <div>
                        <h4 className="font-bold text-sm text-[#111111] dark:text-white">{detail.title}</h4>
                        <p className="text-xs font-mono text-[#666666] dark:text-[#AAAAAA] mt-1">
                          {detail.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 05: SKETCH VS RENDER COMPARISON */}
        {activeTab === 'comparison' && (
          <div>
            {project.sketchVsRender ? (
              <ImageComparisonSlider
                sketchUrl={project.sketchVsRender.sketchUrl}
                renderUrl={project.sketchVsRender.renderUrl}
                sketchLabel="Conceptual Hand Axonometric"
                renderLabel="Final Ray-Traced Render"
                description={project.sketchVsRender.description}
              />
            ) : (
              <div className="p-8 text-center font-mono text-xs text-[#888888] border border-dashed border-[#DDDDDD]">
                Comparison slider not applicable for this entry.
              </div>
            )}
          </div>
        )}

        {/* TAB 06: LESSONS LEARNED */}
        {activeTab === 'lessons' && (
          <div className="bg-[#ECEBE8] dark:bg-[#181818] p-8 border border-[#DDDDDD] dark:border-[#2A2A2A] space-y-4 max-w-3xl">
            <h3 className="text-xl font-light text-[#111111] dark:text-white">
              Key Architectural Lessons & Reflection
            </h3>
            <ul className="space-y-3 font-mono text-xs text-[#333333] dark:text-[#CCCCCC]">
              {project.lessonsLearned.map((lesson, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="font-bold text-[#203A31] dark:text-[#709A8A]">0{idx + 1}.</span>
                  <span>{lesson}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* Next Project Footer Switcher */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pt-12 border-t border-[#DDDDDD] dark:border-[#222222]">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-[#ECEBE8] dark:bg-[#181818] p-6 border border-[#DDDDDD] dark:border-[#2A2A2A] gap-4">
          <div>
            <span className="font-mono text-[10px] uppercase text-[#888888]">Next Monograph Entry</span>
            <h4 className="text-xl font-light text-[#111111] dark:text-white">{nextProject.title}</h4>
            <p className="font-mono text-xs text-[#666666] dark:text-[#AAAAAA]">{nextProject.subtitle}</p>
          </div>
          <Link
            href={`/projects/${nextProject.slug}`}
            className="px-6 py-3 bg-[#203A31] text-white dark:bg-white dark:text-black font-mono text-xs uppercase font-bold flex items-center gap-2 hover:opacity-90 transition-opacity"
          >
            <span>Proceed to Next Case Study</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Drawing Lightbox Modal */}
      {selectedDrawing && (
        <div
          onClick={() => setSelectedDrawing(null)}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 cursor-pointer"
        >
          <img
            src={selectedDrawing}
            alt="Drawing Fullscreen"
            className="max-w-full max-h-[90vh] object-contain border border-[#444444]"
          />
        </div>
      )}
    </div>
  );
}
