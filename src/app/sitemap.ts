import blogData from '@/data/blogs.json'
import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://goodfine.in'
  const pages = [
    '', '/home', '/about', '/products', '/blog', '/contact', '/faqs',
    '/reviews', '/privacy-policy', '/terms-conditions',
  ]

  const staticEntries = pages.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: path === '' || path === '/home' ? 1 : 0.7,
  }))

  const blogEntries = blogData.blogs.map((blog) => ({
    url: `${baseUrl}/blog/${blog.slug}`,
    lastModified: new Date(blog.updatedDate),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  return [...staticEntries, ...blogEntries]
}
