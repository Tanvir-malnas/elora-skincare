import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { SEO_DEFAULTS, buildCanonicalUrl, isIndexablePath } from '@/config/seo'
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

function upsertLink(rel, href) {
  let tag = document.head.querySelector(`link[rel="${rel}"]`)
  if (!tag) {
    tag = document.createElement('link')
    tag.setAttribute('rel', rel)
    document.head.appendChild(tag)
  }
  tag.setAttribute('href', href)
}

export default function usePageTitle(title, description, options = {}) {
  const { pathname } = useLocation()
  const { canonicalPath, noIndex, imagePath } = options

  useEffect(() => {
    const fullTitle = title ? `${title} — ${SITE.name}` : SEO_DEFAULTS.defaultTitle
    const resolvedDescription = description || SEO_DEFAULTS.defaultDescription
    const canonicalUrl = buildCanonicalUrl(canonicalPath || pathname)
    const shouldIndex = typeof noIndex === 'boolean' ? !noIndex : isIndexablePath(pathname)
    const resolvedImage = imagePath
      ? new URL(imagePath, SEO_DEFAULTS.siteUrl).toString()
      : SEO_DEFAULTS.defaultImage

    document.title = fullTitle
    upsertLink('canonical', canonicalUrl)
    upsertMeta(
      'meta[name="robots"]',
      'name',
      'robots',
      shouldIndex ? 'index, follow' : 'noindex, nofollow',
    )
    upsertMeta('meta[name="description"]', 'name', 'description', resolvedDescription)
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle)
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', resolvedDescription)
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl)
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', resolvedImage)
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle)
    upsertMeta(
      'meta[name="twitter:description"]',
      'name',
      'twitter:description',
      resolvedDescription,
    )
    upsertMeta('meta[name="twitter:url"]', 'name', 'twitter:url', canonicalUrl)
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', resolvedImage)
  }, [title, description, canonicalPath, pathname, noIndex, imagePath])
}
