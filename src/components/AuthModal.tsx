'use client';

import React, { useState } from 'react';
import { auth, googleProvider } from '@/lib/firebase';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signInWithPopup, 
  signInAnonymously 
} from 'firebase/auth';
import { X, Lock, Mail, ShieldCheck, Sparkles, User, Globe } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: any) => void;
}

export default function AuthModal({ isOpen, onClose, onSuccess }: AuthModalProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);
    try {
      let res;
      if (isSignUp) {
        res = await createUserWithEmailAndPassword(auth, email, password);
      } else {
        res = await signInWithEmailAndPassword(auth, email, password);
      }
      onSuccess(res.user);
      onClose();
    } catch (err: any) {
      console.warn('Auth error:', err);
      setErrorMsg(err.message || 'Authentication failed. (Make sure Firebase Auth is configured or use Demo mode)');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMsg('');
    setLoading(true);
    try {
      const res = await signInWithPopup(auth, googleProvider);
      onSuccess(res.user);
      onClose();
    } catch (err: any) {
      console.warn('Google sign-in:', err);
      setErrorMsg('Google Sign-In note: Popup closed or environment unconfigured. Switched to Guest Demo Mode.');
      handleGuestMode();
    } finally {
      setLoading(false);
    }
  };

  const handleGuestMode = () => {
    const mockUser = {
      uid: `demo_user_${Date.now()}`,
      email: 'demo.founder@pitchcraft.ai',
      displayName: 'Demo Founder',
      photoURL: null,
      isAnonymous: false
    };
    onSuccess(mockUser);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-md rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-indigo-400" />
            <h3 className="text-lg font-bold text-white font-sans">
              {isSignUp ? 'Create PitchCraft Account' : 'Sign In to PitchCraft'}
            </h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        {errorMsg && (
          <div className="rounded-xl bg-rose-500/10 border border-rose-500/20 p-3 text-xs text-rose-300">
            {errorMsg}
          </div>
        )}

        {/* Email & Password Form */}
        <form onSubmit={handleEmailAuth} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-400 block mb-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="founder@startup.com"
                className="w-full rounded-xl bg-slate-950 border border-slate-800 pl-9 pr-4 py-2.5 text-xs text-white placeholder:text-slate-600 focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-400 block mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl bg-slate-950 border border-slate-800 pl-9 pr-4 py-2.5 text-xs text-white focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 py-3 text-xs font-semibold text-white shadow-lg shadow-indigo-600/20 transition"
          >
            {loading ? 'Authenticating...' : isSignUp ? 'Create Account' : 'Sign In'}
          </button>
        </form>

        <div className="relative my-4 flex items-center justify-center">
          <span className="w-full border-t border-slate-800" />
          <span className="absolute bg-slate-900 px-3 text-[10px] uppercase font-bold text-slate-500">OR</span>
        </div>

        {/* Google Sign In & Demo Mode */}
        <div className="space-y-2">
          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 py-2.5 text-xs font-semibold text-slate-200 transition"
          >
            <Globe className="h-4 w-4 text-indigo-400" />
            <span>Continue with Google</span>
          </button>

          <button
            type="button"
            onClick={handleGuestMode}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 py-2.5 text-xs font-semibold text-emerald-300 transition"
          >
            <Sparkles className="h-4 w-4 text-emerald-400" />
            <span>Instant Guest Demo Mode (No Login Required)</span>
          </button>
        </div>

        <div className="text-center pt-2">
          <button
            type="button"
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-xs text-slate-400 hover:text-indigo-400 underline font-medium"
          >
            {isSignUp ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
          </button>
        </div>

      </div>
    </div>
  );
}
