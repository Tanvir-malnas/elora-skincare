import { Check } from 'lucide-react'

const STEPS = [
  { id: 1, label: 'Contact & Shipping' },
  { id: 2, label: 'Delivery & Payment' },
  { id: 3, label: 'Review & Place Order' },
]

export default function CheckoutStepper({ currentStep, onStepSelect }) {
  return (
    <nav aria-label="Checkout steps" className="border-b border-wisteria/60 pb-6">
      <ol className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        {STEPS.map((step) => {
          const completed = currentStep > step.id
          const active = currentStep === step.id
          const canJump = completed

          const badge = (
            <span
              className={`inline-flex h-7 w-7 shrink-0 items-center justify-center border text-xs font-medium ${
                completed
                  ? 'border-plum bg-plum text-white'
                  : active
                    ? 'border-plum bg-mist text-plum'
                    : 'border-wisteria/70 bg-white text-ink-soft'
              }`}
            >
              {completed ? <Check size={14} aria-hidden="true" /> : `0${step.id}`}
            </span>
          )

          return (
            <li key={step.id}>
              {canJump ? (
                <button
                  type="button"
                  onClick={() => onStepSelect(step.id)}
                  className="flex w-full cursor-pointer items-center gap-3 border border-wisteria/70 bg-white px-3.5 py-3 text-left transition-colors hover:border-plum"
                >
                  {badge}
                  <span className="min-w-0">
                    <span className="block text-[10px] uppercase tracking-[0.16em] text-plum">
                      Step 0{step.id} · Edit
                    </span>
                    <span className="block truncate text-xs font-medium text-ink">
                      {step.label}
                    </span>
                  </span>
                </button>
              ) : (
                <div
                  aria-current={active ? 'step' : undefined}
                  className={`flex items-center gap-3 border px-3.5 py-3 ${
                    active
                      ? 'border-plum bg-white'
                      : 'border-wisteria/50 bg-mist/60 opacity-75'
                  }`}
                >
                  {badge}
                  <span className="min-w-0">
                    <span className="block text-[10px] uppercase tracking-[0.16em] text-ink-soft">
                      Step 0{step.id}
                    </span>
                    <span className="block truncate text-xs font-medium text-ink">
                      {step.label}
                    </span>
                  </span>
                </div>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
