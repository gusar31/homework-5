import type { Product } from '../types'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6">
      <h2 className="break-words text-lg font-semibold">{product.title}</h2>
      <p className="mt-2 text-sm text-slate-600">Категория: {product.category}</p>
      <p className="mt-auto pt-6 text-2xl font-semibold">
        <span className="mb-1 block text-sm font-normal text-slate-600">Цена</span>
        {product.price}
      </p>
    </article>
  )
}
