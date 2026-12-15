import { toEngineTests } from '@/data/problems/savedTests';
import type { EngineTest } from '@/data/problems/types';
import { useTestStrips } from '@/providers/TestStripProvider';
import { useFocusEffect } from 'expo-router';
import { useCallback, useMemo, useRef } from 'react';

/**
 * The active pool's newest saved water test, for the problem questions.
 * Reuses the reading TestStripProvider already loads at startup, so there is no extra query.
 */
export function useSavedWaterTests(): EngineTest[] {
    const { latestReading } = useTestStrips();
    return useMemo(() => (latestReading ? toEngineTests([latestReading.row]) : []), [latestReading]);
}

/**
 * Calls `onNew` with a test saved after this screen opened (from a problem's "Test my water" or
 * "Enter existing results"), once the screen is back in front. No extra query.
 */
export function useNewSavedTest(onNew: (test: EngineTest) => void) {
    const newest = useSavedWaterTests()[0];
    const seen = useRef(newest?.id);
    useFocusEffect(
        useCallback(() => {
            if (!newest || newest.id === seen.current) return;
            seen.current = newest.id;
            onNew(newest);
        }, [newest, onNew]),
    );
}
