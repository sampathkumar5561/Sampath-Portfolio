'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useCMS } from '@/context/CMSContext';
import { ProjectCategory } from '@/types/portfolio';
import { Search, Grid, List, ArrowRight, ArrowUpRight, Folder, Filter } from 'lucide-react';

export default function ProjectsPage() {
  const { data } = useCMS();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const categories = ['All', 'Academic', 'Thesis', 'Professional', 'Executed'];

  const filteredProjects = data.projects.filter((project) => {
    const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.software.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 space-y-12 font-sans">
      {/* Header Monograph Title */}
      <div className="space-y-4 border-b border-[#DDDDDD] dark:border-[#222222] pb-8">
        <span className="font-mono text-[10px] uppercase tracking-widest text-[#203A31] dark:text-[#709A8A]">
          02 • Architectural Case Studies
        </span>
        <h1 className="text-4xl sm:text-6xl font-light tracking-tight">Portfolio & Monograph Index</h1>
        <p className="font-mono text-xs text-[#555555] dark:text-[#AAAAAA] max-w-2xl">
          Comprehensive collection of academic theses, professional studio designs, and executed climate-responsive structures.
        </p>
      </div>

      {/* Filter Controls Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#ECEBE8] dark:bg-[#181818] p-4 border border-[#DDDDDD] dark:border-[#2D2D2D] font-mono text-xs">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 transition-all text-[11px] uppercase ${
                selectedCategory === cat
                  ? 'bg-[#203A31] text-white dark:bg-white dark:text-black font-bold'
                  : 'bg-transparent text-[#555555] dark:text-[#AAAAAA] hover:text-[#111111] dark:hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search & Layout View Toggle */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 md:w-64">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#888888]" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-[#F7F6F2] dark:bg-[#111111] border border-[#DDDDDD] dark:border-[#333333] text-xs focus:outline-none placeholder-[#888888]"
            />
          </div>

          <div className="flex border border-[#DDDDDD] dark:border-[#333333]">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 ${viewMode === 'grid' ? 'bg-[#203A31] text-white' : 'text-[#888888]'}`}
              title="Grid View"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 ${viewMode === 'list' ? 'bg-[#203A31] text-white' : 'text-[#888888]'}`}
              title="Architectural List View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Projects Display Container */}
      {filteredProjects.length === 0 ? (
        <div className="text-center py-16 font-mono text-sm text-[#888888] border border-dashed border-[#DDDDDD] dark:border-[#333333]">
          No projects matching your search criteria. Try adjusting filters.
        </div>
      ) : viewMode === 'grid' ? (
        /* Grid Layout */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-[#ECEBE8] dark:bg-[#181818] border border-[#DDDDDD] dark:border-[#2A2A2A] flex flex-col justify-between group overflow-hidden"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.heroImage}
                  alt={project.title}
                  className="w-full h-full object-cover img-reveal-hover"
                />
                <div className="absolute top-3 left-3 bg-[#111111]/80 text-white font-mono text-[10px] uppercase px-2 py-1 tracking-wider backdrop-blur-md">
                  {project.category}
                </div>
                <div className="absolute top-3 right-3 bg-[#203A31] text-white font-mono text-[10px] uppercase px-2 py-1 tracking-wider">
                  {project.year}
                </div>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#666666] dark:text-[#AAAAAA]">
                    {project.location} • {project.area}
                  </span>
                  <h2 className="text-xl font-normal tracking-tight text-[#111111] dark:text-white mt-1 group-hover:text-[#203A31] dark:group-hover:text-[#709A8A] transition-colors">
                    {project.title}
                  </h2>
                  <p className="text-xs text-[#555555] dark:text-[#AAAAAA] mt-2 line-clamp-2">
                    {project.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#DDDDDD] dark:border-[#2D2D2D] space-y-3">
                  <div className="flex flex-wrap gap-1">
                    {project.software.slice(0, 3).map((sw, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-1.5 py-0.5 bg-[#F7F6F2] dark:bg-[#111111] border border-[#DDDDDD] dark:border-[#333333] font-mono text-[9px] text-[#666666] dark:text-[#AAAAAA]"
                      >
                        {sw}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between font-mono text-xs pt-1">
                    <span className="text-[10px] uppercase text-[#888888]">{project.status}</span>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 text-[#203A31] dark:text-[#709A8A] font-bold group-hover:translate-x-1 transition-transform"
                    >
                      <span>Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Architectural Table / List View */
        <div className="border border-[#DDDDDD] dark:border-[#2A2A2A] overflow-x-auto">
          <table className="w-full text-left border-collapse font-mono text-xs">
            <thead>
              <tr className="bg-[#ECEBE8] dark:bg-[#181818] border-b border-[#DDDDDD] dark:border-[#2A2A2A] text-[10px] uppercase text-[#777777]">
                <th className="p-4">Project Name</th>
                <th className="p-4">Category</th>
                <th className="p-4">Location</th>
                <th className="p-4">Year</th>
                <th className="p-4">Area</th>
                <th className="p-4">Role</th>
                <th className="p-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DDDDDD] dark:divide-[#2A2A2A]">
              {filteredProjects.map((project) => (
                <tr
                  key={project.id}
                  className="hover:bg-[#ECEBE8] dark:hover:bg-[#181818] transition-colors group"
                >
                  <td className="p-4 font-bold text-[#111111] dark:text-white flex items-center gap-3">
                    <img
                      src={project.heroImage}
                      alt={project.title}
                      className="w-10 h-10 object-cover border border-[#DDDDDD] dark:border-[#333333]"
                    />
                    <div>
                      <div>{project.title}</div>
                      <div className="text-[10px] font-normal text-[#666666] dark:text-[#AAAAAA] line-clamp-1">
                        {project.subtitle}
                      </div>
                    </div>
                  </td>
                  <td className="p-4 uppercase text-[#203A31] dark:text-[#709A8A] font-bold">{project.category}</td>
                  <td className="p-4 text-[#555555] dark:text-[#AAAAAA]">{project.location}</td>
                  <td className="p-4 text-[#555555] dark:text-[#AAAAAA]">{project.year}</td>
                  <td className="p-4 text-[#555555] dark:text-[#AAAAAA]">{project.area}</td>
                  <td className="p-4 text-[#555555] dark:text-[#AAAAAA]">{project.role}</td>
                  <td className="p-4 text-right">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-[#203A31] text-white dark:bg-white dark:text-black font-bold uppercase text-[10px]"
                    >
                      <span>Open</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
