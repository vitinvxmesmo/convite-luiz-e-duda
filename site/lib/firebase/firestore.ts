import { applicationDefault, cert, getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

function ensureFirebaseApp() {
  if (getApps().length) return;
  const key = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  initializeApp(process.env.FIREBASE_PROJECT_ID && process.env.FIREBASE_CLIENT_EMAIL && key ? { credential: cert({ projectId: process.env.FIREBASE_PROJECT_ID, clientEmail: process.env.FIREBASE_CLIENT_EMAIL, privateKey: key }) } : { credential: applicationDefault() });
}

export function adminDb() { ensureFirebaseApp(); return getFirestore(); }
export const firebaseConfigured = () => Boolean(process.env.FIREBASE_PROJECT_ID && process.env.FIREBASE_CLIENT_EMAIL && process.env.FIREBASE_PRIVATE_KEY);
