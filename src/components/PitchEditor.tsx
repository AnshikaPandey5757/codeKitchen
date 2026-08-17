'use client';

import React, { useState } from 'react';
import { GeneratedPitchData, PitchSection, InvestorReadinessAnalysis, SpeechScript } from '@/types/pitch';
import PitchDeckPresenter from './PitchDeckPresenter';
import PitchDoctor from './PitchDoctor';
import SpeechCoach from './SpeechCoach';
import SectionEditorModal from './SectionEditorModal';
import { 
  FileText, 
  Presentation, 
  Stethoscope, 
  Mic, 
  Edit3, 
  Download, 
  Share2, 
  Sparkles, 
  CheckCircle2, 
  CloudCheck, 
  AlertCircle,
  Users,
  Target,
  DollarSign,
  TrendingUp,
  Rocket
} from 'lucide-react';

interface PitchEditorProps {
  pitchData: GeneratedPitchData;
  rawIdea: string;
  onUpdatePitchData: (newData: GeneratedPitchData) => void;
  onOpenExportModal: () => void;
  saveStatus: 'saved' | 'saving' | 'unsaved';
  analysis: InvestorReadinessAnalysis | null;
  onEvaluatePitch: () => void;
  isEvaluating: boolean;
  script: SpeechScript | null;
  onGenerateScript: () => void;
  isGeneratingScript: boolean;
  onRefineSection: (sectionKey: string, currentContent: string, instruction: string) => Promise<any>;
}

export default function PitchEditor({
  pitchData,
  rawIdea,
  onUpdatePitchData,
  onOpenExportModal,
  saveStatus,
  analysis,
  onEvaluatePitch,
  isEvaluating,
  script,
  onGenerateScript,
  isGeneratingScript,
  onRefineSection
}: PitchEditorProps) {
  const [activeTab, setActiveTab] = useState<'sections' | 'slides' | 'doctor' | 'speech'>('sections');
  const [editingSection, setEditingSection] = useState<PitchSection | null>(null);

  const handleSaveSection = (updatedSection: PitchSection) => {
    const updatedSections = pitchData.pitchSections.map((sec) =>
      sec.id === updatedSection.id ? updatedSection : sec
    );
    
    // Also sync back to root pitchData attributes if applicable
    const newPitchData: GeneratedPitchData = {
      ...pitchData,
      pitchSections: updatedSections,
      [updatedSection.key]: updatedSection.content
    };

    onUpdatePitchData(newPitchData);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-6">
      
      {/* Pitch Header Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-xl">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-sans tracking-tight">
              {pitchData.title}
            </h2>
            {saveStatus === 'saved' && (
              <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
                <CloudCheck className="h-3.5 w-3.5" /> Auto-saved to Firestore
              </span>
            )}
            {saveStatus === 'saving' && (
              <span className="flex items-center gap-1 text-[11px] font-semibold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-0.5 rounded-full animate-pulse">
                Saving...
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-slate-400 font-medium">
            {pitchData.tagline}
          </p>
        </div>

        {/* Header Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenExportModal}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-indigo-600/20 transition"
          >
            <Download className="h-4 w-4" />
            <span>Export & Share Deck</span>
          </button>
        </div>
      </div>

      {/* Main Navigation Tabs */}
      <div className="flex items-center justify-between overflow-x-auto rounded-2xl bg-slate-900/90 border border-slate-800 p-1.5 backdrop-blur-md">
        <div className="flex items-center gap-1 min-w-max">
          <button
            onClick={() => setActiveTab('sections')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-xl transition ${activeTab === 'sections' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}`}
          >
            <FileText className="h-4 w-4" />
            <span>Structured Sections</span>
          </button>

          <button
            onClick={() => setActiveTab('slides')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-xl transition ${activeTab === 'slides' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}`}
          >
            <Presentation className="h-4 w-4" />
            <span>16:9 Slide Presenter</span>
          </button>

          <button
            onClick={() => setActiveTab('doctor')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-xl transition ${activeTab === 'doctor' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}`}
          >
            <Stethoscope className="h-4 w-4 text-emerald-400" />
            <span>Pitch Doctor AI</span>
            {analysis?.overallScore && (
              <span className="rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-1.5 py-0.2">
                {analysis.overallScore}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('speech')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-xl transition ${activeTab === 'speech' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}`}
          >
            <Mic className="h-4 w-4 text-amber-400" />
            <span>Speech Coach</span>
          </button>
        </div>
      </div>

      {/* Tab Content 1: Structured Pitch Cards */}
      {activeTab === 'sections' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pitchData.pitchSections?.map((section) => (
            <div
              key={section.id}
              className="relative group rounded-2xl bg-slate-900 border border-slate-800 p-6 hover:border-slate-700 transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-base font-bold text-white font-sans flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-indigo-400" />
                    <span>{section.title}</span>
                  </h3>

                  <button
                    onClick={() => setEditingSection(section)}
                    className="flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-indigo-600 hover:text-white transition"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    <span>Inline Edit</span>
                  </button>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans mb-4">
                  {section.content}
                </p>

                {/* Bullet Points */}
                {section.bulletPoints && section.bulletPoints.length > 0 && (
                  <div className="space-y-1.5 mb-4">
                    {section.bulletPoints.map((bp, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-400">
                        <span className="text-indigo-400 font-bold">•</span>
                        <span>{bp}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Metric Pill */}
              {section.keyMetric && (
                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-medium">Key Highlight Stat:</span>
                  <span className="font-bold text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-lg">
                    {section.keyMetric}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Tab Content 2: Slide Presenter */}
      {activeTab === 'slides' && (
        <PitchDeckPresenter pitchData={pitchData} />
      )}

      {/* Tab Content 3: Pitch Doctor */}
      {activeTab === 'doctor' && (
        <PitchDoctor
          pitchData={pitchData}
          analysis={analysis}
          onAnalyze={onEvaluatePitch}
          isAnalyzing={isEvaluating}
        />
      )}

      {/* Tab Content 4: Speech Coach */}
      {activeTab === 'speech' && (
        <SpeechCoach
          pitchData={pitchData}
          script={script}
          onGenerateScript={onGenerateScript}
          isGenerating={isGeneratingScript}
        />
      )}

      {/* Modal for AI inline section modification */}
      <SectionEditorModal
        isOpen={Boolean(editingSection)}
        section={editingSection}
        onClose={() => setEditingSection(null)}
        onSave={handleSaveSection}
        onRefineWithAI={onRefineSection}
      />

    </div>
  );
}
