import type { RequestStatus } from '../types'

interface RequestStateProps {
  status: RequestStatus
}

export default function RequestState({ status }: RequestStateProps) {
  if (status === null) {
    return null
  }

  return (
    <p
      role={status === 'error' ? 'alert' : 'status'}
      className={`mt-8 rounded-2xl border p-8 text-center ${
        status === 'error'
          ? 'border-red-200 bg-red-50 text-red-700'
          : 'border-slate-200 bg-white text-slate-600'
      }`}
    >
      {status === 'loading' ? 'Загрузка товаров…' : 'Не удалось загрузить товары'}
    </p>
  )
}
