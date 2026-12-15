import { parseReadingValue } from '@/data/readingBands';
import type { TestReadingRow } from '@/lib/types';
import type { EngineTest } from './types';

/*
 * Readings tab results in the shape the sibling engine expects
 * ({ id, sampleAt, method, hazard, readings: { fc, tc, ph, ... } }).
 */

/** Readings don't record the test kit, so they count as strip tests (the sibling's strictest common case). */
const READING_METHOD = 'strip';

export function toEngineTests(rows: TestReadingRow[]): EngineTest[] {
    return rows.map((row) => ({
        id: row.id,
        sampleAt: row.created_at,
        method: READING_METHOD,
        hazard: 'none',
        readings: onlyNumbers({
            fc: row.free_chlorine,
            tc: row.total_chlorine,
            ph: row.ph,
            ta: row.total_alkalinity,
            ch: row.calcium_hardness,
            cya: row.cyanuric_acid,
            salt: row.salt,
        }),
    }));
}

/** Keeps only real numbers. A strip band saved as text, such as stabilizer "30–50", counts as its first number, like the Readings screen. */
function onlyNumbers(values: Record<string, string | number | null | undefined>): EngineTest['readings'] {
    const readings: EngineTest['readings'] = {};
    for (const [key, value] of Object.entries(values)) {
        const number = typeof value === 'string' ? parseReadingValue(value) : value;
        if (typeof number === 'number' && Number.isFinite(number)) readings[key as keyof EngineTest['readings']] = number;
    }
    return readings;
}
