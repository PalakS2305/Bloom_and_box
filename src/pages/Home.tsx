import { useMemo, useState } from 'react'
import HeroSection from '../components/HeroSection'
import CategoryCard from '../components/CategoryCard'
import ProductCard from '../components/ProductCard'
import { categories, products } from '../data/products'
import type { CategoryId } from '../types/product'

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<CategoryId | 'all'>('all')

  const visibleProducts = useMemo(
    () =>
      activeCategory === 'all'
        ? products
        : products.filter((p) => p.category === activeCategory),
    [activeCategory],
  )

  function handleSelect(id: CategoryId) {
    setActiveCategory((current) => (current === id ? 'all' : id))
  }

  return (
    <>
      <HeroSection />

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ribbon-deep">
              Browse by occasion
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-ink sm:text-3xl">
              Featured categories
            </h2>
          </div>
        </div>
        <div className="-mx-5 flex gap-6 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-5 sm:gap-4 sm:overflow-visible sm:px-0">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              onSelect={handleSelect}
              active={activeCategory === category.id}
            />
          ))}
        </div>
      </section>

      <section id="gifts" className="mx-auto max-w-6xl scroll-mt-20 px-5 pb-20 sm:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ribbon-deep">
              The edit
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-ink sm:text-3xl">
              {activeCategory === 'all'
                ? 'All gifts'
                : categories.find((c) => c.id === activeCategory)?.label}
            </h2>
          </div>
          {activeCategory !== 'all' && (
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className="focus-ring rounded-full border border-ink/15 px-4 py-2 text-xs font-semibold text-ink/70 transition-colors hover:border-pine hover:text-pine"
            >
              Clear filter
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  )
}
