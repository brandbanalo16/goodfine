export type BlogContentBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; level: 2 | 3; text: string }
  | { type: 'list'; items: string[] }

export type BlogPost = {
  id: number
  title: string
  slug: string
  category: string
  author: string
  publishedDate: string
  updatedDate: string
  readingTime: string
  excerpt: string
  primaryKeyword: string
  secondaryKeywords: string[]
  featuredImage: { src: string; alt: string; title: string }
  seo: {
    metaTitle: string
    metaDescription: string
    canonicalUrl: string
    ogTitle: string
    ogDescription: string
    ogImage: string
  }
  content: BlogContentBlock[]
  faqs: { question: string; answer: string }[]
  internalLinks: { text: string; url: string }[]
  externalLinks: { title: string; url: string }[]
  cta: { heading: string; description: string; buttonText: string; buttonUrl: string }
}
