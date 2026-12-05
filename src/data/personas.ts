export interface PersonaInfo {
  slug: string;
  name: string;
  avatar: string;
  /** Where the profile links to. Defaults to /<slug>. */
  href?: string;
}

export const PERSONAS: PersonaInfo[] = [
  { slug: 'professionals', name: 'Professionals', avatar: '/images/profiles/employers.png' },
  { slug: 'fans', name: 'Fans', avatar: '/images/profiles/fans.png' },
  { slug: 'friends', name: 'Friends', avatar: '/images/profiles/engineers.png' },
  { slug: 'my-mam', name: 'My Mam', avatar: '/images/profiles/suitors.png' },
  { slug: 'curious', name: 'Curious Stalkers', avatar: '/images/profiles/curious.png' },
  { slug: 'bots', name: 'Bots', avatar: '/images/profiles/bots.png', href: '/llms.txt' },
];

export function personaHref(p: PersonaInfo): string {
  return p.href ?? `/${p.slug}`;
}

/** General profile used on shared pages (blog, gallery, about, contact). */
export const GENERAL_PERSONA: PersonaInfo = {
  slug: 'gavin',
  name: 'Gavin',
  avatar: '/images/profiles/gavin.png',
};

export function getPersona(slug: string): PersonaInfo {
  if (slug === GENERAL_PERSONA.slug) return GENERAL_PERSONA;
  return PERSONAS.find((p) => p.slug === slug) ?? GENERAL_PERSONA;
}
