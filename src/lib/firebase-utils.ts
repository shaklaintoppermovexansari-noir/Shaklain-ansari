import { 
  doc, 
  setDoc, 
  getDoc, 
  collection, 
  getDocs, 
  serverTimestamp 
} from 'firebase/firestore';
import { db, auth } from './firebase';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid || null,
      email: auth.currentUser?.email || null,
      emailVerified: auth.currentUser?.emailVerified || null,
      isAnonymous: auth.currentUser?.isAnonymous || null,
      tenantId: auth.currentUser?.tenantId || null,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error Payload: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function syncUserProfile(userId: string, email: string, displayName: string, pfClass: string = "Class 11") {
  const path = `users/${userId}`;
  try {
    await setDoc(doc(db, 'users', userId), {
      email,
      displayName,
      pfClass,
      updatedAt: serverTimestamp()
    }, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function recordPurchase(userId: string, noteId: string, noteTitle: string) {
  const path = `users/${userId}/purchased/${noteId}`;
  try {
    const purchasedRef = doc(db, 'users', userId, 'purchased', noteId);
    await setDoc(purchasedRef, {
      noteId,
      noteTitle,
      purchasedAt: serverTimestamp()
    });
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function getUserPurchasedNotes(userId: string): Promise<string[]> {
  const path = `users/${userId}/purchased`;
  try {
    const collRef = collection(db, 'users', userId, 'purchased');
    const snap = await getDocs(collRef);
    const ids: string[] = [];
    snap.forEach((doc) => {
      ids.push(doc.id);
    });
    return ids;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}
