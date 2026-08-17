'use client';

import React from 'react';
import { Sparkles, FolderKanban, User, LogOut, PlusCircle, ShieldCheck } from 'lucide-react';
import { UserProfile } from '@/types/pitch';

interface NavbarProps {
  user: UserProfile | null;
  draftsCount: number;
  onOpenDrafts: () => void;
  onOpenAuth: () => void;
  onSignOut: () => void;
  onNewPitch: () => void;
}

export default function Navbar({
  user,
  draftsCount,
  onOpenDrafts,
  onOpenAuth,
  onSignOut,
  onNewPitch
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={onNewPitch}>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-violet-600 via-indigo-500 to-emerald-400 p-0.5 shadow-lg shadow-indigo-500/20">
            <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-slate-950">
              <Sparkles className="h-5 w-5 text-indigo-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold tracking-tight text-white font-sans">
                Pitch<span className="bg-gradient-to-r from-indigo-400 via-violet-300 to-emerald-400 bg-clip-text text-transparent">Craft</span>
              </span>
              <span className="rounded-full bg-indigo-500/10 px-2 py-0.5 text-[10px] font-semibold text-indigo-400 border border-indigo-500/20">
                Gemini 2.5 AI
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">AI Startup Pitch Deck & Investor Coach</p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          
          {/* New Pitch Button */}
          <button
            onClick={onNewPitch}
            className="flex items-center gap-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 px-3 py-2 text-xs font-medium text-slate-200 border border-slate-700 transition"
          >
            <PlusCircle className="h-4 w-4 text-emerald-400" />
            <span className="hidden sm:inline">New Pitch</span>
          </button>

          {/* Saved Drafts */}
          <button
            onClick={onOpenDrafts}
            className="relative flex items-center gap-2 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700 transition"
          >
            <FolderKanban className="h-4 w-4 text-indigo-400" />
            <span>My Drafts</span>
            {draftsCount > 0 && (
              <span className="ml-1 rounded-full bg-indigo-600 px-1.5 py-0.2 text-[11px] font-bold text-white">
                {draftsCount}
              </span>
            )}
          </button>

          {/* Auth Button */}
          {user && !user.isAnonymous ? (
            <div className="flex items-center gap-2 border-l border-slate-800 pl-3">
              <div className="flex items-center gap-2 rounded-lg bg-slate-900/60 px-3 py-1.5 border border-slate-800">
                <div className="h-6 w-6 rounded-full bg-gradient-to-r from-indigo-500 to-violet-600 flex items-center justify-center text-[10px] font-bold text-white">
                  {user.email ? user.email.charAt(0).toUpperCase() : 'U'}
                </div>
                <span className="text-xs font-medium text-slate-300 max-w-[120px] truncate hidden md:inline">
                  {user.displayName || user.email}
                </span>
                <span title="Firestore Auth Active"><ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /></span>
              </div>
              <button
                onClick={onSignOut}
                title="Sign Out"
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-rose-400 transition"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-600/20 transition"
            >
              <User className="h-4 w-4" />
              <span>Sign In</span>
            </button>
          )}

        </div>
      </div>
    </header>
  );
}
