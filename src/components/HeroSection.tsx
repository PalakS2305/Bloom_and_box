import { Link } from 'react-router-dom'

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-pine text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-2 md:items-center md:py-28">
        <div>
          <p className="font-body text-xs font-semibold uppercase tracking-[0.25em] text-gold-soft">
            Thoughtfully wrapped, always on time
          </p>
          <h1 className="mt-5 font-display text-4xl leading-[1.05] font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Gifts that feel
            <br />
            hand&#8209;picked, not
            <br />
            last&#8209;minute.
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-paper/75 sm:text-lg">
            Browse a small, considered edit of birthday, anniversary, and
            personalized gifts &mdash; every one of them ready to wrap and send
            in under a minute.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#gifts"
              className="focus-ring rounded-full bg-ribbon px-7 py-3 text-sm font-semibold text-paper transition-transform duration-200 hover:-translate-y-0.5 hover:bg-ribbon-deep"
            >
              Explore Gifts
            </a>
            <Link
              to="/favorites"
              className="focus-ring rounded-full border border-paper/30 px-7 py-3 text-sm font-semibold text-paper transition-colors duration-200 hover:border-paper hover:bg-paper/10"
            >
              View Favorites
            </Link>
          </div>
        </div>

        {/* Signature element: a stack of gift boxes tied with an unfurling ribbon */}
        <div className="relative mx-auto aspect-square w-full max-w-sm md:max-w-md">
          <svg viewBox="0 0 400 400" className="h-full w-full" role="img" aria-label="An illustration of wrapped gift boxes tied with a ribbon">
            <rect x="70" y="190" width="150" height="130" rx="8" fill="#F1E9D8" />
            <rect x="70" y="190" width="150" height="26" fill="#C1443A" />
            <rect x="132" y="190" width="26" height="130" fill="#C1443A" />

            <rect x="200" y="120" width="150" height="170" rx="8" fill="#FFFDF8" />
            <rect x="200" y="120" width="150" height="26" fill="#C79A46" />
            <rect x="262" y="120" width="26" height="170" fill="#C79A46" />

            <g className="origin-center animate-[spin_28s_linear_infinite]" style={{ transformBox: 'fill-box', transformOrigin: '275px 133px' }}>
              <path
                d="M275 133c-14-22-42-18-42 2 0 14 18 18 42 8 24 10 42 6 42-8 0-20-28-24-42-2Z"
                fill="#8A6C2E"
              />
            </g>

            <path
              d="M60 200c40-30 90-40 130-16"
              stroke="#9E332B"
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
              opacity="0.5"
            />
            <circle cx="330" cy="80" r="5" fill="#C79A46" opacity="0.8" />
            <circle cx="350" cy="230" r="4" fill="#C1443A" opacity="0.6" />
            <circle cx="55" cy="150" r="4" fill="#C79A46" opacity="0.6" />
          </svg>
        </div>
      </div>

      <div className="torn-edge h-6 w-full bg-paper sm:h-8" aria-hidden="true" />
    </section>
  )
}
