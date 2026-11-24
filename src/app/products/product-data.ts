import productContent from '@/app/products/product-content.json'

export const catalogCategories = productContent.categories

export type CatalogCategory = (typeof catalogCategories)[number]
export type CatalogProduct = CatalogCategory['products'][number]

export const getCatalogCategory = (slug: string) => {
  const canonicalSlug = slug === 'nc-paints' ? 'nc-paint' : slug
  return catalogCategories.find((category) => category.slug === canonicalSlug)
}

export const getCatalogProduct = (categorySlug: string, productSlug: string) => getCatalogCategory(categorySlug)?.products.find((product) => product.slug === productSlug)
