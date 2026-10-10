import { enContent } from './en'
import { fiContent } from './fi'
import type { Language, PortfolioContent } from './types'

export { contactLinks } from './links'
export type { Language, PortfolioContent, SectionId } from './types'

export const portfolioContent: Record<Language, PortfolioContent> = {
  fi: fiContent,
  en: enContent,
}
