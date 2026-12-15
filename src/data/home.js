import heroLavender from '@/assets/images/hero-lavender.webp'
import heroRadiance from '@/assets/images/hero-radiance.webp'
import editorialEvening from '@/assets/images/editorial-evening.webp'
import routineRitual from '@/assets/images/routine-ritual.webp'
import catCleansers from '@/assets/images/cat-cleansers.webp'
import catSerums from '@/assets/images/cat-serums.webp'
import catMoisturisers from '@/assets/images/cat-moisturisers.webp'
import catNightCare from '@/assets/images/cat-night-care.webp'
import { ROUTES } from '@/config/routes'
import { SHIPPING_POLICY } from '@/config/site'
import { formatPrice } from '@/utils/formatPrice'

const FREE_SHIPPING_TEXT = formatPrice(SHIPPING_POLICY.freeThreshold)

export const ANNOUNCEMENTS = [
  `Complimentary Pan-India delivery on orders above ${FREE_SHIPPING_TEXT} — Demo Storefront`,
  'Evening Calm Edit: Discover our lavender & oat botanical rituals',
  'Demo Showcase: Products, reviews, coupons & newsletter are illustrative mock content',
]

export const HERO_SLIDES = [
  {
    id: 'lavender-serenity',
    theme: 'light',
    eyebrow: 'Lavender Serenity Collection',
    title: 'Calm Skin.',
    titleAccent: 'Confident You.',
    subtitle:
      'Discover the beauty of slowing down. Thoughtfully crafted skincare for moments of calm, care and everyday radiance.',
    primaryCta: { label: 'Explore Collection', to: ROUTES.shop },
    secondaryCta: { label: 'Evening Ritual', to: '/#ritual' },
    caption: 'Featured: Wisteria Peptide Serum & Cloud Barrier Cream',
    image: {
      src: heroLavender,
      alt: 'ÉLORA frosted pale-lavender glass serum dropper bottle and frosted cream jar on travertine stone beside dried lavender sprigs in warm morning light',
      width: 1600,
      height: 900,
      objectPositionClass: 'object-[70%_center] lg:object-center',
    },
  },
  {
    id: 'evening-edit',
    theme: 'dark',
    eyebrow: 'The Evening Edit',
    title: 'Beauty Begins',
    titleAccent: 'at Dusk.',
    subtitle: 'Unwind with a little luxury. Discover your evening skincare ritual.',
    primaryCta: {
      label: 'Discover Night Care',
      to: `${ROUTES.shop}?category=night-care`,
    },
    secondaryCta: {
      label: 'Explore Bestsellers',
      to: `${ROUTES.shop}?sort=bestselling`,
    },
    caption: 'Featured: Midnight Plum Recovery Elixir & Overnight Balm',
    image: {
      src: editorialEvening,
      alt: 'ÉLORA deep plum frosted glass recovery oil bottle and matte amethyst balm jar on dark travertine beside still water ripples in twilight light',
      width: 1600,
      height: 900,
      objectPositionClass: 'object-[46%_center] lg:object-[62%_center]',
    },
  },
  {
    id: 'radiance-collection',
    theme: 'light',
    eyebrow: 'The Radiance Collection',
    title: 'Awaken Your',
    titleAccent: 'Natural Glow.',
    subtitle: 'A fresh beginning for your everyday beauty ritual.',
    primaryCta: {
      label: 'Shop Serums',
      to: `${ROUTES.shop}?category=serums`,
    },
    secondaryCta: {
      label: 'All Skincare',
      to: ROUTES.shop,
    },
    caption: 'Featured: Wisteria Peptide Serum & Silk Eye Contour Serum',
    image: {
      src: heroRadiance,
      alt: 'ÉLORA frosted pale-lavender glass serum bottle with glass pipette releasing a luminous clear serum drop in soft morning light',
      width: 1600,
      height: 900,
      objectPositionClass: 'object-[74%_center] lg:object-center',
    },
  },
]

