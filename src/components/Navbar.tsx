import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useFavorites } from '../context/FavoritesContext'
import LoginButton from './LoginButton'
import UserProfile from './UserProfile'

const links = [
  { to: '/', label: 'Home' },
  { to: '/#gifts', label: 'Shop' },
  { to: '/favorites', label: 'Favorites' },
]

export default function Navbar() {
  const { user } = useAuth()
  const { favoriteIds } = useFavorites()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link to="/" className="focus-ring flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-pine text-paper">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="3" y="9" width="18" height="11" rx="1.5" />
              <path d="M3 9v-2a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2" />
              <path d="M12 5c-1.8 0-3-1.2-3-2.5S9.9 1 11 1c1.4 0 1 2 1 4Z" />
              <path d="M12 5c1.8 0 3-1.2 3-2.5S14.1 1 13 1c-1.4 0-1 2-1 4Z" />
              <path d="M12 9v11" />
            </svg>
          </span>
          <span className="font-display text-xl font-semibold tracking-tight text-ink">
            Bloom &amp; Box
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              className={({ isActive }) =>
                `focus-ring relative text-sm font-medium text-ink/70 transition-colors hover:text-ink ${
                  isActive ? 'text-ink' : ''
                }`
              }
            >
              {link.label}
              {link.label === 'Favorites' && favoriteIds.length > 0 && (
                <span className="absolute -right-4 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-ribbon px-1 text-[10px] font-semibold text-paper">
                  {favoriteIds.length}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          {user ? <UserProfile /> : <LoginButton />}
        </div>

        <button
          type="button"
          className="focus-ring flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 md:hidden"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-ink/10 bg-paper px-5 pb-5 pt-3 md:hidden">
          <nav className="flex flex-col gap-3">
            {links.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className="focus-ring flex items-center justify-between rounded-lg px-2 py-2 text-sm font-medium text-ink/80 hover:bg-paper-warm"
              >
                {link.label}
                {link.label === 'Favorites' && favoriteIds.length > 0 && (
                  <span className="rounded-full bg-ribbon px-2 py-0.5 text-[10px] font-semibold text-paper">
                    {favoriteIds.length}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>
          <div className="mt-4">{user ? <UserProfile /> : <LoginButton />}</div>
        </div>
      )}
    </header>
  )
}
