import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Navigation from './components/Navigation'
import CatalogPage from './pages/CatalogPage'
import FavoritesPage from './pages/FavoritesPage'
import ProductPage from './pages/ProductPage'
import NotFoundPage from './pages/NotFoundPage'
import type { Product } from './types'
import type { ProductsResponse, RequestStatus } from './types'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [favoriteIds, setFavoriteIds] = useState<number[]>([])
  const [requestStatus, setRequestStatus] = useState<RequestStatus>('loading')

  useEffect(() => {
    const controller = new AbortController()

    async function loadProducts() {
      try {
        const response = await fetch('https://dummyjson.com/products?limit=30', {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error('Failed to load products')
        }

        const data: ProductsResponse = await response.json()

        if (!controller.signal.aborted) {
          setProducts(data.products)
          setRequestStatus(null)
        }
      } catch {
        if (!controller.signal.aborted) {
          setRequestStatus('error')
        }
      }
    }

    loadProducts()

    return () => controller.abort()
  }, [])

  function toggleFavorite(productId: number) {
    setFavoriteIds((currentIds) =>
      currentIds.includes(productId)
        ? currentIds.filter((id) => id !== productId)
        : [...currentIds, productId],
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
      <Navigation favoriteCount={favoriteIds.length} />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <CatalogPage
                products={products}
                requestStatus={requestStatus}
                favoriteIds={favoriteIds}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route
            path="/favorites"
            element={
              <FavoritesPage
                products={products}
                requestStatus={requestStatus}
                favoriteIds={favoriteIds}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route
            path="/products/:id"
            element={
              <ProductPage
                products={products}
                requestStatus={requestStatus}
                favoriteIds={favoriteIds}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  )
}