// Neutral brand pillars without unverified medical or clinical assertions.
export const BRAND_BENEFITS = [
  {
    id: 'botanical-craft',
    title: 'Botanical Serenity',
    description: 'Steam-distilled lavender hydrosol and oat extracts in balanced textures.',
    icon: 'Flower2',
  },
  {
    id: 'barrier-friendly',
    title: 'Gentle Rituals',
    description: 'Designed around unhurried, low-friction layering for daily comfort.',
    icon: 'Droplets',
  },
  {
    id: 'mindful-vessels',
    title: 'Frosted Glass Vessels',
    description: 'Tactile lilac-tinted glass packaging created to sit calmly on your vanity.',
    icon: 'Sparkles',
  },
  {
    id: 'complimentary-shipping',
    title: 'Complimentary Delivery',
    description: `Free standard shipping across India on orders over ${FREE_SHIPPING_TEXT} (demo threshold).`,
    icon: 'Truck',
  },
]

export const CATEGORIES = [
  {
    id: 'cleansers',
    name: 'Cleansers & Mists',
    subtitle: 'Soften & prepare',
    countLabel: '2 formulas',
    to: `${ROUTES.shop}?category=cleansers`,
    image: {
      src: catCleansers,
      alt: 'ÉLORA frosted lavender glass pump cleanser bottle on travertine stone with soft botanical shadows',
      width: 800,
      height: 1000,
    },
  },
  {
    id: 'serums',
    name: 'Serums',
    subtitle: 'Concentrated dew',
    countLabel: '2 formulas',
    to: `${ROUTES.shop}?category=serums`,
    image: {
      src: catSerums,
      alt: 'ÉLORA frosted lavender glass serum bottle with glass pipette releasing a clear drop on pale stone',
      width: 800,
      height: 1000,
    },
  },
  {
    id: 'moisturisers',
    name: 'Moisturisers',
    subtitle: 'Cushion & seal',
    countLabel: '2 formulas',
    to: `${ROUTES.shop}?category=moisturisers`,
    image: {
      src: catMoisturisers,
      alt: 'Open ÉLORA frosted pale-lilac glass cream jar showing whipped lavender-ivory cream beside its brushed plum lid',
      width: 800,
      height: 1000,
    },
  },
  {
    id: 'night-care',
    name: 'Night Care',
    subtitle: 'Unwind overnight',
    countLabel: '2 formulas',
    to: `${ROUTES.shop}?category=night-care`,
    image: {
      src: catNightCare,
      alt: 'ÉLORA deep plum overnight balm jar and frosted lavender facial mist on cool slate stone',
      width: 800,
      height: 1000,
    },
  },
]

export const EDITORIAL_CAMPAIGN = {
  eyebrow: 'The Evening Edit',
  title: 'Night belongs to quiet restoration.',
  description:
    'When the day slows down, trade multi-step urgency for two deliberate textures: cold-pressed plum kernel oil pressed gently beneath a cooling amethyst cushion.',
  cta: { label: 'Shop Night Care', to: `${ROUTES.shop}?category=night-care` },
  secondaryCta: { label: 'View Bestsellers', to: `${ROUTES.shop}?sort=bestselling` },
  image: {
    src: editorialEvening,
    alt: 'ÉLORA deep plum frosted glass recovery oil bottle and matte amethyst balm jar on dark travertine beside still water ripples',
    width: 1600,
    height: 900,
  },
}

