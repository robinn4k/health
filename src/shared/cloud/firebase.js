// Único archivo que usa Firebase. Se carga aparte y solo si la nube está
// configurada (VITE_FIREBASE_CONFIG en .env.production).
import { initializeApp } from 'firebase/app';
import {
  GoogleAuthProvider, browserLocalPersistence, browserPopupRedirectResolver, connectAuthEmulator,
  indexedDBLocalPersistence, initializeAuth, onAuthStateChanged, signInWithPopup, signOut,
} from 'firebase/auth';
import { collection, connectFirestoreEmulator, doc, getDocs, getFirestore, writeBatch } from 'firebase/firestore/lite';

const app = initializeApp(JSON.parse(import.meta.env.VITE_FIREBASE_CONFIG));
const auth = initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence] });
const db = getFirestore(app);

if (import.meta.env.VITE_FIREBASE_EMULATOR) {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
  connectFirestoreEmulator(db, '127.0.0.1', 8080);
}

const MAX_BATCH = 400;
const recordsOf = (uid) => collection(db, 'users', uid, 'records');

export const onUser = (callback) => onAuthStateChanged(auth, callback);
export const logOut = () => signOut(auth);

export function logIn() {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  return signInWithPopup(auth, provider, browserPopupRedirectResolver);
}

export async function download(uid) {
  const snapshot = await getDocs(recordsOf(uid));
  return Object.fromEntries(snapshot.docs.map(d => [decodeURIComponent(d.id), d.data()]));
}

export async function upload(uid, uploads) {
  for (let i = 0; i < uploads.length; i += MAX_BATCH) {
    const batch = writeBatch(db);
    for (const { id, v, t } of uploads.slice(i, i + MAX_BATCH)) {
      batch.set(doc(recordsOf(uid), encodeURIComponent(id)), { v, t });
    }
    await batch.commit();
  }
}
