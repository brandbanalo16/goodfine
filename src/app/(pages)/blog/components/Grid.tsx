import Image from 'next/image'
import Link from 'next/link'
import blogData from '@/data/blogs.json'
import { blogImages } from '@/data/blogImages'
import type { BlogPost } from '@/data/blogTypes'

const gridData = blogData.blogs as BlogPost[]

const Grid = () => {
  const bottomItems = gridData

  return (
    <section className="relative size-full overflow-hidden py-20 md:py-25 lg:py-35">
      <div className="container-fluid">
        <div className="mb-10 grid gap-5 md:grid-cols-3">
          {/* Coating articles */}
          {bottomItems.map((item) => (
            <div key={item.slug}>
              <div className="group relative rounded-2xl bg-white">
                <Link href={`/blog/${item.slug}`} aria-label={item.title} className="absolute inset-0 z-1"></Link>
                <div className="aspect-[16/9] overflow-hidden rounded-t-2xl bg-[#f4ede5]">
                  <Image
                    src={blogImages[item.featuredImage.src as keyof typeof blogImages]}
                    alt={item.featuredImage.alt}
                    title={item.featuredImage.title}
                    width={1200}
                    height={675}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="size-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="p-5">
                  <div className="mb-5 flex items-center gap-2.5">
                    <div className="bg-default-100 text-primary rounded-full px-4 py-1 text-sm">{item.category}</div>
                    <p>{new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(`${item.publishedDate}T00:00:00`))}</p>
                  </div>

                  <h2 className="mb-5 text-[22px]">{item.title}</h2>

                  <p>{item.excerpt}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Grid
