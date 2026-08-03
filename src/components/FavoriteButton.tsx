import { useFavorites } from '../context/FavoritesContext'

interface FavoriteButtonProps {
  productId: string
  size?: 'sm' | 'lg'
}

export default function FavoriteButton({ productId, size = 'sm' }: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const active = isFavorite(productId)
  const dimension = size === 'lg' ? 'h-11 w-11' : 'h-9 w-9'
  const iconSize = size === 'lg' ? 22 : 18

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        toggleFavorite(productId)
      }}
      aria-pressed={active}
      aria-label={active ? 'Remove from favorites' : 'Add to favorites'}
      className={`focus-ring group flex ${dimension} shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
        active
          ? 'border-ribbon bg-ribbon text-paper'
          : 'border-ink/15 bg-card text-ink hover:border-ribbon hover:text-ribbon'
      }`}
    >
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 24 24"
        fill={active ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth={active ? 0 : 1.8}
        className="transition-transform duration-200 group-active:scale-90"
      >
        <path d="M12 20.5s-7.5-4.6-10.2-9.3C.2 8.1 1.6 4.6 5 3.7c2.1-.6 4.3.3 5.6 2.1a1.5 1.5 0 0 0 2.8 0c1.3-1.8 3.5-2.7 5.6-2.1 3.4.9 4.8 4.4 3.2 7.5C19.5 15.9 12 20.5 12 20.5Z" />
      </svg>
    </button>
  )
}
