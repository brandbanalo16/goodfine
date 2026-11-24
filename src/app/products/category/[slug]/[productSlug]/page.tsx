import ProductDetailView from '@/app/products/ProductDetailView'
import { getProductCategory } from '@/app/products/product-categories'
import { catalogCategories, getCatalogCategory, getCatalogProduct } from '@/app/products/product-data'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

type PageProps = {
  params: Promise<{ slug: string; productSlug: string }>
}

export const generateStaticParams = () =>
  catalogCategories.flatMap((category) =>
    category.products.map((product) => ({
      slug: category.slug,
      productSlug: product.slug,
    }))
  )

export const generateMetadata = async ({ params }: PageProps): Promise<Metadata> => {
  const { slug, productSlug } = await params
  const product = getCatalogProduct(slug, productSlug)
  if (!product) return { title: 'Product Not Found | Goodfine' }

  return {
    title: { absolute: product.seo.meta_title },
    description: product.seo.meta_description,
  }
}

const Page = async ({ params }: PageProps) => {
  const { slug, productSlug } = await params
  const category = getCatalogCategory(slug)
  const product = getCatalogProduct(slug, productSlug)
  const categoryVisual = getProductCategory(slug)

  if (!category || !product || !categoryVisual) notFound()

  return <ProductDetailView category={category} product={product} categoryVisual={categoryVisual} />
}

export default Page