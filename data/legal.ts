/**
 * Terms of Use and Privacy Policy. The words live in data/translations.ts under `legal`;
 * this file only lists which sections each page shows, in order.
 */

export type LegalDoc = 'terms' | 'privacy';

// TODO: replace with the real support address before release.
export const LEGAL_CONTACT_EMAIL = 'support@example.com';

export const LEGAL_SECTIONS: Record<LegalDoc, string[]> = {
  terms: ['account', 'guidance', 'ai', 'safety', 'payments', 'pros', 'shop', 'fairUse', 'liability', 'changes'],
  privacy: ['collect', 'photos', 'use', 'share', 'device', 'keep', 'choices', 'children', 'changes'],
};

/** Route params are plain strings, so check before using one as a LegalDoc. */
export const isLegalDoc = (value: unknown): value is LegalDoc => value === 'terms' || value === 'privacy';
