/** Complete catalog for prerendering, metadata and tooling. Browsers only need one translation. */
import type { Locale, Messages } from './index.ts'
import { en } from './messages/en.ts'
import { sr } from './messages/sr.ts'
import { ru } from './messages/ru.ts'

export const messages: Record<Locale, Messages> = { en, sr, ru }
