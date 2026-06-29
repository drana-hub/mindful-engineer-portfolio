import { useEffect } from 'react'

/**
 * Set the document title and meta description per route. Lightweight stand-in
 * for a head manager — fine for a small SPA with a handful of routes.
 *
 * @param {{ title: string, description?: string }} meta
 */
export function useDocumentMeta({ title, description }) {
  useEffect(() => {
    if (title) document.title = title
    if (description) {
      let tag = document.querySelector('meta[name="description"]')
      if (!tag) {
        tag = document.createElement('meta')
        tag.setAttribute('name', 'description')
        document.head.appendChild(tag)
      }
      tag.setAttribute('content', description)
    }
  }, [title, description])
}
