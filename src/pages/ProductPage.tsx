import { Link, useParams } from 'react-router-dom'
import RequestState from '../components/RequestState'
import type { Product, RequestStatus } from '../types'

interface ProductPageProps {
  products: Product[]
  requestStatus: RequestStatus
  favoriteIds: number[]
  onToggleFavorite: (productId: number) => void
}

export default function ProductPage({
  products,
  requestStatus,
  favoriteIds,
  onToggleFavorite,
}: ProductPageProps) {
  const { id } = useParams()

  if (requestStatus !== null) {
    return <RequestState status={requestStatus} />
  }

  const product = products.find((item) => item.id === Number(id))

  if (!product) {
    return (
      <>
        <h1 className="mb-4 text-3xl font-semibold tracking-tight sm:text-4xl">Товар не найден</h1>
        <Link to="/" className="text-emerald-800 underline hover:text-emerald-700">В каталог</Link>
      </>
    )
  }

  const isFavorite = favoriteIds.includes(product.id)

  return (
    <>
      <Link to="/" className="text-emerald-800 underline hover:text-emerald-700">В каталог</Link>
      <article className="mt-6 max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <h1 className="break-words text-3xl font-semibold tracking-tight sm:text-4xl">{product.title}</h1>
        <p className="mt-4 text-slate-600">Категория: {product.category}</p>
        <p className="mt-6 text-2xl font-semibold">
          <span className="mb-1 block text-sm font-normal text-slate-600">Цена</span>
          {product.price}
        </p>
        <button
          type="button"
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(product.id)}
          className="mt-6 w-full rounded-xl border border-emerald-700 px-4 py-3 font-medium text-emerald-800 hover:bg-emerald-50 aria-pressed:bg-emerald-50 sm:w-auto"
        >
          {isFavorite ? 'Удалить из избранного' : 'В избранное'}
        </button>
      </article>
    </>
  )
}
