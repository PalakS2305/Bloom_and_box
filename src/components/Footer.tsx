export default function Footer() {
  return (
    <footer className="mt-20 border-t border-ink/10 bg-pine text-paper/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <span className="font-display text-lg font-semibold text-paper">Bloom &amp; Box</span>
          <p className="mt-1 max-w-sm text-sm text-paper/60">
            A small gift shop for people who put thought into the wrapping too.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm">
          <span className="text-paper/60">Birthday</span>
          <span className="text-paper/60">Anniversary</span>
          <span className="text-paper/60">Personalized</span>
          <span className="text-paper/60">For Him</span>
          <span className="text-paper/60">For Her</span>
        </div>
      </div>
      <div className="border-t border-paper/10 px-5 py-4 text-center text-xs text-paper/50 sm:px-8">
        Built as a portfolio project &middot; Mini Gift Shop
      </div>
    </footer>
  )
}
