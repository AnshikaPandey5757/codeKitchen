'use client';

import React, { useState } from 'react';
import { PitchDraft } from '@/types/pitch';
import { X, Search, Trash2, Copy, Calendar, FolderKanban, ArrowRight, Sparkles } from 'lucide-react';

interface DraftsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  drafts: PitchDraft[];
  onSelectDraft: (draft: PitchDraft) => void;
  onDeleteDraft: (draftId: string) => void;
  onNewPitch: () => void;
}

export default function DraftsDrawer({
  isOpen,
  onClose,
  drafts,
  onSelectDraft,
  onDeleteDraft,
  onNewPitch
}: DraftsDrawerProps) {
  const [searchTerm, setSearchTerm] = useState('');

  if (!isOpen) return null;

  const filteredDrafts = drafts.filter((d) =>
    d.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.rawIdea.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/80 backdrop-blur-md">
      <div className="w-full max-w-md bg-slate-900 border-l border-slate-800 p-6 flex flex-col justify-between shadow-2xl h-full overflow-y-auto">
        
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2">
              <FolderKanban className="h-5 w-5 text-indigo-400" />
              <h3 className="text-lg font-bold text-white font-sans">
                My Saved Pitch Drafts ({drafts.length})
              </h3>
            </div>
            <button
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search drafts by startup title or idea..."
              className="w-full rounded-xl bg-slate-950 border border-slate-800 pl-9 pr-4 py-2.5 text-xs text-white placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          {/* Draft List */}
          <div className="space-y-3">
            {filteredDrafts.length === 0 ? (
              <div className="text-center py-10 text-slate-500 text-xs">
                No drafts found matching your search.
              </div>
            ) : (
              filteredDrafts.map((draft) => (
                <div
                  key={draft.id}
                  className="group relative rounded-xl bg-slate-950 border border-slate-800 hover:border-indigo-500/40 p-4 transition space-y-2"
                >
                  <div className="flex items-start justify-between">
                    <h4 
                      onClick={() => { onSelectDraft(draft); onClose(); }}
                      className="text-sm font-bold text-slate-200 group-hover:text-indigo-300 cursor-pointer line-clamp-1"
                    >
                      {draft.title}
                    </h4>
                    
                    <button
                      onClick={() => onDeleteDraft(draft.id)}
                      className="text-slate-600 hover:text-rose-400 transition"
                      title="Delete Draft"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <p className="text-xs text-slate-400 line-clamp-2">
                    {draft.rawIdea}
                  </p>

                  <div className="flex items-center justify-between pt-2 text-[10px] text-slate-500 font-mono">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(draft.updatedAt).toLocaleDateString()}
                    </span>

                    <button
                      onClick={() => { onSelectDraft(draft); onClose(); }}
                      className="flex items-center gap-1 text-indigo-400 hover:underline font-semibold"
                    >
                      <span>Open Deck</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="pt-6 border-t border-slate-800">
          <button
            onClick={() => { onNewPitch(); onClose(); }}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 py-3 text-xs font-semibold text-white transition shadow-lg shadow-indigo-600/20"
          >
            <Sparkles className="h-4 w-4 text-amber-400" />
            <span>Create New Pitch</span>
          </button>
        </div>

      </div>
    </div>
  );
}
