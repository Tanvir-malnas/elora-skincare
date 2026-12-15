import prodVelvetCleanser from '@/assets/images/prod-velvet-cleanser.webp'
import prodPeptideSerum from '@/assets/images/prod-peptide-serum.webp'
import prodBarrierCream from '@/assets/images/prod-barrier-cream.webp'
import prodNightElixir from '@/assets/images/prod-night-elixir.webp'
import prodEyeConcentrate from '@/assets/images/prod-eye-concentrate.webp'
import prodBotanicalMist from '@/assets/images/prod-botanical-mist.webp'
import prodSleepMask from '@/assets/images/prod-sleep-mask.webp'
import prodOvernightBalm from '@/assets/images/prod-overnight-balm.webp'

/**
 * Mock product catalogue structured for Phase 3 REST API parity.
 * All prices are in INR; copy avoids unverified medical or clinical claims.
 */
export const PRODUCTS = [
  {
    id: 'elora-velvet-cleanser',
    slug: 'velvet-oat-cleanser',
    name: 'Velvet Oat Cleanser',
    subtitle: 'Low-foam soothing milk wash',
    description:
      'A cushiony, non-stripping milky cleanser suspended with colloidal oat and lavender hydrosol to lift daily residue while leaving skin soft and comfortable.',
    category: 'cleansers',
    concerns: ['sensitivity', 'dryness', 'barrier-care'],
    price: 1450,
    originalPrice: null,
    volume: '150 ml',
    images: [
      {
        src: prodVelvetCleanser,
        alt: 'ÉLORA Velvet Oat Cleanser in a frosted pale-lavender glass pump bottle on a studio pedestal',
        width: 800,
        height: 1000,
      },
    ],
    ingredients: [
      'Lavandula Angustifolia Flower Water',
      'Avena Sativa (Oat) Kernel Flour',
      'Glycerin',
      'Panthenol',
      'Chamomilla Recutita Extract',
    ],
    usageInstructions:
      'Massage one to two pumps onto damp skin with slow circular motions, then rinse gently with lukewarm water.',
    stock: 28,
    tags: ['bestseller', 'gentle', 'morning-evening'],
    isBestseller: true,
    isNewArrival: false,
  },
  {
    id: 'elora-peptide-serum',
    slug: 'wisteria-peptide-serum',
    name: 'Wisteria Peptide Serum',
    subtitle: 'Plumping botanical essence concentrate',
    description:
      'A weightless, silk-textured hydrating serum blending multi-weight hyaluronic acid, copper-free peptides and fermented botanical extracts for supple radiance.',
    category: 'serums',
    concerns: ['dullness', 'dryness', 'barrier-care'],
    price: 2450,
    originalPrice: 2750,
    volume: '30 ml',
    images: [
      {
        src: prodPeptideSerum,
        alt: 'ÉLORA Wisteria Peptide Serum in a frosted lilac glass dropper bottle with plum collar',
        width: 800,
        height: 1000,
      },
    ],
    ingredients: [
      'Sodium Hyaluronate',
      'Palmitoyl Tripeptide-1',
      'Wisteria Sinensis Extract',
      'Niacinamide',
      'Centella Asiatica Leaf Water',
    ],
    usageInstructions:
      'Press three drops across clean, slightly misted skin morning and evening before moisturiser.',
    stock: 19,
    tags: ['bestseller', 'hydrating', 'peptides'],
    isBestseller: true,
    isNewArrival: false,
  },
  {
    id: 'elora-barrier-cream',
    slug: 'cloud-barrier-cream',
    name: 'Cloud Barrier Cream',
    subtitle: 'Whipped ceramide & squalane cushion',
    description:
      'A whipped, breathable moisture cream formulated with plant-derived ceramides, olive squalane and soothing bisabolol to lock in lasting hydration.',
    category: 'moisturisers',
    concerns: ['dryness', 'barrier-care', 'sensitivity'],
    price: 2150,
    originalPrice: null,
    volume: '50 ml',
    images: [
      {
        src: prodBarrierCream,
        alt: 'ÉLORA Cloud Barrier Cream in a heavy frosted lilac glass jar with brushed plum-silver lid',
        width: 800,
        height: 1000,
      },
    ],
    ingredients: [
      'Squalane',
      'Ceramide NP',
      'Butyrospermum Parkii Butter',
      'Bisabolol',
      'Lavandula Angustifolia Oil',
    ],
    usageInstructions:
      'Warm a pearl-sized amount between fingertips and press evenly over face and neck as the final daytime step.',
    stock: 34,
    tags: ['bestseller', 'ceramides', 'daily-moisture'],
    isBestseller: true,
    isNewArrival: false,
  },
  {
    id: 'elora-night-elixir',
    slug: 'midnight-plum-recovery-elixir',
    name: 'Midnight Plum Recovery Elixir',
    subtitle: 'Cold-pressed botanical night oil',
    description:
      'A velvety dry-touch evening oil pairing cold-pressed plum kernel oil, sea buckthorn and calming blue tansy to nourish tired skin overnight.',
    category: 'night-care',
    concerns: ['dryness', 'dullness', 'barrier-care'],
    price: 2850,
    originalPrice: null,
    volume: '30 ml',
    images: [
      {
        src: prodNightElixir,
        alt: 'ÉLORA Midnight Plum Recovery Elixir in a deep plum-tinted glass dropper bottle',
        width: 800,
        height: 1000,
      },
    ],
    ingredients: [
      'Prunus Domestica Seed Oil',
      'Simmondsia Chinensis Seed Oil',
      'Tanacetum Annuum Flower Oil',
      'Tocopherol',
      'Hippophae Rhamnoides Oil',
    ],
    usageInstructions:
      'Warm two to three drops in the palms at night and gently press over your serum or mix into Cloud Barrier Cream.',
    stock: 14,
    tags: ['bestseller', 'evening-ritual', 'botanical-oil'],
    isBestseller: true,
    isNewArrival: true,
  },
  {
    id: 'elora-eye-concentrate',
    slug: 'silk-eye-contour-serum',
    name: 'Silk Eye Contour Serum',
    subtitle: 'Cooling peptide orbital fluid',
    description:
      'A sheer, fast-absorbing fluid infused with green tea caffeine, silk amino acids and soothing cornflower water to refresh the delicate eye area.',
    category: 'serums',
    concerns: ['dullness', 'sensitivity'],
    price: 1950,
    originalPrice: null,
    volume: '15 ml',
    images: [
      {
        src: prodEyeConcentrate,
        alt: 'ÉLORA Silk Eye Contour Serum in a slender frosted lilac pump bottle',
        width: 800,
        height: 1000,
      },
    ],
    ingredients: [
      'Centaurea Cyanus Flower Water',
      'Caffeine',
      'Silk Amino Acids',
      'Sodium Hyaluronate',
      'Escin',
    ],
    usageInstructions:
      'Tap a grain-of-rice amount along the orbital bone using your ring finger morning and night.',
    stock: 22,
    tags: ['eye-care', 'new-arrival'],
    isBestseller: false,
    isNewArrival: true,
  },
  {
    id: 'elora-botanical-mist',
    slug: 'dew-hydrosol-facial-mist',
    name: 'Dew Hydrosol Facial Mist',
    subtitle: 'Micro-fine lavender & neroli veil',
    description:
      'A delicate steam-distilled floral hydrosol mist that softens dry patches, prepares skin for serums and refreshes throughout the day.',
    category: 'cleansers',
    concerns: ['sensitivity', 'dryness', 'dullness'],
    price: 1250,
    originalPrice: null,
    volume: '100 ml',
    images: [
      {
        src: prodBotanicalMist,
        alt: 'ÉLORA Dew Hydrosol Facial Mist in a translucent frosted lavender spray bottle',
        width: 800,
        height: 1000,
      },
    ],
    ingredients: [
      'Lavandula Angustifolia Distillate',
      'Citrus Aurantium Amara Flower Water',
      'Betaine',
      'Aloe Barbadensis Leaf Juice',
    ],
    usageInstructions:
      'Hold twenty centimetres from the face, close your eyes, and mist two to three times after cleansing or over makeup.',
    stock: 41,
    tags: ['bestseller', 'toning', 'hydrating'],
    isBestseller: true,
    isNewArrival: false,
  },
  {
    id: 'elora-sleep-mask',
    slug: 'amethyst-overnight-cushion-mask',
    name: 'Amethyst Overnight Cushion Mask',
    subtitle: 'Cooling lavender gel-cream cocoon',
    description:
      'A bouncy lavender gel-cream sleeping mask enriched with snow mushroom polysaccharides and chamomile extract for dewy morning comfort.',
    category: 'night-care',
    concerns: ['dryness', 'dullness', 'sensitivity'],
    price: 2650,
    originalPrice: 2950,
    volume: '60 ml',
    images: [
      {
        src: prodSleepMask,
        alt: 'ÉLORA Amethyst Overnight Cushion Mask frosted lilac jar with matte plum lid and ceramic spatula',
        width: 800,
        height: 1000,
      },
    ],
    ingredients: [
      'Tremella Fuciformis Sporocarp Extract',
      'Panthenol',
      'Squalane',
      'Anthemis Nobilis Flower Extract',
      'Glycerin',
    ],
    usageInstructions:
      'Smooth an even layer with the ceramic spatula as the final evening step two to three nights a week.',
    stock: 16,
    tags: ['bestseller', 'sleeping-mask', 'new-arrival'],
    isBestseller: true,
    isNewArrival: true,
  },
  {
    id: 'elora-overnight-balm',
    slug: 'twilight-recovery-overnight-balm',
    name: 'Twilight Recovery Overnight Balm',
    subtitle: 'Rich botanical barrier salve',
    description:
      'A dense, cocooning night balm crafted with shea esters, meadowfoam seed oil and calming oat lipids to comfort wind-parched or reactive skin.',
    category: 'moisturisers',
    concerns: ['barrier-care', 'dryness', 'sensitivity'],
    price: 2950,
    originalPrice: null,
    volume: '50 ml',
    images: [
      {
        src: prodOvernightBalm,
        alt: 'ÉLORA Twilight Recovery Overnight Balm in a deep plum frosted glass jar on dark slate stone',
        width: 800,
        height: 1000,
      },
    ],
    ingredients: [
      'Limnanthes Alba Seed Oil',
      'Avena Sativa Kernel Oil',
      'Ceramide EOP',
      'Tocopheryl Acetate',
      'Lavandula Hybrida Extract',
    ],
    usageInstructions:
      'Melt a small fingertip scoop between warm palms and press onto cheeks, temples and dry zones before sleep.',
    stock: 11,
    tags: ['rich-balm', 'barrier-care', 'new-arrival'],
    isBestseller: false,
    isNewArrival: true,
  },
]

export const BESTSELLERS = PRODUCTS.filter((product) => product.isBestseller).slice(0, 6)
