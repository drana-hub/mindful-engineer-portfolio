/**
 * Content files use [[PLACEHOLDER]] markers for details that are still to be
 * filled in. The site never renders a field that still holds one, so the live
 * page stays clean while the markers remain in source as a to-do list.
 */
export function isFilled(value) {
  return typeof value === 'string' && value.trim() !== '' && !value.includes('[[')
}
