import blogData from '@/data/blogs.json'
import { blogImages } from '@/data/blogImages'
import type { BlogPost } from '@/data/blogTypes'
import pageBannerFallback from '@/assets/images/bg/page-banner.png'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Icon } from '@iconify/react'

const blogs = blogData.blogs as BlogPost[]

const getPost = (slug: string) => blogs.find((blog) => blog.slug === slug)

export function generateStaticParams() {
  return blogs.map((blog) => ({ slug: blog.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return { title: 'Blog Not Found | Goodfine' }

  return {
    title: { absolute: post.seo.metaTitle },
    description: post.seo.metaDescription,
    alternates: { canonical: post.seo.canonicalUrl },
    openGraph: {
      type: 'article',
      title: post.seo.ogTitle,
      description: post.seo.ogDescription,
      url: post.seo.canonicalUrl,
      images: [{ url: post.seo.ogImage, alt: post.featuredImage.alt }],
    },
  }
}

const renderInlineLinks = (text: string) => {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g)
  return parts.map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (!match) return <span key={index}>{part}</span>
    return (
      <Link key={index} href={match[2]} className="font-semibold text-primary underline underline-offset-4">
        {match[1]}
      </Link>
    )
  })
}

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  const image = blogImages[post.featuredImage.src as keyof typeof blogImages]
  const formattedDate = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(`${post.publishedDate}T00:00:00`))
  const related = blogs.filter((blog) => blog.slug !== post.slug).slice(0, 2)

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.seo.metaDescription,
    image: post.seo.ogImage,
    datePublished: post.publishedDate,
    dateModified: post.updatedDate,
    author: { '@type': 'Organization', name: post.author, url: 'https://goodfine.in' },
    publisher: { '@type': 'Organization', name: 'Goodfine', logo: { '@type': 'ImageObject', url: 'https://goodfine.in/logo.png' } },
    mainEntityOfPage: post.seo.canonicalUrl,
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://goodfine.in/home' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://goodfine.in/blog' },
      { '@type': 'ListItem', position: 3, name: post.title, item: post.seo.canonicalUrl },
    ],
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: post.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="site-page-hero relative size-full overflow-visible pt-24 pb-12 md:pt-28 lg:pt-44 lg:pb-16">
        <Image src={pageBannerFallback} alt="" fill priority sizes="100vw" className="site-page-hero-background -z-10 object-cover opacity-90" />
        <div className="container max-w-245!">
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-sm text-white/75">
            <Link href="/home" className="hover:text-white">Home</Link>
            <Icon icon="tabler:chevron-right" className="size-3.5" />
            <Link href="/blog" className="hover:text-white">Blog</Link>
            <Icon icon="tabler:chevron-right" className="size-3.5" />
            <span className="text-white">{post.category}</span>
          </nav>
          <div className="max-w-4xl">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-[#3c2219]">{post.category}</span>
              <span className="rounded-full bg-primary px-4 py-1.5 text-sm font-semibold text-white">{formattedDate}</span>
            </div>
            <h1 className="text-4xl leading-[1.12] font-semibold text-white sm:text-5xl lg:text-[58px]">{post.title}</h1>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/85 sm:text-lg">{post.excerpt}</p>
          </div>
        </div>
      </section>

      <article className="relative overflow-hidden bg-[#fcfaf7] py-14 md:py-20">
        <div className="container max-w-245!">
          <div className="overflow-hidden rounded-2xl border border-[#e5d9cd] bg-white shadow-[0_20px_60px_-35px_rgba(60,34,25,.28)]">
            <Image src={image} alt={post.featuredImage.alt} title={post.featuredImage.title} width={1200} height={675} priority sizes="(max-width: 1024px) 100vw, 980px" className="aspect-[16/9] w-full object-cover" />
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px]">
            <div className="min-w-0">
              {post.content.map((block, index) => {
                if (block.type === 'heading') {
                  const HeadingTag = block.level === 2 ? 'h2' : 'h3'
                  return <HeadingTag key={index} className={block.level === 2 ? 'mb-4 mt-10 text-3xl font-bold text-[#3c2219]' : 'mb-3 mt-8 text-xl font-bold text-[#3c2219]'}>{block.text}</HeadingTag>
                }
                if (block.type === 'list') {
                  return <ul key={index} className="marker:text-primary my-6 list-disc space-y-2 pl-6 text-[#5f5048]">{block.items.map((item) => <li key={item}>{item}</li>)}</ul>
                }
                return <p key={index} className="mb-5 text-base leading-[1.85] text-[#5f5048]">{renderInlineLinks(block.text)}</p>
              })}

              <section className="mt-12 rounded-2xl border border-[#dfd2c8] bg-white p-6 sm:p-8">
                <h2 className="text-2xl font-bold text-[#3c2219]">Frequently Asked Questions</h2>
                <div className="mt-5 divide-y divide-[#e8ddd2]">
                  {post.faqs.map((faq) => (
                    <details key={faq.question} className="group py-5">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[#3c2219]">
                        {faq.question}
                        <Icon icon="tabler:plus" className="size-5 shrink-0 transition group-open:rotate-45" />
                      </summary>
                      <p className="mt-3 pr-8 leading-7 text-[#79675e]">{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </section>

              <section className="mt-10 rounded-2xl bg-[#3c2219] p-7 text-white sm:p-9">
                <h2 className="text-2xl font-bold sm:text-3xl">{post.cta.heading}</h2>
                <p className="mt-3 max-w-2xl leading-7 text-white/75">{post.cta.description}</p>
                <Link href={post.cta.buttonUrl} className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3.5 text-sm font-bold text-[#3c2219] transition hover:bg-white">
                  {post.cta.buttonText}
                  <Icon icon="tabler:arrow-up-right" className="size-5" />
                </Link>
              </section>
            </div>

            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-2xl border border-[#e5d9cd] bg-white p-5">
                <h2 className="text-sm font-bold tracking-wider text-[#3c2219] uppercase">Related Goodfine Guides</h2>
                <div className="mt-4 space-y-4">
                  {related.map((item) => (
                    <Link key={item.slug} href={`/blog/${item.slug}`} className="group block">
                      <span className="text-xs font-semibold text-primary">{item.category}</span>
                      <h3 className="mt-1 text-sm font-bold leading-5 text-[#3c2219] group-hover:text-primary">{item.title}</h3>
                    </Link>
                  ))}
                </div>
                <div className="mt-6 border-t border-[#e8ddd2] pt-5">
                  <h2 className="text-sm font-bold text-[#3c2219]">Useful External References</h2>
                  <div className="mt-3 space-y-2">
                    {post.externalLinks.map((link) => (
                      <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="block text-xs leading-5 text-[#79675e] underline underline-offset-2 hover:text-primary">
                        {link.title}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>
    </>
  )
}
