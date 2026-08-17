'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { 
  PitchDraft, 
  GeneratedPitchData, 
  UserProfile, 
  InvestorReadinessAnalysis, 
  SpeechScript 
} from '@/types/pitch';
import { saveDraftToFirestore, getUserDrafts, deleteDraft } from '@/lib/firestoreService';
import Navbar from '@/components/Navbar';
import IdeaInputForm from '@/components/IdeaInputForm';
import PitchEditor from '@/components/PitchEditor';
import DraftsDrawer from '@/components/DraftsDrawer';
import AuthModal from '@/components/AuthModal';
import ExportModal from '@/components/ExportModal';

export default function Home() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [rawIdea, setRawIdea] = useState<string>('');
  const [activePitchData, setActivePitchData] = useState<GeneratedPitchData | null>(null);
  const [activeDraftId, setActiveDraftId] = useState<string | undefined>(undefined);
  const [drafts, setDrafts] = useState<PitchDraft[]>([]);
  
  // UI states
  const [isGenerating, setIsGenerating] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'unsaved'>('saved');
  const [isDraftsOpen, setIsDraftsOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);

  // AI Feature states
  const [analysis, setAnalysis] = useState<InvestorReadinessAnalysis | null>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [speechScript, setSpeechScript] = useState<SpeechScript | null>(null);
  const [isGeneratingScript, setIsGeneratingScript] = useState(false);

  // Listen to Auth State
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      if (fbUser) {
        const uProfile: UserProfile = {
          uid: fbUser.uid,
          email: fbUser.email,
          displayName: fbUser.displayName,
          photoURL: fbUser.photoURL,
          isAnonymous: fbUser.isAnonymous
        };
        setUser(uProfile);
        loadDrafts(fbUser.uid);
      } else {
        // Fallback to guest mode
        const guestUser: UserProfile = {
          uid: 'guest_user',
          email: null,
          displayName: 'Guest Founder',
          photoURL: null,
          isAnonymous: true
        };
        setUser(guestUser);
        loadDrafts('guest_user');
      }
    });

    return () => unsubscribe();
  }, []);

  const loadDrafts = async (userId: string) => {
    try {
      const userDrafts = await getUserDrafts(userId);
      setDrafts(userDrafts);
    } catch (e) {
      console.warn('Failed to load drafts:', e);
    }
  };

  // Generate Pitch from Raw Idea
  const handleGeneratePitch = async (idea: string) => {
    setIsGenerating(true);
    setRawIdea(idea);
    setAnalysis(null);
    setSpeechScript(null);
    try {
      const res = await fetch('/api/generate-pitch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rawIdea: idea })
      });
      const data = await res.json();
      if (data.success && data.pitchData) {
        setActivePitchData(data.pitchData);
        // Save new draft
        if (user) {
          setSaveStatus('saving');
          const saved = await saveDraftToFirestore(user.uid, data.pitchData, idea);
          setActiveDraftId(saved.id);
          setSaveStatus('saved');
          loadDrafts(user.uid);
        }
      }
    } catch (err) {
      console.error('Error generating pitch:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  // Update pitch data & auto-save
  const handleUpdatePitchData = useCallback(async (newData: GeneratedPitchData) => {
    setActivePitchData(newData);
    setSaveStatus('saving');
    if (user && rawIdea) {
      try {
        const saved = await saveDraftToFirestore(user.uid, newData, rawIdea, activeDraftId);
        setActiveDraftId(saved.id);
        setSaveStatus('saved');
        loadDrafts(user.uid);
      } catch (e) {
        console.warn('Save draft failed:', e);
      }
    }
  }, [user, rawIdea, activeDraftId]);

  // Refine single section
  const handleRefineSection = async (sectionKey: string, currentContent: string, instruction: string) => {
    try {
      const res = await fetch('/api/refine-section', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sectionKey, currentContent, instruction })
      });
      const data = await res.json();
      return data.updated;
    } catch (e) {
      console.error(e);
      return null;
    }
  };

  // Evaluate Pitch Doctor
  const handleEvaluatePitch = async () => {
    if (!activePitchData) return;
    setIsEvaluating(true);
    try {
      const res = await fetch('/api/evaluate-pitch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pitchData: activePitchData })
      });
      const data = await res.json();
      if (data.success && data.evaluation) {
        setAnalysis(data.evaluation);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsEvaluating(false);
    }
  };

  // Generate Speech Script
  const handleGenerateScript = async () => {
    if (!activePitchData) return;
    setIsGeneratingScript(true);
    try {
      const res = await fetch('/api/generate-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pitchData: activePitchData })
      });
      const data = await res.json();
      if (data.success && data.script) {
        setSpeechScript(data.script);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsGeneratingScript(false);
    }
  };

  const handleSelectDraft = (draft: PitchDraft) => {
    setRawIdea(draft.rawIdea);
    setActivePitchData(draft.pitchData);
    setActiveDraftId(draft.id);
    setAnalysis(draft.pitchData.scoreAnalysis || null);
    setSpeechScript(draft.pitchData.speechScript || null);
  };

  const handleDeleteDraft = async (draftId: string) => {
    if (user) {
      await deleteDraft(user.uid, draftId);
      loadDrafts(user.uid);
      if (activeDraftId === draftId) {
        setActivePitchData(null);
        setActiveDraftId(undefined);
      }
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (e) {
      console.warn(e);
    }
    setUser({
      uid: 'guest_user',
      email: null,
      displayName: 'Guest Founder',
      photoURL: null,
      isAnonymous: true
    });
    loadDrafts('guest_user');
  };

  const handleNewPitch = () => {
    setActivePitchData(null);
    setActiveDraftId(undefined);
    setRawIdea('');
    setAnalysis(null);
    setSpeechScript(null);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 selection:bg-indigo-500 selection:text-white font-sans">
      
      {/* Top Navbar */}
      <Navbar
        user={user}
        draftsCount={drafts.length}
        onOpenDrafts={() => setIsDraftsOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        onSignOut={handleSignOut}
        onNewPitch={handleNewPitch}
      />

      {/* Main Container */}
      {!activePitchData ? (
        <IdeaInputForm
          onGenerate={handleGeneratePitch}
          isLoading={isGenerating}
        />
      ) : (
        <PitchEditor
          pitchData={activePitchData}
          rawIdea={rawIdea}
          onUpdatePitchData={handleUpdatePitchData}
          onOpenExportModal={() => setIsExportOpen(true)}
          saveStatus={saveStatus}
          analysis={analysis}
          onEvaluatePitch={handleEvaluatePitch}
          isEvaluating={isEvaluating}
          script={speechScript}
          onGenerateScript={handleGenerateScript}
          isGeneratingScript={isGeneratingScript}
          onRefineSection={handleRefineSection}
        />
      )}

      {/* Auxiliary Modals & Drawers */}
      <DraftsDrawer
        isOpen={isDraftsOpen}
        onClose={() => setIsDraftsOpen(false)}
        drafts={drafts}
        onSelectDraft={handleSelectDraft}
        onDeleteDraft={handleDeleteDraft}
        onNewPitch={handleNewPitch}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onSuccess={(loggedUser) => {
          setUser(loggedUser);
          loadDrafts(loggedUser.uid);
        }}
      />

      {activePitchData && (
        <ExportModal
          isOpen={isExportOpen}
          onClose={() => setIsExportOpen(false)}
          pitchData={activePitchData}
        />
      )}

    </main>
  );
}
