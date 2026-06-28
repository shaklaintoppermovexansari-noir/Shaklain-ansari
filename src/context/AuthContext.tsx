import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut, 
  updateProfile,
  User as FirebaseUser 
} from 'firebase/auth';
import { auth, db } from '../lib/firebase';
import { 
  syncUserProfile, 
  getUserPurchasedNotes, 
  recordPurchase 
} from '../lib/firebase-utils';
import { doc, getDoc } from 'firebase/firestore';

interface UserProfile {
  email: string;
  displayName: string;
  pfClass: string;
}

interface AuthContextType {
  user: FirebaseUser | null;
  userProfile: UserProfile | null;
  loading: boolean;
  authModalOpen: boolean;
  authModalMessage: string;
  setAuthModalOpen: (open: boolean) => void;
  triggerAuthAction: (onSuccess: () => void, message?: string) => void;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (email: string, password: string, name: string, pfClass: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  buyNote: (noteId: string, noteTitle: string) => Promise<boolean>;
  purchasedNoteIds: string[];
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  
  // Auth redirection trigger states
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMessage, setAuthModalMessage] = useState("");
  const [successCallback, setSuccessCallback] = useState<(() => void) | null>(null);

  // Purchased items states
  const [purchasedNoteIds, setPurchasedNoteIds] = useState<string[]>([]);

  // Monitor auth changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        let profileFetched = false;
        let pNotes: string[] = [];

        // 1. Try Firestore First
        try {
          const docRef = doc(db, 'users', currentUser.uid);
          const docSnap = await getDoc(docRef);
          
          if (docSnap.exists()) {
            setUserProfile(docSnap.data() as UserProfile);
            profileFetched = true;
          } else {
            const defaultProfile = {
              email: currentUser.email || '',
              displayName: currentUser.displayName || 'Scholar',
              pfClass: 'Class 11'
            };
            setUserProfile(defaultProfile);
            profileFetched = true;
            try {
              await syncUserProfile(currentUser.uid, defaultProfile.email, defaultProfile.displayName, defaultProfile.pfClass);
            } catch (syncErr) {
              console.warn("Firestore profile sync failed, using sandbox fallback:", syncErr);
            }
          }

          // Fetch purchased notes
          try {
            const noteIds = await getUserPurchasedNotes(currentUser.uid);
            if (noteIds && Array.isArray(noteIds)) {
              pNotes = noteIds;
            }
          } catch (notesErr) {
            console.warn("Firestore purchase fetching restricted, reading locally:", notesErr);
          }
        } catch (e) {
          console.warn("Firestore database offline or permission restricted. Accessing local sandbox profile.", e);
        }

        // 2. Local Fallback if Firestore fails or is empty
        if (!profileFetched) {
          const localProfileKey = `profile_${currentUser.uid}`;
          const cachedProfile = localStorage.getItem(localProfileKey);
          if (cachedProfile) {
            setUserProfile(JSON.parse(cachedProfile));
          } else {
            const defaultProfile = {
              email: currentUser.email || '',
              displayName: currentUser.displayName || 'Scholar',
              pfClass: 'Class 11'
            };
            setUserProfile(defaultProfile);
            localStorage.setItem(localProfileKey, JSON.stringify(defaultProfile));
          }
        }

        const localPurchasedKey = `purchased_${currentUser.uid}`;
        const cachedPurchased = localStorage.getItem(localPurchasedKey);
        if (cachedPurchased) {
          const localNotes = JSON.parse(cachedPurchased);
          const merged = Array.from(new Set([...pNotes, ...localNotes]));
          setPurchasedNoteIds(merged);
        } else {
          setPurchasedNoteIds(pNotes);
          localStorage.setItem(localPurchasedKey, JSON.stringify(pNotes));
        }
      } else {
        setUserProfile(null);
        setPurchasedNoteIds([]);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const triggerAuthAction = (onSuccess: () => void, message: string = "Sign in to compile your academic profile.") => {
    if (user) {
      onSuccess();
    } else {
      setSuccessCallback(() => onSuccess);
      setAuthModalMessage(message);
      setAuthModalOpen(true);
    }
  };

  // Run callback if auth completes successfully
  useEffect(() => {
    if (user && successCallback) {
      successCallback();
      setSuccessCallback(null);
      setAuthModalOpen(false);
    }
  }, [user, successCallback]);

  const signInWithEmail = async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email, password);
  };

  const signUpWithEmail = async (email: string, password: string, name: string, pfClass: string) => {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(cred.user, { displayName: name });
    try {
      await syncUserProfile(cred.user.uid, email, name, pfClass);
    } catch {}
    setUserProfile({ email, displayName: name, pfClass });
  };

  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    const cred = await signInWithPopup(auth, provider);
    
    // Check profile
    try {
      const docRef = doc(db, 'users', cred.user.uid);
      const docSnap = await getDoc(docRef);
      if (!docSnap.exists()) {
        const gProfile = {
          email: cred.user.email || '',
          displayName: cred.user.displayName || 'Scholar',
          pfClass: 'Class 11'
        };
        try {
          await syncUserProfile(cred.user.uid, gProfile.email, gProfile.displayName, gProfile.pfClass);
        } catch {}
        setUserProfile(gProfile);
      } else {
        setUserProfile(docSnap.data() as UserProfile);
      }
    } catch {
      // Local fallback for Google user
      setUserProfile({
        email: cred.user.email || '',
        displayName: cred.user.displayName || 'Scholar',
        pfClass: 'Class 11'
      });
    }
  };

  const signOutUser = async () => {
    await signOut(auth);
    setUser(null);
    setUserProfile(null);
    setPurchasedNoteIds([]);
  };

  const buyNote = async (noteId: string, noteTitle: string) => {
    if (!user) return false;
    
    const localPurchasedKey = `purchased_${user.uid}`;
    let prevPurchases: string[] = [];
    try {
      const cached = localStorage.getItem(localPurchasedKey);
      if (cached) prevPurchases = JSON.parse(cached);
    } catch {}
    
    const updated = Array.from(new Set([...prevPurchases, noteId]));
    localStorage.setItem(localPurchasedKey, JSON.stringify(updated));
    setPurchasedNoteIds(updated);

    try {
      await recordPurchase(user.uid, noteId, noteTitle);
    } catch (e) {
      console.warn("Firestore purchase entry failed. Purchase saved in offline sandbox local storage.", e);
    }
    return true;
  };

  return (
    <AuthContext.Provider value={{
      user,
      userProfile,
      loading,
      authModalOpen,
      authModalMessage,
      setAuthModalOpen,
      triggerAuthAction,
      signInWithEmail,
      signUpWithEmail,
      signInWithGoogle,
      signOutUser,
      buyNote,
      purchasedNoteIds
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
