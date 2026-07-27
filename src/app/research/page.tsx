'use client';

import React, { useState } from 'react';
import { useCMS } from '@/context/CMSContext';
import { FileText, Download, BookOpen, Clock, Award, Tag, ArrowRight } from 'lucide-react';

export default function ResearchPage() {
  const { data } = useCMS();
  const [selectedTag, setSelectedTag] = useState<string>('All');

  const allTags = ['All', ...Array.from(new Set(data.researchPapers.flatMap((r) => r.tags)))];

  const filteredPapers = data.researchPapers.filter(
    (p) => selectedTag === 'All' || p.tags.includes(selectedTag)
  );

  const handleDownloadPaper = (title: string) => {
    alert(`Initiating PDF download for paper: "${title}"`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 space-y-12 font-sans">
      {/* Header Monograph Title */}
      <div className="space-y-4 border-b border-[#DDDDDD] dark:border-[#222222] pb-8">
        <span className="font-mono text-[10px] uppercase tracking-widest text-[#203A31] dark:text-[#709A8A]">
          07 • Academic Inquiry & Essays
        </span>
        <h1 className="text-4xl sm:text-6xl font-light tracking-tight">Research & Publications</h1>
        <p className="font-mono text-xs text-[#555555] dark:text-[#AAAAAA] max-w-2xl">
          Published research papers on thermodynamic tower envelopes, life-cycle carbon assessment, and monolithic brutalist aesthetics.
        </p>
      </div>

      {/* Filter Tags */}
      <div className="flex flex-wrap gap-2 font-mono text-xs border-b border-[#DDDDDD] dark:border-[#222222] pb-4">
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setSelectedTag(tag)}
            className={`px-3 py-1.5 transition-all text-[11px] uppercase ${
              selectedTag === tag
                ? 'bg-[#203A31] text-white dark:bg-white dark:text-black font-bold'
                : 'border border-[#DDDDDD] dark:border-[#333333] text-[#555555] dark:text-[#AAAAAA] hover:border-[#111111]'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Research Papers List */}
      <div className="space-y-8">
        {filteredPapers.map((paper) => (
          <div
            key={paper.id}
            className="bg-[#ECEBE8] dark:bg-[#181818] border border-[#DDDDDD] dark:border-[#2A2A2A] p-8 space-y-6"
          >
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-[#DDDDDD] dark:border-[#2D2D2D] pb-4">
              <div className="space-y-2">
                <div className="flex flex-wrap gap-2 font-mono text-[10px]">
                  <span className="px-2 py-0.5 bg-[#203A31] text-white uppercase font-bold">
                    {paper.category}
                  </span>
                  <span className="px-2 py-0.5 border border-[#DDDDDD] dark:border-[#333333] text-[#555555]">
                    {paper.year}
                  </span>
                  <span className="px-2 py-0.5 bg-[#203A31]/10 text-[#203A31] dark:bg-[#709A8A]/20 dark:text-[#709A8A] font-bold">
                    {paper.readingTime}
                  </span>
                </div>
                <h2 className="text-2xl font-light text-[#111111] dark:text-white">
                  {paper.title}
                </h2>
                <p className="font-mono text-xs text-[#203A31] dark:text-[#709A8A] font-bold">
                  {paper.publication}
                </p>
              </div>

              <div className="font-mono text-xs text-right">
                <span className="block text-[10px] uppercase text-[#888888]">Citations</span>
                <span className="text-xl font-bold text-[#111111] dark:text-white">{paper.citations}</span>
              </div>
            </div>

            {/* Abstract */}
            <div className="space-y-2 font-sans text-xs">
              <span className="font-mono text-[10px] uppercase font-bold text-[#888888]">
                Paper Abstract
              </span>
              <p className="text-[#333333] dark:text-[#CCCCCC] leading-relaxed font-light text-sm">
                "{paper.abstract}"
              </p>
            </div>

            {/* Tags & PDF Action */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#DDDDDD] dark:border-[#2D2D2D] font-mono text-xs">
              <div className="flex flex-wrap gap-1">
                {paper.tags.map((t, idx) => (
                  <span key={idx} className="px-2 py-0.5 bg-[#F7F6F2] dark:bg-[#111111] border border-[#DDDDDD] dark:border-[#333333] text-[10px]">
                    #{t}
                  </span>
                ))}
              </div>

              <button
                onClick={() => handleDownloadPaper(paper.title)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#203A31] text-white dark:bg-white dark:text-black font-bold uppercase hover:opacity-90 transition-opacity"
              >
                <Download className="w-4 h-4" />
                <span>Download Paper PDF</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
