import type { Category, Product } from '../types/product'

export const categories: Category[] = [
  {
    id: 'birthday',
    label: 'Birthday Gifts',
    blurb: 'Candles, confetti, and a little chaos',
    seal: 'B',
  },
  {
    id: 'anniversary',
    label: 'Anniversary Gifts',
    blurb: 'For the years you keep choosing each other',
    seal: 'A',
  },
  {
    id: 'personalized',
    label: 'Personalized Gifts',
    blurb: 'Their name, their initials, their story',
    seal: 'P',
  },
  {
    id: 'for-him',
    label: 'Gifts for Him',
    blurb: 'Practical, sharp, and quietly thoughtful',
    seal: 'H',
  },
  {
    id: 'for-her',
    label: 'Gifts for Her',
    blurb: 'Small luxuries worth unwrapping',
    seal: 'S',
  },
]

export const products: Product[] = [
  {
    id: 'amber-candle',
    name: 'Amber & Oak Candle',
    description: 'Hand-poured soy candle in a reusable amber jar.',
    longDescription:
      'A slow-burning soy candle scented with warm amber, cedar, and a whisper of vanilla. Poured in small batches into a reusable amber glass jar that looks just as good holding pens once the wax runs out. Roughly 45 hours of burn time.',
    price: 799,
    category: 'birthday',
    image: 'https://picsum.photos/seed/amber-candle/700/700',
    badge: 'Bestseller',
  },
  {
    id: 'confetti-mug',
    name: 'Confetti Birthday Mug',
    description: 'Hand-painted stoneware mug with a confetti glaze.',
    longDescription:
      'A chunky stoneware mug dipped in a speckled confetti glaze, made for oversized birthday coffees. Dishwasher and microwave safe, holds 350ml, and comes nested in tissue paper inside a kraft gift box.',
    price: 549,
    category: 'birthday',
    image: 'https://picsum.photos/seed/confetti-mug/700/700',
  },
  {
    id: 'engraved-locket',
    name: 'Engraved Anniversary Locket',
    description: 'Sterling silver locket with a custom date engraving.',
    longDescription:
      'A sterling silver locket sized to hold two small photographs, engraved on the back with the date of your choosing. Comes on an adjustable 45cm chain, presented in a velvet ring box.',
    price: 2499,
    category: 'anniversary',
    image: 'https://picsum.photos/seed/engraved-locket/700/700',
    badge: 'Editor\'s pick',
  },
  {
    id: 'memory-jar',
    name: 'Fill-Your-Own Memory Jar',
    description: 'A glass jar with 50 slips for notes and memories.',
    longDescription:
      'A hand-lettered glass jar that ships with 50 blank slips of paper. Fill it with memories, inside jokes, or reasons you love them, one slip at a time, and open it together on the next anniversary.',
    price: 899,
    category: 'anniversary',
    image: 'https://picsum.photos/seed/memory-jar/700/700',
  },
  {
    id: 'initial-notebook',
    name: 'Monogrammed Leather Notebook',
    description: 'Refillable leather journal embossed with their initials.',
    longDescription:
      'A vegetable-tanned leather journal with a refillable dot-grid insert, embossed on the cover with up to three initials. The leather deepens in color the more it is used, so every notebook ages differently.',
    price: 1299,
    category: 'personalized',
    image: 'https://picsum.photos/seed/initial-notebook/700/700',
  },
  {
    id: 'name-necklace',
    name: 'Custom Name Necklace',
    description: 'Delicate gold-plated necklace with a script name plate.',
    longDescription:
      'A dainty gold-plated necklace featuring their name (or a word that matters to them) cut in a flowing script. Adjustable 40-45cm chain, arrives on a printed card ready for gifting.',
    price: 1799,
    category: 'personalized',
    image: 'https://picsum.photos/seed/name-necklace/700/700',
    badge: 'Popular',
  },
  {
    id: 'watch-strap',
    name: 'Classic Leather Watch',
    description: 'Minimal analog watch with a hand-stitched leather strap.',
    longDescription:
      'A slim-cased analog watch with a matte dial and a hand-stitched calfskin strap. Water resistant to 30m, with a two-year movement warranty. Comes in a magnetic-close gift box.',
    price: 3299,
    category: 'for-him',
    image: 'https://picsum.photos/seed/watch-strap/700/700',
  },
  {
    id: 'grooming-kit',
    name: 'Cedarwood Grooming Kit',
    description: 'Beard oil, balm, and comb in a canvas roll case.',
    longDescription:
      'A three-piece grooming set with cedarwood beard oil, a matching balm, and a sandalwood comb, packed into a rugged canvas roll case that fits neatly in a carry-on.',
    price: 1099,
    category: 'for-him',
    image: 'https://picsum.photos/seed/grooming-kit/700/700',
  },
  {
    id: 'silk-scarf',
    name: 'Hand-Rolled Silk Scarf',
    description: '100% mulberry silk scarf with a hand-rolled hem.',
    longDescription:
      'A square scarf woven from 100% mulberry silk, finished with a traditional hand-rolled hem. Printed with a botanical motif inspired by pressed garden flowers.',
    price: 1599,
    category: 'for-her',
    image: 'https://picsum.photos/seed/silk-scarf/700/700',
  },
  {
    id: 'jewelry-box',
    name: 'Velvet-Lined Jewelry Box',
    description: 'Compact wooden jewelry box with a velvet interior.',
    longDescription:
      'A compact wooden jewelry box finished in a soft matte lacquer, lined with velvet and fitted with a small mirror, ring rolls, and two necklace hooks. Great for travel.',
    price: 1899,
    category: 'for-her',
    image: 'https://picsum.photos/seed/jewelry-box/700/700',
    badge: 'New',
  },
]
