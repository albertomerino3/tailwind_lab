export type Bicycle = {
  id: string
  name: string
  category: 'Urbana' | 'Gravel' | 'Montaña'
  description: string
  image?: string
  imageAlt? :string
  price: number
  available: boolean
}
