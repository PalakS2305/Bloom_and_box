import { Link } from 'react-router-dom'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'
import { useFavorites } from '../context/FavoritesContext'
import { useAuth } from '../context/AuthContext'
import LoginButton from '../components/LoginButton'

export default function FavoritesPage() {
  const { favoriteIds } = useFavorites()
  const { user } = useAuth()
  const favoriteProducts = products.filter((p) => favoriteIds.includes(p.id))

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ribbon-deep">
        Saved for later
      </p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
        Your favorites
      </h1>

      {!user && (
        <div className="mt-6 flex flex-wrap items-center gap-4 rounded-2xl border border-gold/40 bg-paper-warm px-5 py-4">
          <p className="text-sm text-ink/70">
            Sign in to keep this list saved across your devices.
          </p>
          <LoginButton />
        </div>
      )}

      {favoriteProducts.length === 0 ? (
        <div className="mt-16 flex flex-col items-center text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-paper-warm text-ribbon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M12 20.5s-7.5-4.6-10.2-9.3C.2 8.1 1.6 4.6 5 3.7c2.1-.6 4.3.3 5.6 2.1a1.5 1.5 0 0 0 2.8 0c1.3-1.8 3.5-2.7 5.6-2.1 3.4.9 4.8 4.4 3.2 7.5C19.5 15.9 12 20.5 12 20.5Z" />
            </svg>
          </span>
          <p className="mt-4 font-display text-xl font-semibold text-ink">
            Nothing saved yet
          </p>
          <p className="mt-1 max-w-sm text-sm text-ink/60">
            Tap the heart on any gift to keep it here for later.
          </p>
          <Link
            to="/"
            className="focus-ring mt-6 rounded-full bg-pine px-6 py-3 text-sm font-semibold text-paper hover:bg-pine-deep"
          >
            Browse gifts
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {favoriteProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}
