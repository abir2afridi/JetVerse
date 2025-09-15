import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Resolve a country flag from either a full name or a common abbreviation.
// Falls back to empty string if unknown.
export function countryFlag(input: string): string {
  const key = (input || '').trim().toLowerCase()
  const map: Record<string, string> = {
    // United States
    'us': '🇺🇸',
    'usa': '🇺🇸',
    'united states': '🇺🇸',
    'united states of america': '🇺🇸',
    // Russia
    'ru': '🇷🇺',
    'rus': '🇷🇺',
    'russia': '🇷🇺',
    // France
    'fr': '🇫🇷',
    'fra': '🇫🇷',
    'france': '🇫🇷',
    // Sweden
    'se': '🇸🇪',
    'swe': '🇸🇪',
    'sweden': '🇸🇪',
    // China
    'cn': '🇨🇳',
    'chn': '🇨🇳',
    'china': '🇨🇳',
    // United Kingdom / Great Britain
    'uk': '🇬🇧',
    'gb': '🇬🇧',
    'gbr': '🇬🇧',
    'united kingdom': '🇬🇧',
    'great britain': '🇬🇧',
    // Germany
    'de': '🇩🇪',
    'deu': '🇩🇪',
    'germany': '🇩🇪',
    // Italy
    'it': '🇮🇹',
    'ita': '🇮🇹',
    'italy': '🇮🇹',
    // Spain
    'es': '🇪🇸',
    'esp': '🇪🇸',
    'spain': '🇪🇸',
    // Japan
    'jp': '🇯🇵',
    'jpn': '🇯🇵',
    'japan': '🇯🇵',
    // South Korea
    'kr': '🇰🇷',
    'kor': '🇰🇷',
    'south korea': '🇰🇷',
    'republic of korea': '🇰🇷',
    // Europe/EU
    'eu': '🇪🇺',
    'europe': '🇪🇺',
  }
  return map[key] ?? ''
}
