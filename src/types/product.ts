export type CategoryId =
  | 'birthday'
  | 'anniversary'
  | 'personalized'
  | 'for-him'
  | 'for-her'

export interface Category {
  id: CategoryId
  label: string
  blurb: string
  seal: string // short glyph/initial shown on the wax-seal category badge
}

export interface Product {
  id: string
  name: string
  description: string
  longDescription: string
  price: number
  category: CategoryId
  image: string
  badge?: string
}
