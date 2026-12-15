import { useEffect } from 'react'
import { SEO_DEFAULTS } from '@/config/seo'
import { SITE } from '@/config/site'

function upsertMeta(selector, attrName, attrValue, content) {
  let tag = document.head.querySelector(selector)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attrName, attrValue)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

export default function usePageTitle(title, description) {
  useEffect(() => {
    const fullTitle = title ? `${title} — ${SITE.name}` : SEO_DEFAULTS.defaultTitle
    const resolvedDescription = description || SEO_DEFAULTS.defaultDescription

    document.title = fullTitle
    upsertMeta('meta[name="description"]', 'name', 'description', resolvedDescription)
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle)
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', resolvedDescription)
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle)
    upsertMeta(
      'meta[name="twitter:description"]',
      'name',
      'twitter:description',
      resolvedDescription,
    )
  }, [title, description])
}
