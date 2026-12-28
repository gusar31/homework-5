import { useEffect, useState } from 'react'
import ProductList from './components/ProductList'
import RequestState from './components/RequestState'
import SearchForm from './components/SearchForm'
import type { Product } from './types'
import type { ProductsResponse } from './types'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [requestStatus, setRequestStatus] = useState<'loading' | 'error' | null>('loading')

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

  const visibleProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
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
          <ProductList products={visibleProducts} />
        </section>
      )}
    </main>
  )
}
