import { Sparkles } from 'lucide-react'
import Button from '@/components/ui/Button'

export default function EmptyResults({ onReset }) {
  return (
    <div className="border border-wisteria/60 bg-white px-6 py-16 text-center sm:px-10">
      <span className="mx-auto inline-flex h-12 w-12 items-center justify-center border border-wisteria/60 bg-mist text-plum">
        <Sparkles size={20} strokeWidth={1.6} aria-hidden="true" />
      </span>
      <h2 className="mt-5 font-display text-3xl text-ink">No matching formulations</h2>
      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-soft">
        None of our current botanical essentials match all selected filters. Reset your filters to
        view the complete ÉLORA collection.
      </p>
      <div className="mt-7">
        <Button onClick={onReset} variant="secondary">
          Clear all filters
        </Button>
      </div>
    </div>
  )
}
