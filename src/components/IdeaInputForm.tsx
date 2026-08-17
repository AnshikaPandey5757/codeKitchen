'use client';

import React, { useState } from 'react';
import { Sparkles, Zap, Lightbulb, Rocket, ArrowRight, CheckCircle2 } from 'lucide-react';

interface IdeaInputFormProps {
  onGenerate: (rawIdea: string) => void;
  isLoading: boolean;
}

const TEMPLATE_IDEAS = [
  {
    title: '🤖 AI Workflow Agent SaaS',
    idea: 'An autonomous AI agent for finance teams that automatically reconciles multi-currency invoices, detects fraud, and syncs directly with QuickBooks and Xero in real-time.'
  },
  {
    title: '🌿 GreenTech Carbon Credit Exchange',
    idea: 'A transparent blockchain-backed marketplace connecting smallholder eco-farmers directly with corporate buyers to trade verified satellite-tracked carbon offsets with zero middleman fees.'
  },
  {
    title: '🏥 HealthTech AI Diagnostics',
    idea: 'A smartphone camera plugin powered by computer vision that detects early dermatological skin anomalies and connects patients to board-certified specialists in under 15 minutes.'
  },
  {
    title: '💳 Fintech Instant B2B Micro-Loans',
    idea: 'An instant credit scoring platform for Shopify & Stripe sellers that uses real-time inventory and revenue telemetry to issue $5k–$50k growth loans within 60 seconds.'
  }
];

export default function IdeaInputForm({ onGenerate, isLoading }: IdeaInputFormProps) {
  const [ideaText, setIdeaText] = useState('');

  const wordCount = ideaText.trim() ? ideaText.trim().split(/\s+/).length : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ideaText.trim() || isLoading) return;
    onGenerate(ideaText.trim());
  };

  const handleSelectTemplate = (templateIdea: string) => {
    setIdeaText(templateIdea);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:py-16">
      
      {/* Hero Header */}
      <div className="text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 text-xs font-semibold text-indigo-400 mb-6">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Powered by Gemini 2.5 Flash & GCP</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white font-sans leading-tight">
          Turn your raw idea into an <br />
          <span className="bg-gradient-to-r from-indigo-400 via-violet-300 to-emerald-400 bg-clip-text text-transparent">
            Investor-Ready Pitch
          </span> in minutes.
        </h1>

        <p className="mt-4 text-base sm:text-lg text-slate-400 max-w-2xl mx-auto">
          Skip hours of formatting stress. Type a single paragraph — PitchCraft extracts your problem, target audience, value prop, business model, and generates interactive 16:9 slides with investor AI feedback.
        </p>
      </div>

      {/* Main Input Card */}
      <form onSubmit={handleSubmit} className="mt-10 relative group">
        <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500 opacity-20 blur-xl group-hover:opacity-30 transition duration-500" />

        <div className="relative rounded-2xl bg-slate-900 border border-slate-800 p-4 sm:p-6 shadow-2xl">
          
          <div className="flex items-center justify-between mb-3">
            <label htmlFor="rawIdeaInput" className="flex items-center gap-2 text-sm font-semibold text-slate-200">
              <Lightbulb className="h-4 w-4 text-amber-400" />
              <span>Describe your startup idea in free-form text</span>
            </label>
            <span className="text-xs text-slate-500 font-mono">
              {wordCount} words
            </span>
          </div>

          <textarea
            id="rawIdeaInput"
            rows={5}
            value={ideaText}
            onChange={(e) => setIdeaText(e.target.value)}
            disabled={isLoading}
            placeholder="e.g. We are building a mobile platform for independent restaurant owners that uses AI to predict weekly inventory waste and automatically places bulk orders with local farmers at 30% lower prices..."
            className="w-full rounded-xl bg-slate-950/90 border border-slate-800 p-4 text-sm sm:text-base text-slate-100 placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-sans transition"
          />

          {/* Action Footer */}
          <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-slate-800/80">
            <div className="flex items-center gap-4 text-xs text-slate-400">
              <span className="flex items-center gap-1.5 text-slate-400">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> Structured JSON
              </span>
              <span className="flex items-center gap-1.5 text-slate-400">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> Auto-saves to Firestore
              </span>
            </div>

            <button
              type="submit"
              disabled={isLoading || wordCount < 3}
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600 hover:from-indigo-500 hover:to-violet-500 disabled:opacity-50 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 transition transform active:scale-98"
            >
              {isLoading ? (
                <>
                  <div className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  <span>Gemini AI Crafting Pitch...</span>
                </>
              ) : (
                <>
                  <Rocket className="h-4 w-4 text-indigo-200" />
                  <span>Generate Pitch Deck</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      {/* Starter Templates */}
      <div className="mt-10">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-4 text-center sm:text-left">
          Or test with a sample startup idea:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {TEMPLATE_IDEAS.map((tmpl, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSelectTemplate(tmpl.idea)}
              className="text-left p-3.5 rounded-xl bg-slate-900/60 hover:bg-slate-800/80 border border-slate-800 hover:border-indigo-500/40 transition group"
            >
              <h3 className="text-xs font-bold text-indigo-300 group-hover:text-indigo-200 mb-1">
                {tmpl.title}
              </h3>
              <p className="text-xs text-slate-400 line-clamp-2">
                {tmpl.idea}
              </p>
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}
