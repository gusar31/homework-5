import { useState } from 'react'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import SearchForm from '../components/SearchForm'
import type { Product, RequestStatus } from '../types'

interface CatalogPageProps {
  products: Product[]
  requestStatus: RequestStatus
  favoriteIds: number[]
  onToggleFavorite: (productId: number) => void
}

export default function CatalogPage({
  products,
  requestStatus,
  favoriteIds,
  onToggleFavorite,
}: CatalogPageProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const visibleProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <>
      <header className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Каталог товаров</h1>
        <p className="mt-3 text-slate-600">Найдите товар по названию.</p>
      </header>

      <SearchForm onSearch={setSearchQuery} disabled={requestStatus !== null} />
      <RequestState status={requestStatus} />

      {requestStatus === null && (
        <section className="mt-8" aria-label="Товары">
          <p className="mb-4 text-sm text-slate-600" role="status">
            {searchQuery ? 'Найдено' : 'Товаров'}: {visibleProducts.length}
          </p>
          <ProductList
            products={visibleProducts}
            favoriteIds={favoriteIds}
            onToggleFavorite={onToggleFavorite}
          />
        </section>
      )}
    </>
  )
}
