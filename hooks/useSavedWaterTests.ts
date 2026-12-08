import { toEngineTests } from '@/data/problems/savedTests';
import type { EngineTest } from '@/data/problems/types';
import { useTestStrips } from '@/providers/TestStripProvider';
import { useMemo } from 'react';

/**
 * The active pool's newest saved water test, for the problem questions.
 * Reuses the reading TestStripProvider already loads at startup, so there is no extra query.
 */
export function useSavedWaterTests(): EngineTest[] {
    const { latestReading } = useTestStrips();
    return useMemo(() => (latestReading ? toEngineTests([latestReading.row]) : []), [latestReading]);
}
