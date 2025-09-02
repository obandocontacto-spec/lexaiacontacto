import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://lexaia.com'
  const routes = ['', '/sectores', '/contacto', '/gracias', '/privacidad', '/terminos']
  const now = new Date()
  return routes.map((r) => ({
    url: `${base}${r || '/'}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: r === '' ? 1 : 0.7
  }))
}
