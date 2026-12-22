import type { MeasurementUnit, PoolDepthProfile, PoolShape } from '@/lib/types';

/** Shapes shown in the Pool Size UI. Legacy Kidney rows are treated as Freeform. */
export const POOL_SHAPES: readonly PoolShape[] = [
    'Rectangle',
    'Round',
    'Oval',
    'Freeform',
] as const;

export const poolShapeTranslationKeys: Record<PoolShape, string> = {
    Rectangle: 'pool_size_shape_rectangle',
    Round: 'pool_size_shape_round',
    Oval: 'pool_size_shape_oval',
    Freeform: 'pool_size_shape_freeform',
    Kidney: 'pool_size_shape_freeform',
};

export const POOL_DEPTH_PROFILES: readonly PoolDepthProfile[] = [
    'Flat',
    'ShallowDeep',
    'NotSure',
] as const;

export const poolDepthProfileTranslationKeys: Record<PoolDepthProfile, string> = {
    Flat: 'pool_size_depth_flat',
    ShallowDeep: 'pool_size_depth_shallow_deep',
    NotSure: 'pool_size_depth_not_sure',
};

/** Default shallow/deep values used when estimating from a depth profile, in feet or metres. */
export function depthsFromProfile(
    profile: PoolDepthProfile,
    unit: MeasurementUnit,
): {
    shallowDepth: string;
    deepDepth: string;
} {
    const metric = unit === 'metric';
    switch (profile) {
        case 'Flat':
            return metric ? { shallowDepth: '1.2', deepDepth: '1.2' } : { shallowDepth: '4', deepDepth: '4' };
        case 'ShallowDeep':
            return metric ? { shallowDepth: '0.9', deepDepth: '1.8' } : { shallowDepth: '3', deepDepth: '6' };
        case 'NotSure':
            return metric ? { shallowDepth: '1.2', deepDepth: '1.5' } : { shallowDepth: '4', deepDepth: '5' };
    }
}
