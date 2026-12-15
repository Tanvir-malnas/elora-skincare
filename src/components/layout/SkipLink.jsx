// Hidden until a keyboard user presses Tab, then lets them jump past the navbar.
export default function SkipLink() {
  return (
    <a
      href="#main"
      className="fixed left-4 top-4 z-[60] -translate-y-20 bg-plum px-4 py-2 text-sm text-white transition-transform focus:translate-y-0"
    >
      Skip to main content
    </a>
  )
}
