'use client';

import React, { useState } from 'react';
import { PitchSection } from '@/types/pitch';
import { X, Sparkles, Wand2, RefreshCw, Check } from 'lucide-react';

interface SectionEditorModalProps {
  isOpen: boolean;
  section: PitchSection | null;
  onClose: () => void;
  onSave: (updatedSection: PitchSection) => void;
  onRefineWithAI: (sectionKey: string, currentContent: string, instruction: string) => Promise<{ content: string; bulletPoints: string[]; keyMetric?: string }>;
}

const QUICK_PROMPTS = [
  '⚡ Make it punchier & concise',
  '💼 Focus on B2B Enterprise SaaS',
  '📊 Add quantitative market stats',
  '🚀 Emphasize 10x competitive moat',
  '🎯 Tailor for Y-Combinator application'
];

export default function SectionEditorModal({
  isOpen,
  section,
  onClose,
  onSave,
  onRefineWithAI
}: SectionEditorModalProps) {
  const [content, setContent] = useState(section?.content || '');
  const [bulletPoints, setBulletPoints] = useState<string[]>(section?.bulletPoints || []);
  const [keyMetric, setKeyMetric] = useState(section?.keyMetric || '');
  const [aiInstruction, setAiInstruction] = useState('');
  const [isRefining, setIsRefining] = useState(false);

  React.useEffect(() => {
    if (section) {
      setContent(section.content);
      setBulletPoints(section.bulletPoints || []);
      setKeyMetric(section.keyMetric || '');
    }
  }, [section]);

  if (!isOpen || !section) return null;

  const handleAIRefine = async (instructionToUse: string) => {
    if (!instructionToUse.trim() || isRefining) return;
    setIsRefining(true);
    try {
      const result = await onRefineWithAI(section.key, content, instructionToUse);
      if (result) {
        setContent(result.content);
        if (result.bulletPoints) setBulletPoints(result.bulletPoints);
        if (result.keyMetric) setKeyMetric(result.keyMetric);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsRefining(false);
      setAiInstruction('');
    }
  };

  const handleSave = () => {
    onSave({
      ...section,
      content,
      bulletPoints,
      keyMetric
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-2xl rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <Wand2 className="h-5 w-5 text-indigo-400" />
            <h3 className="text-lg font-bold text-white font-sans">
              Edit Section: {section.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* AI Quick Tuning Chips */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Refine Section with Gemini AI Prompt Chips:
          </label>
          <div className="flex flex-wrap gap-2">
            {QUICK_PROMPTS.map((prompt, idx) => (
              <button
                key={idx}
                type="button"
                disabled={isRefining}
                onClick={() => handleAIRefine(prompt)}
                className="rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/20 px-3 py-1.5 text-xs font-medium text-indigo-300 transition"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        {/* Custom AI Instruction Bar */}
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={aiInstruction}
            onChange={(e) => setAiInstruction(e.target.value)}
            placeholder="Or type custom instruction (e.g. 'Make it sound more urgent')..."
            className="flex-1 rounded-xl bg-slate-950 border border-slate-800 px-4 py-2.5 text-xs text-white placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"
          />
          <button
            onClick={() => handleAIRefine(aiInstruction)}
            disabled={isRefining || !aiInstruction.trim()}
            className="flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 px-4 py-2.5 text-xs font-semibold text-white transition"
          >
            {isRefining ? <RefreshCw className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
            <span>Refine</span>
          </button>
        </div>

        {/* Main Content Area */}
        <div className="space-y-4 pt-2">
          <div>
            <label className="text-xs font-semibold text-slate-400 block mb-1">
              Section Body Content:
            </label>
            <textarea
              rows={5}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full rounded-xl bg-slate-950 border border-slate-800 p-3.5 text-xs sm:text-sm text-slate-200 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-400 block mb-1">
              Key Metric Highlight (Optional):
            </label>
            <input
              type="text"
              value={keyMetric}
              onChange={(e) => setKeyMetric(e.target.value)}
              className="w-full rounded-xl bg-slate-950 border border-slate-800 p-2.5 text-xs text-slate-200 focus:border-indigo-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 border-t border-slate-800 pt-4">
          <button
            onClick={onClose}
            className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-400 hover:bg-slate-800 hover:text-white transition"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-emerald-600 hover:from-indigo-500 hover:to-emerald-500 px-5 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-600/20 transition"
          >
            <Check className="h-4 w-4" />
            <span>Save Section Changes</span>
          </button>
        </div>

      </div>
    </div>
  );
}
