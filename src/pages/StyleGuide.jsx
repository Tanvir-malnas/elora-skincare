import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import usePageTitle from '@/hooks/usePageTitle'
import useCart from '@/hooks/useCart'
import useWishlist from '@/hooks/useWishlist'

const swatches = [
  { name: 'mist', hex: '#F3EFF8', note: 'Page background', dark: false },
  { name: 'lilac', hex: '#DDD2EA', note: 'Secondary background', dark: false },
  { name: 'wisteria', hex: '#B3A0CB', note: 'Accent, borders only', dark: false },
  { name: 'plum', hex: '#75618E', note: 'Buttons, links', dark: true },
  { name: 'ink', hex: '#342B43', note: 'Primary text', dark: true },
  { name: 'white', hex: '#FFFFFF', note: 'Cards, button text', dark: false },
]

// Developer-only page for checking the theme and the cart/wishlist wiring.
// Remove the route before launch.
export default function StyleGuide() {
  usePageTitle('Style guide')
  const { itemCount, addItem, clearCart } = useCart()
  const { count, toggle, clear } = useWishlist()

  return (
    <Container className="space-y-16 py-16">
      <header>
        <h1 className="text-6xl">Style guide</h1>
        <p className="mt-4 max-w-xl text-ink-soft">Developer page for checking the theme. Not part of the shopper experience.</p>
      </header>

      <section aria-labelledby="sg-colour">
        <h2 id="sg-colour" className="text-3xl">Colour</h2>
        <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {swatches.map((s) => (
            <li key={s.name}>
              <div
                className="h-24 border border-wisteria/60"
                style={{ backgroundColor: s.hex }}
                role="img"
                aria-label={`${s.name} swatch`}
              />
              <p className="mt-2 text-sm font-medium">{s.name} <span className="font-normal text-ink-soft">{s.hex}</span></p>
              <p className="text-xs text-ink-soft">{s.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="sg-type">
        <h2 id="sg-type" className="text-3xl">Typography</h2>
        <div className="mt-6 space-y-4">
          <p className="font-display text-7xl">Calm skin.</p>
          <p className="font-display text-4xl italic">Confident you.</p>
          <p className="max-w-prose text-ink-soft">
            DM Sans is used for body copy, product details and interface text. It stays quiet
            so the serif headings can carry the brand&apos;s personality.
          </p>
        </div>
      </section>

      <section aria-labelledby="sg-buttons">
        <h2 id="sg-buttons" className="text-3xl">Buttons</h2>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="link">Text link</Button>
          <Button disabled>Disabled</Button>
        </div>
      </section>

      <section aria-labelledby="sg-state">
        <h2 id="sg-state" className="text-3xl">Cart and wishlist wiring</h2>
        <p className="mt-4 max-w-xl text-sm text-ink-soft">
          These buttons use a fake product id to prove the navbar counts update and survive a page refresh.
          Clear them when you are done.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Button size="sm" onClick={() => addItem('demo-item')}>Add demo item to cart ({itemCount})</Button>
          <Button size="sm" variant="secondary" onClick={clearCart}>Clear cart</Button>
          <Button size="sm" onClick={() => toggle('demo-item')}>Toggle demo wishlist ({count})</Button>
          <Button size="sm" variant="secondary" onClick={clear}>Clear wishlist</Button>
        </div>
      </section>
    </Container>
  )
}
