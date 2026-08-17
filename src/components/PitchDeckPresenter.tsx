'use client';

import React, { useState, useEffect } from 'react';
import { PitchSlide, GeneratedPitchData } from '@/types/pitch';
import { 
  ChevronLeft, 
  ChevronRight, 
  Maximize2, 
  Palette, 
  Volume2, 
  FileText, 
  Sparkles, 
  Clock, 
  Layers,
  ArrowRight,
  TrendingUp,
  Target,
  DollarSign,
  ShieldCheck,
  CheckCircle,
  Users
} from 'lucide-react';

interface PitchDeckPresenterProps {
  pitchData: GeneratedPitchData;
  onEditSlide?: (slideIndex: number) => void;
}

export default function PitchDeckPresenter({ pitchData, onEditSlide }: PitchDeckPresenterProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [theme, setTheme] = useState<'indigo' | 'emerald' | 'slate' | 'cyber'>('indigo');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showSpeakerNotes, setShowSpeakerNotes] = useState(true);

  const slides = pitchData.slides || [];
  const currentSlide = slides[currentIndex] || slides[0];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        setCurrentIndex((prev) => Math.min(slides.length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft') {
        setCurrentIndex((prev) => Math.max(0, prev - 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [slides.length]);

  const themeStyles = {
    indigo: {
      bg: 'bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950/70',
      border: 'border-indigo-500/20',
      accentText: 'text-indigo-400',
      pillBg: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/30',
      highlightBg: 'bg-indigo-900/30 border-indigo-500/40 text-indigo-200'
    },
    emerald: {
      bg: 'bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950/70',
      border: 'border-emerald-500/20',
      accentText: 'text-emerald-400',
      pillBg: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
      highlightBg: 'bg-emerald-900/30 border-emerald-500/40 text-emerald-200'
    },
    slate: {
      bg: 'bg-gradient-to-br from-slate-950 via-slate-900 to-slate-900',
      border: 'border-slate-700/40',
      accentText: 'text-amber-400',
      pillBg: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
      highlightBg: 'bg-slate-800/80 border-slate-600/40 text-slate-200'
    },
    cyber: {
      bg: 'bg-gradient-to-br from-slate-950 via-purple-950/40 to-slate-950',
      border: 'border-purple-500/30',
      accentText: 'text-purple-400',
      pillBg: 'bg-purple-500/10 text-purple-300 border-purple-500/30',
      highlightBg: 'bg-purple-900/30 border-purple-500/40 text-purple-200'
    }
  }[theme];

  return (
    <div className="flex flex-col gap-4">
      
      {/* Slide Presenter Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-900 border border-slate-800 p-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
            Slide {currentIndex + 1} of {slides.length}
          </span>
          <span className="h-4 w-[1px] bg-slate-800" />
          <span className="text-xs text-slate-400 font-mono">
            {currentSlide?.category.toUpperCase()}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Theme Switcher */}
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
            <Palette className="h-3.5 w-3.5 text-slate-400 ml-1.5" />
            <button
              onClick={() => setTheme('indigo')}
              className={`px-2 py-1 text-[11px] font-semibold rounded ${theme === 'indigo' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              Indigo
            </button>
            <button
              onClick={() => setTheme('emerald')}
              className={`px-2 py-1 text-[11px] font-semibold rounded ${theme === 'emerald' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              Emerald
            </button>
            <button
              onClick={() => setTheme('cyber')}
              className={`px-2 py-1 text-[11px] font-semibold rounded ${theme === 'cyber' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              Cyber
            </button>
          </div>

          <button
            onClick={() => setShowSpeakerNotes(!showSpeakerNotes)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${showSpeakerNotes ? 'bg-indigo-600/20 border-indigo-500/40 text-indigo-300' : 'bg-slate-800 border-slate-700 text-slate-400'}`}
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Notes</span>
          </button>
        </div>
      </div>

      {/* Main 16:9 Visual Canvas */}
      <div 
        id="pitch-slide-canvas"
        className={`relative aspect-[16/9] w-full overflow-hidden rounded-2xl ${themeStyles.bg} border ${themeStyles.border} shadow-2xl p-6 sm:p-12 flex flex-col justify-between transition-all duration-300`}
      >
        {/* Slide Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-2 w-8 rounded-full bg-gradient-to-r from-indigo-500 to-emerald-400" />
            <span className="text-xs font-bold tracking-wider text-slate-400 uppercase">
              {pitchData.title}
            </span>
          </div>
          <span className="rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-slate-900/80 border border-slate-800 text-slate-300">
            Slide 0{currentIndex + 1}
          </span>
        </div>

        {/* Slide Main Body Content */}
        <div className="my-auto py-4">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-white font-sans tracking-tight leading-tight">
            {currentSlide?.title}
          </h2>

          <p className={`mt-2 sm:mt-4 text-base sm:text-xl font-medium ${themeStyles.accentText} max-w-3xl`}>
            {currentSlide?.subtitle}
          </p>

          {/* Bullet Points Grid */}
          <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {currentSlide?.bulletPoints?.map((bp, i) => (
              <div 
                key={i} 
                className="flex items-start gap-3 rounded-xl bg-slate-900/60 border border-slate-800/80 p-3 sm:p-4 backdrop-blur-sm"
              >
                <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-indigo-400 text-xs font-bold">
                  ✓
                </div>
                <p className="text-xs sm:text-sm font-medium text-slate-200 leading-relaxed">
                  {bp}
                </p>
              </div>
            ))}
          </div>

          {/* Highlight Badge */}
          {currentSlide?.highlightText && (
            <div className="mt-6 inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold border backdrop-blur-md border-indigo-500/30 bg-indigo-500/10 text-indigo-300">
              <Sparkles className="h-4 w-4 text-amber-400 animate-pulse" />
              <span>{currentSlide.highlightText}</span>
            </div>
          )}
        </div>

        {/* Slide Footer */}
        <div className="flex items-center justify-between text-xs text-slate-500 pt-4 border-t border-slate-800/50">
          <span>PitchCraft Deck Engine</span>
          <span className="font-mono">{pitchData.tagline}</span>
        </div>
      </div>

      {/* Navigation Scrub Bar */}
      <div className="flex items-center justify-between gap-4 rounded-xl bg-slate-900 border border-slate-800 p-3">
        <button
          onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
          disabled={currentIndex === 0}
          className="flex items-center gap-1 rounded-lg bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-700 disabled:opacity-30 transition"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Prev</span>
        </button>

        {/* Slide Thumbnails */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-1">
          {slides.map((s, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2.5 rounded-full transition-all ${idx === currentIndex ? 'w-8 bg-indigo-500' : 'w-2.5 bg-slate-800 hover:bg-slate-700'}`}
              title={`Slide ${idx + 1}: ${s.title}`}
            />
          ))}
        </div>

        <button
          onClick={() => setCurrentIndex((prev) => Math.min(slides.length - 1, prev + 1))}
          disabled={currentIndex === slides.length - 1}
          className="flex items-center gap-1 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500 disabled:opacity-30 transition"
        >
          <span>Next</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Presenter Speaker Notes Drawer */}
      {showSpeakerNotes && currentSlide?.speakerNotes && (
        <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 mb-2">
            <Volume2 className="h-4 w-4" />
            <span>Presenter Teleprompter Notes (Slide {currentIndex + 1})</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-mono bg-slate-950 p-3 rounded-lg border border-slate-800">
            "{currentSlide.speakerNotes}"
          </p>
        </div>
      )}

    </div>
  );
}
