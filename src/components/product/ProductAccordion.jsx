import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { SHIPPING_POLICY } from '@/config/site'
import { getCategoryLabel, getConcernLabel } from '@/services/productService'

export default function ProductAccordion({ product }) {
  const [openId, setOpenId] = useState('ingredients')

  const sections = [
    {
      id: 'ingredients',
      title: 'Ingredients',
      content: (
        <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink-soft">
          {product.ingredients.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ),
    },
    {
      id: 'usage',
      title: 'How to Use',
      content: (
        <p className="text-sm leading-relaxed text-ink-soft">{product.usageInstructions}</p>
      ),
    },
    {
      id: 'info',
      title: 'Product Information',
      content: (
        <dl className="grid grid-cols-1 gap-2.5 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs uppercase tracking-[0.14em] text-ink-soft">Category</dt>
            <dd className="mt-0.5 text-ink">{getCategoryLabel(product.category)}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.14em] text-ink-soft">Volume</dt>
            <dd className="mt-0.5 text-ink">{product.volume}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs uppercase tracking-[0.14em] text-ink-soft">Suited For</dt>
            <dd className="mt-0.5 text-ink">
              {product.concerns.map(getConcernLabel).join(' · ')}
            </dd>
          </div>
        </dl>
      ),
    },
    {
      id: 'shipping',
      title: 'Shipping & Returns (Demo Info)',
      content: (
        <div className="space-y-2 text-sm leading-relaxed text-ink-soft">
          <p>{SHIPPING_POLICY.demoNote}</p>
          <p>
            Because ÉLORA is a frontend showcase storefront, no physical shipments, returns or
            payments are processed.
          </p>
        </div>
      ),
    },
  ]

  return (
    <div className="border-t border-wisteria/60">
      {sections.map((section) => {
        const isOpen = openId === section.id
        return (
          <div key={section.id} className="border-b border-wisteria/60">
            <h3>
              <button
                type="button"
                id={`accordion-btn-${section.id}`}
                aria-expanded={isOpen}
                aria-controls={`accordion-panel-${section.id}`}
                onClick={() => setOpenId(isOpen ? null : section.id)}
                className="flex w-full cursor-pointer items-center justify-between py-4 text-left font-sans text-xs font-medium uppercase tracking-[0.16em] text-ink transition-colors hover:text-plum"
              >
                <span>{section.title}</span>
                <ChevronDown
                  size={16}
                  aria-hidden="true"
                  className={`text-ink-soft transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-plum' : ''
                  }`}
                />
              </button>
            </h3>
            {isOpen && (
              <div
                id={`accordion-panel-${section.id}`}
                role="region"
                aria-labelledby={`accordion-btn-${section.id}`}
                className="pb-5"
              >
                {section.content}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
