import { doc, getDoc, setDoc } from "firebase/firestore";

import { COLLECTIONS } from "@/constants";
import { db, isFirebaseConfigured } from "@/services/firebase";
import { Language, User } from "@/types";

/**
 * Minimal Firestore-backed user profile. The app is anonymous by default,
 * but this is wired up so it works as soon as auth is added.
 */

/** Create or update a user profile document. */
export async function upsertUser(user: User): Promise<void> {
  if (!isFirebaseConfigured) return;
  await setDoc(doc(db, COLLECTIONS.users, user.id), user, { merge: true });
}

/** Read a user profile by id, or null if not found / offline. */
export async function getUser(id: string): Promise<User | null> {
  if (!isFirebaseConfigured) return null;
  const snap = await getDoc(doc(db, COLLECTIONS.users, id));
  return snap.exists() ? (snap.data() as User) : null;
}

/** Update only the preferred language for a user. */
export async function setUserLanguage(
  id: string,
  language: Language,
): Promise<void> {
  if (!isFirebaseConfigured) return;
  await setDoc(
    doc(db, COLLECTIONS.users, id),
    { preferredLanguage: language },
    { merge: true },
  );
}
