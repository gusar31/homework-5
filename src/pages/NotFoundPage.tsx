import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <>
      <p className="mb-3 text-sm font-medium text-slate-600">404</p>
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Маршрут не найден</h1>
      <p className="mt-4 text-slate-600">Проверьте адрес или вернитесь в каталог товаров.</p>
      <Link to="/" className="mt-6 inline-block text-emerald-800 underline hover:text-emerald-700">
        В каталог
      </Link>
    </>
  )
}
