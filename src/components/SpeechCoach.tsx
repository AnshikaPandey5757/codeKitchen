'use client';

import React, { useState } from 'react';
import { SpeechScript, GeneratedPitchData } from '@/types/pitch';
import { Mic, Clock, Copy, Check, Sparkles, RefreshCw, Play, Pause } from 'lucide-react';

interface SpeechCoachProps {
  pitchData: GeneratedPitchData;
  script: SpeechScript | null;
  onGenerateScript: () => void;
  isGenerating: boolean;
}

export default function SpeechCoach({
  pitchData,
  script,
  onGenerateScript,
  isGenerating
}: SpeechCoachProps) {
  const [activeTab, setActiveTab] = useState<'30s' | '60s' | '3min'>('60s');
  const [copied, setCopied] = useState(false);

  if (!script) {
    return (
      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10 border border-violet-500/20 text-violet-400 mb-4">
          <Mic className="h-7 w-7" />
        </div>
        <h3 className="text-xl font-bold text-white font-sans">
          Elevator Pitch & Speech Script Coach
        </h3>
        <p className="mt-2 text-sm text-slate-400 max-w-md mx-auto">
          Generates 30-second, 60-second, and 3-minute talking scripts tailored for live founder pitching, demo days, and elevator conversations.
        </p>
        <button
          onClick={onGenerateScript}
          disabled={isGenerating}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 disabled:opacity-50 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 transition"
        >
          {isGenerating ? (
            <>
              <RefreshCw className="h-4 w-4 animate-spin" />
              <span>Generating Spoken Scripts...</span>
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4 text-amber-400" />
              <span>Generate Pitch Speech Scripts</span>
            </>
          )}
        </button>
      </div>
    );
  }

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* Script Duration Selector */}
      <div className="flex items-center justify-between gap-4 rounded-2xl bg-slate-900 border border-slate-800 p-3">
        <div className="flex items-center gap-2">
          <Mic className="h-5 w-5 text-violet-400 ml-2" />
          <span className="text-sm font-bold text-white font-sans">Speech Teleprompter</span>
        </div>

        <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveTab('30s')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${activeTab === '30s' ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-white'}`}
          >
            ⚡ 30s Elevator Hook
          </button>
          <button
            onClick={() => setActiveTab('60s')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${activeTab === '60s' ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-white'}`}
          >
            ⏱️ 60s Speed Pitch
          </button>
          <button
            onClick={() => setActiveTab('3min')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition ${activeTab === '3min' ? 'bg-violet-600 text-white' : 'text-slate-400 hover:text-white'}`}
          >
            🎙️ 3min Full Pitch
          </button>
        </div>
      </div>

      {/* Script Teleprompter Card */}
      {activeTab === '30s' && (
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h4 className="text-base font-bold text-white">
                {script.duration30s.title}
              </h4>
              <p className="text-xs text-slate-400">
                {script.duration30s.wordCount} words • ~30 seconds spoken pace
              </p>
            </div>
            <button
              onClick={() => handleCopy(script.duration30s.script)}
              className="flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-slate-700 transition"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Script'}</span>
            </button>
          </div>

          <div className="rounded-xl bg-slate-950 p-6 border border-slate-800 text-base text-slate-200 leading-relaxed font-sans font-medium">
            "{script.duration30s.script}"
          </div>

          <div className="rounded-lg bg-violet-500/10 border border-violet-500/20 p-3 text-xs text-violet-300">
            <strong>Key Delivery Hook:</strong> "{script.duration30s.keyHook}"
          </div>
        </div>
      )}

      {activeTab === '60s' && (
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h4 className="text-base font-bold text-white">
                {script.duration60s.title}
              </h4>
              <p className="text-xs text-slate-400">
                {script.duration60s.wordCount} words • ~60 seconds spoken pace
              </p>
            </div>
            <button
              onClick={() => handleCopy(script.duration60s.script)}
              className="flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-slate-700 transition"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Script'}</span>
            </button>
          </div>

          <div className="rounded-xl bg-slate-950 p-6 border border-slate-800 text-base text-slate-200 leading-relaxed font-sans font-medium whitespace-pre-line">
            "{script.duration60s.script}"
          </div>
        </div>
      )}

      {activeTab === '3min' && (
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h4 className="text-base font-bold text-white">
                {script.duration3min.title}
              </h4>
              <p className="text-xs text-slate-400">
                Timed 3-minute pitch outline with pacing markers
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {script.duration3min.sections?.map((sec, i) => (
              <div key={i} className="rounded-xl bg-slate-950 p-4 border border-slate-800 space-y-1">
                <div className="flex items-center justify-between text-xs font-bold text-violet-400">
                  <span>{sec.heading}</span>
                  <span className="font-mono text-slate-500">{sec.timingSeconds}s</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300">
                  {sec.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
