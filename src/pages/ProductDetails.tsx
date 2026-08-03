import { Link, useParams } from 'react-router-dom'
import { products, categories } from '../data/products'
import FavoriteButton from '../components/FavoriteButton'
import { useFavorites } from '../context/FavoritesContext'

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

export default function ProductDetails() {
  const { productId } = useParams<{ productId: string }>()
  const product = products.find((p) => p.id === productId)
  const { isFavorite } = useFavorites()

  if (!product) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-24 text-center sm:px-8">
        <p className="font-display text-2xl font-semibold text-ink">
          We couldn&apos;t find that gift.
        </p>
        <p className="mt-2 text-ink/60">It may have sold out or the link is off.</p>
        <Link
          to="/"
          className="focus-ring mt-6 inline-block rounded-full bg-pine px-6 py-3 text-sm font-semibold text-paper hover:bg-pine-deep"
        >
          Back to shop
        </Link>
      </div>
    )
  }

  const category = categories.find((c) => c.id === product.category)

  return (
    <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
      <Link
        to="/"
        className="focus-ring mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-ink/60 hover:text-ink"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M15 6l-6 6 6 6" />
        </svg>
        Back to shop
      </Link>

      <div className="grid gap-10 md:grid-cols-2 md:items-start">
        <div className="relative overflow-hidden rounded-3xl border border-ink/10 bg-paper-warm">
          <img src={product.image} alt={product.name} className="aspect-square w-full object-cover" />
          {product.badge && (
            <span className="absolute left-5 top-5 rounded-full bg-ink/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-paper">
              {product.badge}
            </span>
          )}
        </div>

        <div>
          {category && (
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-ribbon-deep">
              {category.label}
            </span>
          )}
          <h1 className="mt-3 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink/65">{product.longDescription}</p>

          <div className="mt-8 flex items-center gap-6">
            <span className="font-display text-3xl font-semibold text-pine">
              {currency.format(product.price)}
            </span>
            <span className="text-sm text-ink/50">Free wrapping included</span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <FavoriteButton productId={product.id} size="lg" />
            <span className="text-sm font-medium text-ink/70">
              {isFavorite(product.id) ? 'Saved to your favorites' : 'Add to your favorites'}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
