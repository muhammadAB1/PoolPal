import { emptyProgress, mergeProgress, type LearnProgress } from '@/data/learn';
import { supabase } from '@/lib/Supabase';
import { useAuth } from '@/providers/AuthProvider';
import { loadLearnProgress, saveLearnProgress } from '@/store/learnProgressStorage';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

type LessonRow = { lesson_id: string; completed_at: string | null; saved_at: string | null };

/**
 * The user's finished lessons and bookmarks (newest first) from the lesson_progress table.
 * RLS only returns the signed-in user's rows.
 */
async function fetchLessonProgress() {
  const { data, error } = await supabase
    .from('lesson_progress')
    .select('lesson_id, completed_at, saved_at')
    .order('saved_at', { ascending: false, nullsFirst: false });
  if (error) throw error;

  const rows = data as LessonRow[];
  return {
    completed: rows.filter((row) => row.completed_at).map((row) => row.lesson_id),
    saved: rows.filter((row) => row.saved_at).map((row) => row.lesson_id),
  };
}

/** Writes lesson rows in the database in one call. Columns not sent stay as they are. */
async function saveLessonRows(
  userId: string,
  lessonIds: string[],
  fields: { completed_at: string } | { saved_at: string | null },
) {
  await supabase
    .from('lesson_progress')
    .upsert(lessonIds.map((lesson_id) => ({ user_id: userId, lesson_id, ...fields })), { onConflict: 'user_id,lesson_id' });
}

/** The phone's copy joined with the database. Guests and offline users get the phone's copy only. */
async function loadProgress(userId: string | null) {
  const local = await loadLearnProgress(userId);
  if (!userId) return local;

  try {
    const fromDb = await fetchLessonProgress();
    // Finished on this phone but missing in the database (old progress, a failed write): upload in one call.
    const missing = Object.keys(local.lessons).filter((id) => local.lessons[id].complete && !fromDb.completed.includes(id));
    if (missing.length) void saveLessonRows(userId, missing, { completed_at: new Date().toISOString() });
    return mergeProgress(local, fromDb);
  } catch {
    return local;
  }
}

type LoadStatus = 'loading' | 'ready' | 'error';
type SaveStatus = 'ready' | 'saving' | 'error';

type LearnContextValue = {
  progress: LearnProgress;
  loadStatus: LoadStatus;
  saveStatus: SaveStatus;
  /**
   * Change progress with a helper from data/learn.ts, then save it.
   * Example: update((current) => recordCard(current, 'L02', 1))
   */
  update: (change: (current: LearnProgress) => LearnProgress) => void;
  /** For the "Try again" button when loading failed. */
  retryLoad: () => void;
  /** For the "Try again" button when saving failed. */
  retrySave: () => void;
  /** Internal: called by useLearn() so progress loads only when a Learn screen needs it. */
  requestLoad: () => void;
};

const LearnContext = createContext<LearnContextValue | undefined>(undefined);

/**
 * One shared box for the user's Learn progress (lesson positions, completed
 * lessons, bookmarks).
 *
 * Mounted in the root layout because Learn screens live in two places:
 * the Learn tab and the (learn) route group (same reason as ShopListProvider).
 * It is lazy: nothing is read until a screen first calls useLearn().
 *
 * Every change goes through `update`, so this copy is always the newest one
 * and never needs a reload (no stale flag needed).
 */
