/** In-page sections, in reading order. */
export const SECTION_IDS = ['top', 'projects', 'experience', 'skills', 'services', 'process', 'hosting', 'about', 'contact'] as const
export type SectionId = (typeof SECTION_IDS)[number]

export const navLinks = ['projects', 'experience', 'skills', 'services', 'about'] as const satisfies readonly SectionId[]
