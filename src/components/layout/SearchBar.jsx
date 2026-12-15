import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import Container from '@/components/ui/Container'
import { ROUTES } from '@/config/routes'

export default function SearchBar({ onClose }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleSubmit = (event) => {
    event.preventDefault()
    const term = query.trim()
    navigate(term ? `${ROUTES.shop}?q=${encodeURIComponent(term)}` : ROUTES.shop)
    onClose()
  }

  return (
    <div className="border-t border-wisteria/60 bg-mist">
      <Container>
        <form role="search" onSubmit={handleSubmit} className="flex h-16 items-center gap-3">
          <Search size={18} aria-hidden="true" className="shrink-0 text-ink-soft" />
          <label htmlFor="site-search" className="sr-only">Search products</label>
          <input
            id="site-search"
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Escape' && onClose()}
            placeholder="Search cleansers, serums, moisturisers"
            className="h-full flex-1 bg-transparent font-display text-xl text-ink placeholder:text-ink-soft focus:outline-none sm:text-2xl"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="cursor-pointer p-2 text-ink-soft transition-colors hover:text-ink"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </form>
      </Container>
    </div>
  )
}
