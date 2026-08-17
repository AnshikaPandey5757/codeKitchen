'use client';

import React, { useState } from 'react';
import { InvestorReadinessAnalysis, GeneratedPitchData } from '@/types/pitch';
import { 
  Stethoscope, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  TrendingUp, 
  ArrowUpRight, 
  ShieldCheck,
  RefreshCw,
  Award
} from 'lucide-react';

interface PitchDoctorProps {
  pitchData: GeneratedPitchData;
  analysis: InvestorReadinessAnalysis | null;
  onAnalyze: () => void;
  isAnalyzing: boolean;
  onApplyImprovement?: (improvedData: Partial<GeneratedPitchData>) => void;
}

export default function PitchDoctor({
  pitchData,
  analysis,
  onAnalyze,
  isAnalyzing,
  onApplyImprovement
}: PitchDoctorProps) {
  if (!analysis) {
    return (
      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 mb-4">
          <Stethoscope className="h-7 w-7" />
        </div>
        <h3 className="text-xl font-bold text-white font-sans">
          Pitch Doctor AI Investor Evaluator
        </h3>
        <p className="mt-2 text-sm text-slate-400 max-w-md mx-auto">
          Get an instant Y-Combinator style audit of your pitch deck. Analyze market urgency, moat strength, unit economics clarity, and narrative flow.
        </p>
        <button
          onClick={onAnalyze}
          disabled={isAnalyzing}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600 hover:from-indigo-500 hover:to-violet-500 disabled:opacity-50 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition"
        >
          {isAnalyzing ? (
            <>
              <RefreshCw className="h-4 w-4 animate-spin" />
              <span>Analyzing Pitch Conviction...</span>
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4 text-amber-400" />
              <span>Evaluate Investor Readiness (0–100)</span>
            </>
          )}
        </button>
      </div>
    );
  }

  const scoreColor = analysis.overallScore >= 85 ? 'text-emerald-400' : analysis.overallScore >= 75 ? 'text-indigo-400' : 'text-amber-400';
  const scoreBorder = analysis.overallScore >= 85 ? 'border-emerald-500/40 bg-emerald-500/10' : 'border-indigo-500/40 bg-indigo-500/10';

  return (
    <div className="space-y-6">
      
      {/* Top Score Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 rounded-2xl bg-slate-900 border border-slate-800 p-6">
        
        {/* Score Radial */}
        <div className="flex flex-col items-center justify-center p-4 border-b md:border-b-0 md:border-r border-slate-800">
          <div className={`relative flex h-28 w-28 items-center justify-center rounded-full border-4 ${scoreBorder} shadow-xl`}>
            <div className="text-center">
              <span className={`text-4xl font-black ${scoreColor}`}>
                {analysis.overallScore}
              </span>
              <span className="block text-[10px] uppercase font-bold text-slate-500">
                / 100
              </span>
            </div>
          </div>
          <span className={`mt-3 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${scoreBorder} ${scoreColor}`}>
            <Award className="h-3.5 w-3.5" />
            {analysis.verdict}
          </span>
        </div>

        {/* Executive Summary */}
        <div className="md:col-span-2 flex flex-col justify-center space-y-3">
          <div className="flex items-center gap-2">
            <Stethoscope className="h-5 w-5 text-indigo-400" />
            <h3 className="text-lg font-bold text-white font-sans">
              Pitch Doctor Assessment
            </h3>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            {analysis.summary}
          </p>
          <div className="pt-2 flex items-center gap-3">
            <button
              onClick={onAnalyze}
              disabled={isAnalyzing}
              className="flex items-center gap-1.5 rounded-lg bg-slate-800 px-3.5 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-700 transition"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isAnalyzing ? 'animate-spin' : ''}`} />
              <span>Re-Evaluate</span>
            </button>
          </div>
        </div>

      </div>

      {/* Category Breakdown */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
          5 Core Investor Metric Breakdown
        </h4>

        <div className="space-y-4">
          {analysis.categories?.map((cat, idx) => (
            <div key={idx} className="rounded-xl bg-slate-950/80 border border-slate-800/80 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-200">
                  {cat.name}
                </span>
                <span className="text-xs font-mono font-bold text-indigo-400">
                  {cat.score}%
                </span>
              </div>
              
              {/* Progress Bar */}
              <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                <div 
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all duration-500"
                  style={{ width: `${cat.score}%` }}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs text-slate-400">
                <p>💡 <span className="text-slate-300">{cat.feedback}</span></p>
                <p className="text-emerald-400/90 font-medium">🎯 Tip: {cat.improvementTip}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Strengths & Gaps */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        
        {/* Strengths */}
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-3">
          <div className="flex items-center gap-2 text-emerald-400 text-sm font-bold">
            <CheckCircle2 className="h-4 w-4" />
            <span>Key Strengths</span>
          </div>
          <ul className="space-y-2 text-xs text-slate-300">
            {analysis.keyStrengths?.map((s, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-emerald-400 font-bold">•</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Action Plan */}
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-3">
          <div className="flex items-center gap-2 text-amber-400 text-sm font-bold">
            <AlertTriangle className="h-4 w-4" />
            <span>Actionable Gaps & Fixes</span>
          </div>
          <ul className="space-y-2 text-xs text-slate-300">
            {analysis.criticalGaps?.map((g, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-amber-400 font-bold">•</span>
                <span>{g}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>

    </div>
  );
}
