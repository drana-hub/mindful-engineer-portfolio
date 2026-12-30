/** Same rule as verify_snippet() in the Python service: ignore spacing, never words. */
export function verifySnippet(documentText, snippet) {
  const clean = (s) => s.split(/\s+/).filter(Boolean).join(' ')
  return clean(snippet) !== '' && clean(documentText).includes(clean(snippet))
}