export function LearnProvider({ children }: { children: ReactNode }) {
  const { user, loading: authLoading } = useAuth();
  const userId = user?.id ?? null;

  const [progress, setProgress] = useState<LearnProgress>(emptyProgress);
  const [loadStatus, setLoadStatus] = useState<LoadStatus>('loading');
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('ready');
  const [loadAttempt, setLoadAttempt] = useState(0);
  // Becomes true the first time a Learn screen calls useLearn().
  const [loadRequested, setLoadRequested] = useState(false);

  // Refs (not state): always hold the newest values, even between quick taps.
  const latestProgress = useRef<LearnProgress>(emptyProgress);
  // Saves run one after another, so an older save never overwrites a newer one.
  const saveQueue = useRef<Promise<void>>(Promise.resolve());
  const saveCount = useRef(0);
  // Bookmark writes waiting for tapping to stop, per lesson.
  const bookmarkTimers = useRef(new Map<string, { timer: ReturnType<typeof setTimeout>; wasSaved: boolean }>());

  // Load once a Learn screen asks for it and the signed-in user is known,
  // again when the user changes, and when "Try again" is pressed.
  useEffect(() => {
    if (!loadRequested || authLoading) return;
    let cancelled = false;

    setLoadStatus('loading');
    latestProgress.current = emptyProgress;
    setProgress(emptyProgress);

    // Wait for any save that is still running, then read.
    saveQueue.current
      .then(() => loadProgress(userId))
      .then((saved) => {
        if (cancelled) return;
        latestProgress.current = saved;
        setProgress(saved);
        setLoadStatus('ready');
      })
      .catch(() => {
        if (!cancelled) setLoadStatus('error');
      });

    return () => {
      cancelled = true;
    };
  }, [loadRequested, authLoading, userId, loadAttempt]);

  const save = useCallback(
    (next: LearnProgress) => {
      const saveNumber = ++saveCount.current;
      setSaveStatus('saving');

      const thisSave = saveQueue.current.then(() => saveLearnProgress(userId, next));
      // Keep the queue going even if this save fails.
      saveQueue.current = thisSave.catch(() => undefined);

      // Only the newest save decides what the screen shows.
      thisSave.then(
        () => {
          if (saveNumber === saveCount.current) setSaveStatus('ready');
        },
        () => {
          if (saveNumber === saveCount.current) setSaveStatus('error');
        },
      );
    },
    [userId],
  );

  const update = useCallback(
    (change: (current: LearnProgress) => LearnProgress) => {
      // Never save before loading finished, or we could overwrite real progress.
      if (loadStatus !== 'ready') return;

      const before = latestProgress.current;
      const next = change(before);
      latestProgress.current = next;
      setProgress(next);
      save(next);

      // A lesson finished for the first time: one database write. Re-reading a finished lesson writes nothing.
      const finished = Object.keys(next.lessons).find((id) => next.lessons[id].complete && !before.lessons[id]?.complete);
      if (userId && finished) void saveLessonRows(userId, [finished], { completed_at: new Date().toISOString() });

      // A bookmark changed: write 1 second after the last tap (none if it ends where it started).
      const toggled =
        next.saved.find((id) => !before.saved.includes(id)) ?? before.saved.find((id) => !next.saved.includes(id));
      if (userId && toggled) {
        const pending = bookmarkTimers.current.get(toggled);
        clearTimeout(pending?.timer);
        const wasSaved = pending?.wasSaved ?? before.saved.includes(toggled);

        const timer = setTimeout(() => {
          bookmarkTimers.current.delete(toggled);
          const isSaved = latestProgress.current.saved.includes(toggled);
          if (isSaved !== wasSaved) void saveLessonRows(userId, [toggled], { saved_at: isSaved ? new Date().toISOString() : null });
        }, 1000);
        bookmarkTimers.current.set(toggled, { timer, wasSaved });
      }
    },
    [loadStatus, save, userId],
  );

  const retryLoad = useCallback(() => setLoadAttempt((attempt) => attempt + 1), []);
  const retrySave = useCallback(() => save(latestProgress.current), [save]);
  const requestLoad = useCallback(() => setLoadRequested(true), []);

  const value = useMemo(
    () => ({ progress, loadStatus, saveStatus, update, retryLoad, retrySave, requestLoad }),
    [progress, loadStatus, saveStatus, update, retryLoad, retrySave, requestLoad],
  );

  return <LearnContext.Provider value={value}>{children}</LearnContext.Provider>;
}

export function useLearn() {
  const context = useContext(LearnContext);

  if (context === undefined) {
    throw new Error('useLearn must be used within a LearnProvider');
  }

  // The first screen that uses Learn progress starts the load.
  const { requestLoad } = context;
  useEffect(() => {
    requestLoad();
  }, [requestLoad]);

  return context;
}
