import type { MetadataRoute } from 'next'
import { sanityClient } from '@/sanity/client'
import { allSlugsQuery } from '@/sanity/queries'
import { routing } from '@/i18n/routing'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://summitjusticelaw.com'
  const locales = routing.locales

  let slugs = { practiceAreas: [], attorneys: [], posts: [] } as {
    practiceAreas: { slug: string }[]
    attorneys: { slug: string }[]
    posts: { slug: string; publishedAt?: string }[]
  }

  try {
    slugs = await sanityClient?.fetch(allSlugsQuery) ?? slugs
  } catch {
    // fallback to empty if Sanity not configured
  }

  const staticRoutes = ['', '/attorneys', '/blog']

  const entries: MetadataRoute.Sitemap = []

  // Static pages for each locale
  for (const locale of locales) {
    for (const route of staticRoutes) {
      entries.push({ url: `${baseUrl}/${locale}${route}`, lastModified: new Date(), changeFrequency: 'weekly', priority: route === '' ? 1 : 0.8 })
    }
    for (const { slug } of slugs.practiceAreas) {
      entries.push({ url: `${baseUrl}/${locale}/practice-areas/${slug}`, changeFrequency: 'monthly', priority: 0.7 })
    }
    for (const { slug } of slugs.attorneys) {
      entries.push({ url: `${baseUrl}/${locale}/attorneys/${slug}`, changeFrequency: 'monthly', priority: 0.7 })
    }
    for (const { slug, publishedAt } of slugs.posts) {
      entries.push({ url: `${baseUrl}/${locale}/blog/${slug}`, lastModified: publishedAt ? new Date(publishedAt) : new Date(), changeFrequency: 'yearly', priority: 0.6 })
    }
  }

  return entries
}
