import { supabase } from '@/lib/Supabase';
import { usePool } from '@/providers/PoolProvider';
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { AppState } from 'react-native';

export type ChecklistTasks = Record<string, { done: boolean; completedAt: string | null }>;

type Value = { checklist: ChecklistTasks; setTask: (id: string, done: boolean) => void };

const ChecklistContext = createContext<Value>({ checklist: {}, setTask: () => { } });

/** Wait this long after a tick, so quick taps go in one save. */
const SAVE_DELAY_MS = 2000;

/**
 * The active pool's checklist.
 * Only the tasks you changed are sent, and the database merges them into the saved
 * list (merge_checklist_tasks). So an empty or old copy on the phone can never
 * overwrite the real checklist. Changes stay until the database confirms them and
 * are retried on the next tick or when the app goes to the background.
 */
export function ChecklistProvider({ children }: { children: ReactNode }) {
  const { poolId } = usePool();
  const [checklist, setChecklist] = useState<ChecklistTasks>({});
  /** Ticks the database hasn't confirmed yet, per pool. */
  const unsaved = useRef<Record<string, ChecklistTasks>>({});
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const poolRef = useRef(poolId);
  poolRef.current = poolId;

  const save = useCallback(async (id: string) => {
    const batch = unsaved.current[id];
    if (!batch || Object.keys(batch).length === 0) return;
    const { error } = await supabase.rpc('merge_checklist_tasks', { p_pool_id: id, p_changes: batch });
    // Failed: the changes stay in `unsaved`, so the next tick or background sends them again.
    if (error) return;
    // Drop what was sent, but keep a task that was tapped again while this save was on its way.
    const left = { ...unsaved.current[id] };
    for (const task of Object.keys(batch)) {
      if (left[task] === batch[task]) delete left[task];
    }
    unsaved.current[id] = left;
  }, []);

  const saveAll = useCallback(() => {
    clearTimeout(timer.current);
    for (const id of Object.keys(unsaved.current)) void save(id);
  }, [save]);

  // Load the pool's checklist. Leaving the pool sends its changes right away.
  useEffect(() => {
    if (!poolId) {
      setChecklist({});
      return;
    }
    const id = poolId;
    // Never show the previous pool's ticks while this one loads.
    setChecklist(unsaved.current[id] ?? {});
    void supabase
      .from('checklists')
      .select('checklist_tasks')
      .eq('pool_id', id)
      .maybeSingle()
      .then(({ data }) => {
        if (poolRef.current !== id) return;
        const saved = (data?.checklist_tasks as ChecklistTasks | undefined) ?? {};
        // Ticks made while loading (or not saved yet) stay on top of the saved list.
        setChecklist({ ...saved, ...unsaved.current[id] });
      });
    return () => saveAll();
  }, [poolId, saveAll]);

  // Save right away when the app goes to the background, instead of waiting for the timer.
  useEffect(() => {
    const listener = AppState.addEventListener('change', (state) => {
      if (state === 'background') saveAll();
    });
    return () => listener.remove();
  }, [saveAll]);

  const setTask = useCallback((task: string, done: boolean) => {
    const id = poolRef.current;
    if (!id) return;
    const value = { done, completedAt: done ? new Date().toISOString() : null };
    unsaved.current[id] = { ...unsaved.current[id], [task]: value };
    setChecklist((prev) => ({ ...prev, [task]: value }));
    clearTimeout(timer.current);
    timer.current = setTimeout(saveAll, SAVE_DELAY_MS);
  }, [saveAll]);

  return <ChecklistContext.Provider value={{ checklist, setTask }}>{children}</ChecklistContext.Provider>;
}

export function useChecklist() {
  return useContext(ChecklistContext);
}
