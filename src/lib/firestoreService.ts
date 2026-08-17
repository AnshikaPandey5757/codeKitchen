import { 
  collection, 
  doc, 
  setDoc, 
  getDocs, 
  getDoc, 
  deleteDoc, 
  query, 
  orderBy, 
  serverTimestamp 
} from 'firebase/firestore';
import { db } from './firebase';
import { PitchDraft, GeneratedPitchData } from '@/types/pitch';

const LOCAL_STORAGE_KEY = 'pitchcraft_drafts_v1';

export async function saveDraftToFirestore(
  userId: string, 
  pitchData: GeneratedPitchData, 
  rawIdea: string, 
  draftId?: string
): Promise<PitchDraft> {
  const now = new Date().toISOString();
  const id = draftId || `draft_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  
  const draftObj: PitchDraft = {
    id,
    userId: userId || 'guest_user',
    title: pitchData.title || 'Untitled Startup Pitch',
    rawIdea,
    pitchData,
    createdAt: now,
    updatedAt: now,
    tags: [pitchData.tagline?.split(' ')[0] || 'Startup', 'AI Generated']
  };

  // 1. Local Storage Fallback (Always immediate)
  try {
    const existingRaw = localStorage.getItem(LOCAL_STORAGE_KEY);
    let list: PitchDraft[] = existingRaw ? JSON.parse(existingRaw) : [];
    const index = list.findIndex(d => d.id === id);
    if (index >= 0) {
      draftObj.createdAt = list[index].createdAt;
      list[index] = draftObj;
    } else {
      list.unshift(draftObj);
    }
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(list));
  } catch (err) {
    console.warn('LocalStorage save warning:', err);
  }

  // 2. Try Firestore if authenticated/configured
  if (userId && userId !== 'guest_user' && db) {
    try {
      const userDraftRef = doc(db, 'users', userId, 'drafts', id);
      await setDoc(userDraftRef, {
        ...draftObj,
        updatedAt: serverTimestamp(),
        createdAt: draftObj.createdAt
      }, { merge: true });
    } catch (firestoreErr) {
      console.warn('Firestore sync note (using local storage fallback):', firestoreErr);
    }
  }

  return draftObj;
}

export async function getUserDrafts(userId: string): Promise<PitchDraft[]> {
  let drafts: PitchDraft[] = [];

  // Try Firestore
  if (userId && userId !== 'guest_user' && db) {
    try {
      const draftsRef = collection(db, 'users', userId, 'drafts');
      const q = query(draftsRef, orderBy('updatedAt', 'desc'));
      const snapshot = await getDocs(q);
      snapshot.forEach((d) => {
        const data = d.data();
        drafts.push({
          id: d.id,
          userId: data.userId || userId,
          title: data.title || 'Untitled Pitch',
          rawIdea: data.rawIdea || '',
          pitchData: data.pitchData,
          createdAt: data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : data.createdAt || new Date().toISOString(),
          updatedAt: data.updatedAt?.toDate ? data.updatedAt.toDate().toISOString() : data.updatedAt || new Date().toISOString(),
          tags: data.tags || [],
          isFavorite: data.isFavorite || false
        });
      });
      if (drafts.length > 0) return drafts;
    } catch (e) {
      console.warn('Firestore fetch note, falling back to localStorage:', e);
    }
  }

  // Fallback to Local Storage
  try {
    const existingRaw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (existingRaw) {
      const allDrafts: PitchDraft[] = JSON.parse(existingRaw);
      return allDrafts.filter(d => !userId || userId === 'guest_user' || d.userId === userId || d.userId === 'guest_user');
    }
  } catch (err) {
    console.error('LocalStorage fetch error:', err);
  }

  return [];
}

export async function deleteDraft(userId: string, draftId: string): Promise<void> {
  // Local storage
  try {
    const existingRaw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (existingRaw) {
      let list: PitchDraft[] = JSON.parse(existingRaw);
      list = list.filter(d => d.id !== draftId);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(list));
    }
  } catch (e) {
    console.warn(e);
  }

  // Firestore
  if (userId && userId !== 'guest_user' && db) {
    try {
      const userDraftRef = doc(db, 'users', userId, 'drafts', draftId);
      await deleteDoc(userDraftRef);
    } catch (e) {
      console.warn('Firestore delete warning:', e);
    }
  }
}
