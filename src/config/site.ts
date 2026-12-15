/**
 * Site-wide configuration. Edit values here rather than in components.
 */

export interface SocialLink {
  id: 'youtube';
  label: string;
  /** Set to `null` while an account is not yet available — the link renders as "coming soon". */
  url: string | null;
  handle: string | null;
}

export const site = {
  brand: 'Bilingual Toddler Series',
  tagline: 'Helping little ones grow up bilingual, one word at a time.',
  author: 'Eunyoung Choe',
  /** Printed on the copyright page of every book. */
  contactEmail: 'bilingualtoddlerseries@gmail.com',
  amazonStorefront:
    'https://www.amazon.com/stores/Eunyoung-Choe/author/B0HS5C78WW/allbooks',
  social: [
    {
      id: 'youtube',
      label: 'YouTube',
      url: 'https://www.youtube.com/@BilingualToddlerSeries',
      handle: '@BilingualToddlerSeries',
    },
  ] satisfies SocialLink[],
} as const;