export const SKIN_CONCERNS = [
  {
    id: 'sensitivity',
    number: '01',
    title: 'Reactive & Sensitive Skin',
    summary: 'Comforting oat flour and steam-distilled chamomile textures for calm-feeling skin.',
    keyIngredient: 'Colloidal Oat & Lavender Hydrosol',
    to: `${ROUTES.shop}?concern=sensitivity`,
  },
  {
    id: 'dryness',
    number: '02',
    title: 'Dehydration & Tightness',
    summary: 'Layered humectants and plant squalane to cushion dry patches without heaviness.',
    keyIngredient: 'Multi-Weight Hyaluronate & Squalane',
    to: `${ROUTES.shop}?concern=dryness`,
  },
  {
    id: 'dullness',
    number: '03',
    title: 'Fatigue & Dull Tone',
    summary: 'Silky peptide concentrates and botanical oils that leave complexions luminous.',
    keyIngredient: 'Tripeptides & Cold-Pressed Plum Oil',
    to: `${ROUTES.shop}?concern=dullness`,
  },
  {
    id: 'barrier-care',
    number: '04',
    title: 'Compromised Moisture Barrier',
    summary: 'Ceramide-rich emulsions and rich night balms crafted for supportive daily replenishment.',
    keyIngredient: 'Ceramide NP & Meadowfoam Seed',
    to: `${ROUTES.shop}?concern=barrier-care`,
  },
]

export const ROUTINE_DATA = {
  eyebrow: 'Three-Minute Ritual',
  title: 'Less haste. Better skin days.',
  description:
    'ÉLORA is designed as an intuitive three-step sequence — cleanse softly, press in concentrated dew, and seal with cushiony moisture.',
  image: {
    src: routineRitual,
    alt: 'Three ÉLORA frosted lilac skincare vessels—cream jar, dropper serum and pump cleanser—arranged on honed travertine stone',
    width: 1000,
    height: 1250,
  },
  steps: [
    {
      step: '01',
      phase: 'Cleanse',
      time: 'AM & PM · 45 seconds',
      productId: 'elora-velvet-cleanser',
      productName: 'Velvet Oat Cleanser',
      note: 'Lift impurities with a silky oat milk emulsion that leaves zero tight finish.',
    },
    {
      step: '02',
      phase: 'Treat',
      time: 'AM & PM · 30 seconds',
      productId: 'elora-peptide-serum',
      productName: 'Wisteria Peptide Serum',
      note: 'Press three drops onto misted skin while damp for weightless bounce.',
    },
    {
      step: '03',
      phase: 'Seal',
      time: 'AM / PM Finish',
      productId: 'elora-barrier-cream',
      productName: 'Cloud Barrier Cream',
      note: 'Lock in hydration with whipped ceramides and squalane, or pair with Midnight Plum Elixir at night.',
    },
  ],
}

export const TESTIMONIALS_DATA = {
  eyebrow: 'Demo Community Notes',
  title: 'Quiet praise from our showcase',
  disclaimer:
    'Illustrative demo reviews only — ÉLORA is a concept storefront and these reflections are fictional preview content.',
  items: [
    {
      id: 'rev-ananya',
      quote:
        'The Velvet Oat Cleanser feels like cool silk at the end of a humid Mumbai commute. My skin never feels stripped afterward.',
      author: 'Ananya R.',
      location: 'Mumbai · Illustrative Demo Review',
      productName: 'Velvet Oat Cleanser',
    },
    {
      id: 'rev-meera',
      quote:
        'Wisteria Peptide Serum layers seamlessly under sunscreen without pilling, and the frosted lilac bottle looks serene on my shelf.',
      author: 'Meera K.',
      location: 'Bengaluru · Illustrative Demo Review',
      productName: 'Wisteria Peptide Serum',
    },
    {
      id: 'rev-diya',
      quote:
        'Two drops of Midnight Plum Recovery Elixir over Cloud Barrier Cream has turned my bedtime routine into five calm minutes I genuinely look forward to.',
      author: 'Diya S.',
      location: 'New Delhi · Illustrative Demo Review',
      productName: 'Midnight Plum Recovery Elixir',
    },
  ],
}

export const NEWSLETTER_DATA = {
  eyebrow: 'The ÉLORA Journal',
  title: 'Receive seasonal ritual notes & quiet previews.',
  description:
    'Occasional dispatches on calm skin routines, small-batch drops and early showcase access. No spam, ever.',
  demoNote: 'Demo form: submissions are simulated locally and nothing is sent to a server.',
}
