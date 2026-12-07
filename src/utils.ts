import type { Console } from './data/consoles'

// Returns how many years ago something happened.
export function yearsSince(year: number): number {
  return new Date().getFullYear() - year
}

// Returns only the consoles that match the selected generation ("all" returns every console).
export function filterConsolesByGeneration(list: Console[], generation: number | 'all'): Console[] {
  if (generation === 'all') return list
  return list.filter((c) => c.generation === generation)
}

// Formats a sales number for display.
export function formatSales(millions: number | null): string {
  return millions === null ? 'Still on sale' : `${millions} million sold`
}
