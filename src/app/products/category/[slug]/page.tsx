import ProductDetailView from '@/app/products/ProductDetailView'
import { getProductCategory, productCategories } from '@/app/products/product-categories'
import { getCatalogCategory } from '@/app/products/product-data'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

type PageProps = {
  params: Promise<{ slug: string }>
}

export const generateStaticParams = () => productCategories.map(({ slug }) => ({ slug }))

export const generateMetadata = async ({ params }: PageProps): Promise<Metadata> => {
  const { slug } = await params
  const category = getCatalogCategory(slug)
  if (!category) return { title: 'Product Category Not Found | Goodfine' }

  const defaultProduct = category.products[0]

  return {
    title: { absolute: defaultProduct?.seo?.meta_title || category.category_seo.meta_title },
    description: defaultProduct?.seo?.meta_description || category.category_seo.meta_description,
  }
}

const Page = async ({ params }: PageProps) => {
  const { slug } = await params
  const category = getCatalogCategory(slug)
  const categoryVisual = getProductCategory(slug)

  if (!category || !categoryVisual || category.products.length === 0) {
    notFound()
  }

  // Load the first/flagship product of the category in the Single Product Detail Layout
  const product = category.products[0]

  return <ProductDetailView category={category} product={product} categoryVisual={categoryVisual} />
}

export default Page
