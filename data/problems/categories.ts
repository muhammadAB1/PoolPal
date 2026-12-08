import { presentations } from './engine';
import type { ProblemCategory } from './types';

/** The sibling's 15 problem categories, in the same order (visible-view.js library). */
export const PROBLEM_CATEGORIES: ProblemCategory[] = [
    { id: 'clarity', labelKey: 'problems_category_clarity' },
    { id: 'color', labelKey: 'problems_category_color' },
    { id: 'events', labelKey: 'problems_category_events' },
    { id: 'chemistry', labelKey: 'problems_category_chemistry' },
    { id: 'balance', labelKey: 'problems_category_balance' },
    { id: 'growth', labelKey: 'problems_category_growth' },
    { id: 'floating', labelKey: 'problems_category_floating' },
    { id: 'salt', labelKey: 'problems_category_salt' },
    { id: 'equipment', labelKey: 'problems_category_equipment' },
    { id: 'waterLoss', labelKey: 'problems_category_water_loss' },
    { id: 'cleaners', labelKey: 'problems_category_cleaners' },
    { id: 'heating', labelKey: 'problems_category_heating' },
    { id: 'controls', labelKey: 'problems_category_controls' },
    { id: 'surfaces', labelKey: 'problems_category_surfaces' },
    { id: 'access', labelKey: 'problems_category_access' },
];

/** Problem ids in one category, in the sibling's order. */
export function problemsInCategory(categoryId: string): string[] {
    return Object.keys(presentations).filter((id) => presentations[id].group === categoryId);
}
