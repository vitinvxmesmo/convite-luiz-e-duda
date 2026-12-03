import { getAuth } from "firebase-admin/auth";
import { adminDb } from "./firestore";

export function adminAuth() { adminDb(); return getAuth(); }
