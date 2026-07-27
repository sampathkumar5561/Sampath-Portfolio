'use client';

import React, { useState, useEffect } from 'react';
import { useCMS } from '@/context/CMSContext';
import { Camera, X, ChevronLeft, ChevronRight, Maximize2, MapPin, Sliders } from 'lucide-react';

export default function PhotographyPage() {
  const { data } = useCMS();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activePhotoIdx, setActivePhotoIdx] = useState<number | null>(null);

  const categories = ['All', 'Architecture', 'Materials', 'Urban', 'Landscape', 'Construction', 'Black and White'];

  const filteredPhotos = data.photos.filter(
    (p) => selectedCategory === 'All' || p.category === selectedCategory
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activePhotoIdx === null) return;
      if (e.key === 'ArrowRight') {
        setActivePhotoIdx((activePhotoIdx + 1) % filteredPhotos.length);
      }
      if (e.key === 'ArrowLeft') {
        setActivePhotoIdx((activePhotoIdx - 1 + filteredPhotos.length) % filteredPhotos.length);
      }
      if (e.key === 'Escape') {
        setActivePhotoIdx(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhotoIdx, filteredPhotos]);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 space-y-12 font-sans">
      {/* Header Monograph Title */}
      <div className="space-y-4 border-b border-[#DDDDDD] dark:border-[#222222] pb-8">
        <span className="font-mono text-[10px] uppercase tracking-widest text-[#203A31] dark:text-[#709A8A]">
          04 • Spatial Observation & Lens
        </span>
        <h1 className="text-4xl sm:text-6xl font-light tracking-tight">Architectural Photography</h1>
        <p className="font-mono text-xs text-[#555555] dark:text-[#AAAAAA] max-w-2xl">
          Visual documentation of monolithic concrete geometries, light-and-shadow dynamics, earth textures, and active construction sites.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 font-mono text-xs border-b border-[#DDDDDD] dark:border-[#222222] pb-4">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setSelectedCategory(cat);
              setActivePhotoIdx(null);
            }}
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

      {/* Masonry Image Wall */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {filteredPhotos.map((photo, idx) => (
          <div
            key={photo.id}
            onClick={() => setActivePhotoIdx(idx)}
            className="break-inside-avoid relative overflow-hidden group cursor-pointer border border-[#DDDDDD] dark:border-[#2A2A2A] bg-[#ECEBE8] dark:bg-[#181818]"
          >
            <img
              src={photo.imageUrl}
              alt={photo.title}
              className="w-full h-auto object-cover img-reveal-hover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end text-white font-sans">
              <span className="font-mono text-[9px] uppercase tracking-widest text-[#709A8A]">
                {photo.category}
              </span>
              <h3 className="text-sm font-bold">{photo.title}</h3>
              <p className="font-mono text-[10px] text-[#DDDDDD] flex items-center gap-1 mt-0.5">
                <MapPin className="w-3 h-3 text-[#709A8A]" />
                <span>{photo.location} ({photo.year})</span>
              </p>
              <div className="pt-2 font-mono text-[9px] text-[#AAAAAA] flex items-center justify-between border-t border-white/20 mt-2">
                <span>{photo.camera} • {photo.focalLength}</span>
                <Maximize2 className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activePhotoIdx !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between p-4 md:p-8 font-sans transition-all">
          {/* Lightbox Header Controls */}
          <div className="flex justify-between items-center text-white font-mono text-xs border-b border-white/20 pb-4">
            <div>
              <span className="text-[#709A8A] font-bold uppercase">{filteredPhotos[activePhotoIdx].category}</span>
              <span className="mx-2">•</span>
              <span>{activePhotoIdx + 1} of {filteredPhotos.length}</span>
            </div>
            <button
              onClick={() => setActivePhotoIdx(null)}
              className="p-2 border border-white/30 text-white hover:bg-white hover:text-black transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Lightbox Main Image Display & Navigation Arrows */}
          <div className="relative flex-1 flex items-center justify-center py-4">
            <button
              onClick={() => setActivePhotoIdx((activePhotoIdx - 1 + filteredPhotos.length) % filteredPhotos.length)}
              className="absolute left-2 p-3 bg-black/50 text-white border border-white/20 hover:bg-white hover:text-black transition-colors z-10"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <img
              src={filteredPhotos[activePhotoIdx].imageUrl}
              alt={filteredPhotos[activePhotoIdx].title}
              className="max-h-[70vh] max-w-[90vw] object-contain shadow-2xl border border-[#333333]"
            />

            <button
              onClick={() => setActivePhotoIdx((activePhotoIdx + 1) % filteredPhotos.length)}
              className="absolute right-2 p-3 bg-black/50 text-white border border-white/20 hover:bg-white hover:text-black transition-colors z-10"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Lightbox Footer Technical EXIF Parameters */}
          <div className="bg-[#111111] p-4 border-t border-white/20 text-white grid grid-cols-1 md:grid-cols-12 gap-4 font-mono text-xs">
            <div className="md:col-span-6 space-y-1">
              <h3 className="text-base font-bold font-sans">{filteredPhotos[activePhotoIdx].title}</h3>
              <p className="text-xs text-[#AAAAAA] font-sans">{filteredPhotos[activePhotoIdx].description}</p>
            </div>
            <div className="md:col-span-6 grid grid-cols-2 sm:grid-cols-4 gap-2 text-[10px] text-[#CCCCCC] bg-[#1A1A1A] p-3 border border-white/10">
              <div>
                <span className="block text-[#777777] uppercase">Camera</span>
                <span>{filteredPhotos[activePhotoIdx].camera}</span>
              </div>
              <div>
                <span className="block text-[#777777] uppercase">Focal Length</span>
                <span>{filteredPhotos[activePhotoIdx].focalLength}</span>
              </div>
              <div>
                <span className="block text-[#777777] uppercase">Aperture</span>
                <span>{filteredPhotos[activePhotoIdx].aperture}</span>
              </div>
              <div>
                <span className="block text-[#777777] uppercase">ISO</span>
                <span>{filteredPhotos[activePhotoIdx].iso}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
