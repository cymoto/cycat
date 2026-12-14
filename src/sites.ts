// The list of sites shown on the page.
// To add a site, add one entry here. Nothing else needs to change.

export type Site = {
  name: string
  url: string
  description: string
}

export const sites: Site[] = [
  {
    name: 'GachaRef',
    url: 'https://gacha.cycat.dev',
    description: 'Character kits, rotations and controls for my gacha games',
  },
  {
    name: 'LeetCode practice',
    url: 'https://practice.cycat.dev',
    description: '30 interview problems with a TypeScript editor and tests',
  },
  {
    name: 'System design study guide',
    url: 'https://studyguide.cycat.dev',
    description: 'Building blocks and worked designs for interviews',
  },
]

/** The bare host of a URL, e.g. "practice.cycat.dev". */
export function hostOf(url: string): string {
  return new URL(url).host
}
