import { Check } from 'lucide-react'
import { getOrderTrackingSteps } from '@/services/orderService'

export default function OrderTimeline({ order }) {
  const steps = getOrderTrackingSteps(order)

  return (
    <section
      aria-labelledby="tracking-timeline-heading"
      className="border border-wisteria/70 bg-white p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-wisteria/50 pb-4">
        <div>
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-plum">
            Simulated Tracking (Demo Preview)
          </p>
          <h2 id="tracking-timeline-heading" className="mt-1 font-display text-2xl text-ink sm:text-3xl">
            Fulfillment Progress
          </h2>
        </div>
        <p className="text-xs text-ink-soft">{order.estimatedWindow}</p>
      </div>

      <ol className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-5 sm:gap-3">
        {steps.map((step) => {
          const activeOrDone = step.completed || step.current
          return (
            <li
              key={step.label}
              aria-current={step.current ? 'step' : undefined}
              className="relative flex items-start gap-3 sm:flex-col sm:items-center sm:text-center"
            >
              <span
                className={`inline-flex h-8 w-8 shrink-0 items-center justify-center border text-xs font-medium transition-colors ${
                  step.current
                    ? 'border-plum bg-plum text-white'
                    : step.completed
                      ? 'border-plum bg-mist text-plum'
                      : 'border-wisteria/70 bg-white text-ink-soft'
                }`}
              >
                {activeOrDone ? <Check size={14} aria-hidden="true" /> : `0${step.stepNumber}`}
              </span>

              <div className="min-w-0">
                <p
                  className={`text-xs font-medium tracking-wide ${
                    activeOrDone ? 'text-ink' : 'text-ink-soft'
                  }`}
                >
                  {step.label}
                </p>
                {step.current && (
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.14em] text-plum">
                    Current Stage
                  </p>
                )}
              </div>
            </li>
          )
        })}
      </ol>

      <p className="mt-6 border-t border-wisteria/40 pt-4 text-xs leading-relaxed text-ink-soft">
        Simulated demonstration timeline only. No real warehouse processing, carrier dispatch,
        tracking number or physical delivery occurs.
      </p>
    </section>
  )
}
