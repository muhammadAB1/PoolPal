import { parseProgress, type LearnProgress } from '@/data/learn';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * The only file that reads or writes Learn progress.
 * Progress is saved on this phone, separately for each user.
 *
 * To move progress to Supabase later, change only these two functions.
 */

function storageKey(userId: string | null) {
  return 'learnProgress:' + (userId ?? 'guest');
}

/** Reads the user's saved progress. A user with nothing saved gets empty progress. */
export async function loadLearnProgress(userId: string | null): Promise<LearnProgress> {
  const saved = await AsyncStorage.getItem(storageKey(userId));
  return parseProgress(saved);
}

/** Saves the user's whole progress, replacing what was there. */
export async function saveLearnProgress(userId: string | null, progress: LearnProgress): Promise<void> {
  await AsyncStorage.setItem(storageKey(userId), JSON.stringify(progress));
}
