import { useState } from 'react'
import type { FormEvent } from 'react'

interface SearchFormProps {
  onSearch: (query: string) => void
  disabled: boolean
}

export default function SearchForm({ onSearch, disabled }: SearchFormProps) {
  const [query, setQuery] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmedQuery = query.trim()

    if (!trimmedQuery) {
      setError('Введите название товара')
      return
    }

    if (trimmedQuery.length === 1) {
      setError('Введите минимум 2 символа')
      return
    }

    setError('')
    onSearch(trimmedQuery)
  }

  function handleReset() {
    setQuery('')
    setError('')
    onSearch('')
  }

  return (
    <form onSubmit={handleSubmit} onReset={handleReset} role="search" noValidate>
      <label htmlFor="product-search" className="mb-2 block text-sm font-medium">
        Название товара
      </label>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <div className="min-w-0 flex-1">
          <input
            id="product-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Введите название"
            disabled={disabled}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'search-error' : undefined}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/20 disabled:opacity-50 aria-invalid:border-red-600"
          />
          {error && (
            <p id="search-error" role="alert" className="mt-2 text-sm text-red-700">
              {error}
            </p>
          )}
        </div>
        <div className="flex gap-3">
          <button
            type="submit"
            disabled={disabled}
            className="flex-1 rounded-xl bg-emerald-700 px-6 py-3 font-medium text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
          >
            Найти
          </button>
          <button
            type="reset"
            disabled={disabled}
            className="flex-1 rounded-xl border border-slate-300 bg-white px-5 py-3 font-medium hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
          >
            Сбросить
          </button>
        </div>
      </div>
    </form>
  )
}
