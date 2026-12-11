export type ProductFamily = 'Apparel' | 'Bags & travel' | 'Home & textiles' | 'Kitchen & dining' | 'Beauty & care' | 'Electronics' | 'Accessories' | 'Food & essentials'

export type CatalogProduct = {
  id: number
  title: string
  description: string
  category: string
  family: ProductFamily
  price: number
  rating: number
  thumbnail: string
  images: string[]
}

export function productSlug(product: Pick<CatalogProduct, 'id' | 'title'>) {
  const slug = product.title.toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  return `${slug}-${product.id}`
}

export function productPath(product: Pick<CatalogProduct, 'id' | 'title'>) {
  return `/products/${productSlug(product)}/`
}

type DummyProduct = Omit<CatalogProduct, 'family'>
type DummyResponse = { products: DummyProduct[] }

const familyByCategory: Record<string, ProductFamily> = {
  'mens-shirts': 'Apparel',
  'mens-shoes': 'Apparel',
  tops: 'Apparel',
  'womens-dresses': 'Apparel',
  'womens-shoes': 'Apparel',
  'womens-bags': 'Bags & travel',
  furniture: 'Home & textiles',
  'home-decoration': 'Home & textiles',
  'kitchen-accessories': 'Kitchen & dining',
  beauty: 'Beauty & care',
  'skin-care': 'Beauty & care',
  fragrances: 'Beauty & care',
  laptops: 'Electronics',
  smartphones: 'Electronics',
  tablets: 'Electronics',
  'mobile-accessories': 'Electronics',
  'mens-watches': 'Accessories',
  'womens-watches': 'Accessories',
  'womens-jewellery': 'Accessories',
  sunglasses: 'Accessories',
  'sports-accessories': 'Accessories',
  groceries: 'Food & essentials',
}

const categoryOrder = Object.keys(familyByCategory)

export async function fetchCatalog(signal?: AbortSignal): Promise<CatalogProduct[]> {
  const response = await fetch('https://dummyjson.com/products?limit=0&select=id,title,description,category,price,rating,thumbnail,images', { signal })
  if (!response.ok) throw new Error('The demo catalog could not be reached.')
  const data = await response.json() as DummyResponse

  return data.products
    .filter((product) => familyByCategory[product.category])
    .map((product) => ({ ...product, family: familyByCategory[product.category] }))
    .sort((a, b) => categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category) || a.title.localeCompare(b.title))
}

export const productFamilies = [...new Set(Object.values(familyByCategory))] as ProductFamily[]
