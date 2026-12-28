import { Link } from 'react-router-dom'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (productId: number) => void
}

export default function ProductCard({ product, isFavorite, onToggleFavorite }: ProductCardProps) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6">
      <h2 className="break-words text-lg font-semibold">
        <Link to={`/products/${product.id}`} className="block hover:text-emerald-700 hover:underline">
          {product.title}
        </Link>
      </h2>
      <p className="mt-2 text-sm text-slate-600">Категория: {product.category}</p>
      <p className="mt-auto pt-6 text-2xl font-semibold">
        <span className="mb-1 block text-sm font-normal text-slate-600">Цена</span>
        {product.price}
      </p>
      <button
        type="button"
        aria-pressed={isFavorite}
        onClick={() => onToggleFavorite(product.id)}
        className="mt-5 w-full rounded-xl border border-emerald-700 px-4 py-3 text-sm font-medium text-emerald-800 hover:bg-emerald-50 aria-pressed:bg-emerald-50"
      >
        {isFavorite ? 'Удалить из избранного' : 'В избранное'}
      </button>
    </article>
  )
}
