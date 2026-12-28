import { NavLink } from 'react-router-dom'

interface NavigationProps {
  favoriteCount: number
}

export default function Navigation({ favoriteCount }: NavigationProps) {
  return (
    <nav aria-label="Основная навигация" className="mb-8 flex flex-wrap gap-2 border-b border-slate-200 pb-5">
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          `rounded-xl px-4 py-2 font-medium ${isActive ? 'bg-emerald-700 text-white' : 'text-slate-600 hover:bg-slate-100'}`
        }
      >
        Каталог
      </NavLink>
      <NavLink
        to="/favorites"
        className={({ isActive }) =>
          `rounded-xl px-4 py-2 font-medium ${isActive ? 'bg-emerald-700 text-white' : 'text-slate-600 hover:bg-slate-100'}`
        }
      >
        Избранное <span aria-live="polite">({favoriteCount})</span>
      </NavLink>
    </nav>
  )
}
