import type { GeocodeResult } from './types'

const wardPattern = /\bward\s*\d+/i

export function shortLabel(result: GeocodeResult) {
  const suburb = result.suburb && !wardPattern.test(result.suburb) ? result.suburb : null
  const parts = [result.addressLine, suburb, result.city].filter((part): part is string => !!part)
  const unique = parts.filter((part, index) => parts.indexOf(part) === index)
  if (unique.length > 0) return unique.join(', ')
  return result.displayName
    .split(',')
    .slice(0, 3)
    .map((part) => part.trim())
    .join(', ')
}
