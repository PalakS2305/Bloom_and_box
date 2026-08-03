import type { Category } from '../types/product'

interface CategoryCardProps {
  category: Category
  onSelect: (id: Category['id']) => void
  active: boolean
}

export default function CategoryCard({ category, onSelect, active }: CategoryCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(category.id)}
      className="focus-ring group flex w-40 shrink-0 flex-col items-center gap-3 text-center sm:w-44"
      aria-pressed={active}
    >
      <span
        className={`flex h-20 w-20 items-center justify-center rounded-full font-display text-2xl font-semibold shadow-md transition-all duration-200 sm:h-24 sm:w-24 ${
          active
            ? 'bg-ribbon text-paper scale-105'
            : 'bg-card text-ribbon-deep group-hover:-translate-y-1 group-hover:shadow-lg'
        }`}
        style={{
          backgroundImage: active
            ? undefined
            : 'radial-gradient(circle at 30% 30%, rgba(0,0,0,0.03), transparent 60%)',
        }}
      >
        {category.seal}
      </span>
      <span>
        <span className="block font-display text-sm font-semibold text-ink sm:text-base">
          {category.label}
        </span>
        <span className="mt-1 block text-xs text-ink/55">{category.blurb}</span>
      </span>
    </button>
  )
}
