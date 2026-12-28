import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import type { Product, RequestStatus } from '../types'

interface FavoritesPageProps {
  products: Product[]
  requestStatus: RequestStatus
  favoriteIds: number[]
  onToggleFavorite: (productId: number) => void
}

export default function FavoritesPage({
  products,
  requestStatus,
  favoriteIds,
  onToggleFavorite,
}: FavoritesPageProps) {
  const favoriteProducts = products.filter((product) => favoriteIds.includes(product.id))

  return (
    <>
      <h1 className="mb-8 text-3xl font-semibold tracking-tight sm:text-4xl">Избранное</h1>
      <RequestState status={requestStatus} />
      {requestStatus === null && (
        <ProductList
          products={favoriteProducts}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
          emptyMessage="В избранном пока ничего нет"
        />
      )}
    </>
  )
}
