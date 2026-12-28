import type { Product } from '../types'
import ProductCard from './ProductCard'

interface ProductListProps {
  products: Product[]
  favoriteIds: number[]
  onToggleFavorite: (productId: number) => void
  emptyMessage?: string
}

export default function ProductList({
  products,
  favoriteIds,
  onToggleFavorite,
  emptyMessage = 'Ничего не найдено',
}: ProductListProps) {
  if (products.length === 0) {
    return (
      <p role="status" className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-600">
        {emptyMessage}
      </p>
    )
  }

  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard
            product={product}
            isFavorite={favoriteIds.includes(product.id)}
            onToggleFavorite={onToggleFavorite}
          />
        </li>
      ))}
    </ul>
  )
}
