import { testReadingRowToSelections } from '@/data/chooseTestMethod';
import type { OverallStatus, ReadingStatus, SwimmingStatus } from '@/data/readingBands';
import {
  CATALOG_ROWS,
  toBrands,
  type TestStripBrand,
  type TestStripBrandRow,
} from '@/data/testStripBrands';
import { supabase } from '@/lib/Supabase';
import type { TestReadingRow } from '@/lib/types';
import { useAuth } from '@/providers/AuthProvider';
import { usePool } from '@/providers/PoolProvider';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';

export type LatestReading = {
  /** The saved row itself, used by the problem questions. */
  row: TestReadingRow;
  selections: Record<string, string>;
  poolStatus: OverallStatus | null;
  swimmingStatus: SwimmingStatus | null;
  createdAt: string | null;
};

type TestStripContextValue = {
  /** Bundled catalog brands plus any strips this user added. */
  brands: TestStripBrand[];
  selectedBrand: string | null;
  setSelectedBrand: (name: string | null) => void;
  /** Pad readings chosen on select-strip-results (testName → chart value). */
  selections: Record<string, string>;
  setSelections: (next: Record<string, string>) => void;
  /** test_reading row id for this session, set after the first save so a
   *  Back + Continue updates that row instead of inserting a new one. */
  savedReadingId: string | null;
  setSavedReadingId: (id: string | null) => void;
  poolStatus: OverallStatus | null;
  readingStatus: ReadingStatus[];
  swimmingStatus: SwimmingStatus | null;
  setResultStatus: (pool: OverallStatus, reading: ReadingStatus[], swimming: SwimmingStatus) => void;
  /** Last saved reading for the Readings tab. Separate from in-progress session state. */
  latestReading: LatestReading | null;
  /** True while the latest reading is being fetched (first load or right after a save). */
  latestLoading: boolean;
  /** Bump after a successful insert/update so the latest-reading effect fetches once more. */
  bumpSaveCount: () => void;
  /** Call after the user saves a custom strip so it appears in the list. */
  refreshCustomStrips: () => Promise<void>;
  /** Every reading for the active pool, newest first. Fetched on first call, then cached until the next save. */
  loadAllReadings: () => Promise<TestReadingRow[]>;
};

function toLatestReading(row: TestReadingRow | undefined): LatestReading | null {
  if (!row) return null;
  return {
    row,
    selections: testReadingRowToSelections(row),
    poolStatus: row.pool_status ?? null,
    swimmingStatus: row.swimming_status ?? null,
    createdAt: row.created_at ?? null,
  };
}

const TestStripContext = createContext<TestStripContextValue | undefined>(
  undefined,
);

/**
 * One shared box for the test-strip flow and the Readings tab.
 * Mounted at the root so both screens see the same latest-reading cache.
 */
export function TestStripProvider({ children }: { children: ReactNode }) {
  const { user, loading: authLoading } = useAuth();
  const { poolId, loading: poolLoading } = usePool();
  const [customRows, setCustomRows] = useState<TestStripBrandRow[]>([]);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [selections, setSelections] = useState<Record<string, string>>({});
  const [savedReadingId, setSavedReadingId] = useState<string | null>(null);
  const [poolStatus, setPoolStatus] = useState<OverallStatus | null>(null);
  const [readingStatus, setReadingStatus] = useState<ReadingStatus[]>([]);
  const [swimmingStatus, setSwimmingStatus] = useState<SwimmingStatus | null>(null);
  const [latestReading, setLatestReading] = useState<LatestReading | null>(null);
  const [latestLoading, setLatestLoading] = useState(true);
  const [saveCount, setSaveCount] = useState(0);
  // Per-pool caches. A pool with no entry has not been fetched yet (or was saved to since).
  const latestByPoolRef = useRef<Record<string, LatestReading | null>>({});
  const allByPoolRef = useRef<Record<string, TestReadingRow[]>>({});
  const poolIdRef = useRef(poolId);
  poolIdRef.current = poolId;

  const bumpSaveCount = useCallback(() => {
    if (poolId) {
      delete latestByPoolRef.current[poolId];
      delete allByPoolRef.current[poolId];
    }
    // Set now so screens never show the old (or missing) reading while the new one loads.
    setLatestLoading(true);
    setSaveCount((count) => count + 1);
  }, [poolId]);

  const loadAllReadings = useCallback(async () => {
    if (!poolId) return [];
    const cached = allByPoolRef.current[poolId];
    if (cached) return cached;

    const { data, error } = await supabase
      .from('test_reading')
      .select('*')
      .eq('pool_id', poolId)
      .order('created_at', { ascending: false });

    const rows = (data ?? []) as TestReadingRow[];
    if (!error) allByPoolRef.current[poolId] = rows;
    return rows;
  }, [poolId]);

  const refreshCustomStrips = useCallback(async () => {
    if (authLoading || poolLoading) return;

    if (!user) {
      setCustomRows([]);
      return;
    }

    const { data } = await supabase
      .from('test_strips')
      .select('product_brand, product_model')
      .eq('user_id', user.id);

    setCustomRows(data ?? []);
  }, [authLoading, poolLoading, user]);

  useEffect(() => {
    refreshCustomStrips();
  }, [refreshCustomStrips]);

  useEffect(() => {
    if (authLoading || poolLoading) return;

    if (!user || !poolId) {
      setLatestReading(null);
      setLatestLoading(false);
      if (!user) {
        latestByPoolRef.current = {};
        allByPoolRef.current = {};
      }
      return;
    }

    const requestedId = poolId;
    if (requestedId in latestByPoolRef.current) {
      setLatestReading(latestByPoolRef.current[requestedId]);
      setLatestLoading(false);
      return;
    }

    // Drop the previous pool's reading right away, so it never shows under the new pool's name.
    setLatestReading(null);
    setLatestLoading(true);
    // Only the newest reading is needed at startup. The full history loads on demand (loadAllReadings).
    void supabase
      .from('test_reading')
      .select('*')
      .eq('pool_id', requestedId)
      .order('created_at', { ascending: false })
      .limit(1)
      .then(({ data, error }) => {
        const latest = toLatestReading((data as TestReadingRow[] | null)?.[0]);
        if (!error) latestByPoolRef.current[requestedId] = latest;
        if (poolIdRef.current !== requestedId) return;
        setLatestReading(latest);
        setLatestLoading(false);
      });
  }, [authLoading, poolLoading, user, poolId, saveCount]);

  return (
    <TestStripContext.Provider
      value={{
        brands: toBrands([...CATALOG_ROWS, ...customRows]),
        selectedBrand,
        setSelectedBrand,
        selections,
        setSelections,
        savedReadingId,
        setSavedReadingId,
        poolStatus,
        readingStatus,
        swimmingStatus,
        setResultStatus: (pool, reading, swimming) => {
          setPoolStatus(pool);
          setReadingStatus(reading);
          setSwimmingStatus(swimming);
        },
        latestReading,
        latestLoading,
        bumpSaveCount,
        refreshCustomStrips,
        loadAllReadings,
      }}
    >
      {children}
    </TestStripContext.Provider>
  );
}

export function useTestStrips() {
  const context = useContext(TestStripContext);

  if (context === undefined) {
    throw new Error('useTestStrips must be used within a TestStripProvider');
  }

  return context;
}
