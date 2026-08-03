import { Link } from 'react-router-dom'
import type { Product } from '../types/product'
import { categories } from '../data/products'
import FavoriteButton from './FavoriteButton'

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

export default function ProductCard({ product }: { product: Product }) {
  const category = categories.find((c) => c.id === product.category)

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-card shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
      <span className="tag-hole" aria-hidden="true" />

      <div className="relative aspect-square w-full overflow-hidden bg-paper-warm">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute left-4 top-4 rounded-full bg-ink/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-paper">
            {product.badge}
          </span>
        )}
        <div className="absolute right-3 top-3">
          <FavoriteButton productId={product.id} />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        {category && (
          <span className="text-[11px] font-semibold uppercase tracking-wide text-ribbon-deep">
            {category.label}
          </span>
        )}
        <h3 className="font-display text-lg font-semibold leading-snug text-ink">
          {product.name}
        </h3>
        <p className="line-clamp-2 text-sm text-ink/60">{product.description}</p>

        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="font-display text-lg font-semibold text-pine">
            {currency.format(product.price)}
          </span>
          <Link
            to={`/product/${product.id}`}
            className="focus-ring rounded-full border border-ink/15 px-4 py-2 text-xs font-semibold text-ink transition-colors duration-200 hover:border-pine hover:bg-pine hover:text-paper"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  )
}
