import { useAuth } from '@/providers/AuthProvider';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

type ShopListValue = {
  /** Saved product ids, newest first. */
  savedIds: string[];
  isSaved: (productId: string) => boolean;
  toggleSaved: (productId: string) => void;
  removeSaved: (productId: string) => void;
};

const ShopListContext = createContext<ShopListValue>({
  savedIds: [],
  isSaved: () => false,
  toggleSaved: () => {},
  removeSaved: () => {},
});

/** One AsyncStorage entry per account, so each person keeps their own list on this phone. */
const storageKey = (userId: string) => `shopList:${userId}`;

/**
 * Holds the products a user added to "My list".
 * Saved on the phone (AsyncStorage) per account. No backend, so it does not follow
 * the user to a new phone.
 */
export function ShopListProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const userId = user?.id ?? null;
  const [savedIds, setSavedIds] = useState<string[]>([]);
  /** Whose list is loaded. Saving waits for it, so the empty start never overwrites a saved list. */
  const loadedFor = useRef<string | null>(null);
  const userRef = useRef(userId);
  userRef.current = userId;

  // The list belongs to whoever is signed in: start empty, then load that person's saved list.
  useEffect(() => {
    loadedFor.current = null;
    setSavedIds([]);
    if (!userId) return;
    void AsyncStorage.getItem(storageKey(userId))
      .then((raw) => {
        if (userRef.current !== userId) return;
        let stored: string[] = [];
        try {
          const parsed: unknown = raw ? JSON.parse(raw) : [];
          if (Array.isArray(parsed)) stored = parsed.filter((id): id is string => typeof id === 'string');
        } catch {
          // A broken entry starts an empty list instead of crashing.
        }
        loadedFor.current = userId;
        // Products saved while this was loading stay first.
        setSavedIds((prev) => [...prev, ...stored.filter((id) => !prev.includes(id))]);
      })
      .catch(() => {
        if (userRef.current === userId) loadedFor.current = userId;
      });
  }, [userId]);

  // Write the list after every change, once it has been loaded for this person.
  useEffect(() => {
    if (!userId || loadedFor.current !== userId) return;
    void AsyncStorage.setItem(storageKey(userId), JSON.stringify(savedIds)).catch(() => {});
  }, [savedIds, userId]);

  const isSaved = useCallback((productId: string) => savedIds.includes(productId), [savedIds]);

  const toggleSaved = useCallback((productId: string) => {
    void Haptics.selectionAsync().catch(() => {});
    setSavedIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [productId, ...prev],
    );
  }, []);

  const removeSaved = useCallback((productId: string) => {
    setSavedIds((prev) => prev.filter((id) => id !== productId));
  }, []);

  const value = useMemo(
    () => ({ savedIds, isSaved, toggleSaved, removeSaved }),
    [savedIds, isSaved, toggleSaved, removeSaved],
  );

  return <ShopListContext.Provider value={value}>{children}</ShopListContext.Provider>;
}

export function useShopList() {
  return useContext(ShopListContext);
}
