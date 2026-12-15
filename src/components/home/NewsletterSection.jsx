import { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import Container from '@/components/ui/Container'
import Reveal from '@/components/ui/Reveal'
import Button from '@/components/ui/Button'
import { NEWSLETTER_DATA } from '@/data/home'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [submittedEmail, setSubmittedEmail] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmed = email.trim()
    if (!trimmed) {
      setError('Please enter your email address.')
      return
    }
    if (!EMAIL_PATTERN.test(trimmed)) {
      setError('Please enter a valid email address (for example, name@domain.com).')
      return
    }
    setError('')
    setSubmittedEmail(trimmed)
    setEmail('')
  }

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="border-t border-wisteria/60 bg-lilac/55 py-16 sm:py-24"
    >
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-plum">
            {NEWSLETTER_DATA.eyebrow}
          </p>
          <h2
            id="newsletter-heading"
            className="mt-3 font-display text-3xl text-ink sm:text-4xl lg:text-[2.75rem]"
          >
            {NEWSLETTER_DATA.title}
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-ink-soft sm:text-base">
            {NEWSLETTER_DATA.description}
          </p>

          {submittedEmail ? (
            <div
              role="status"
              aria-live="polite"
              className="mx-auto mt-8 max-w-lg border border-plum/40 bg-white px-6 py-5 text-left"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2
                  size={20}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-plum"
                />
                <div>
                  <p className="text-sm font-medium text-ink">
                    Simulated subscription confirmed for {submittedEmail}
                  </p>
                  <p className="mt-1 text-xs text-ink-soft">
                    Thank you for testing the ÉLORA journal form. No email was transmitted.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedEmail('')}
                    className="mt-3 cursor-pointer text-xs font-medium uppercase tracking-[0.14em] text-plum underline decoration-wisteria underline-offset-4 hover:decoration-plum"
                  >
                    Try another address
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form
              noValidate
              onSubmit={handleSubmit}
              className="mx-auto mt-8 max-w-lg"
            >
              <div className="flex flex-col gap-3 sm:flex-row">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (error) setError('')
                  }}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? 'newsletter-error' : 'newsletter-demo-note'}
                  placeholder="you@example.com"
                  className="h-12 flex-1 rounded-sm border border-wisteria bg-white px-4 text-sm text-ink placeholder:text-ink-soft/75 focus:border-plum focus:outline-none"
                />
                <Button type="submit" className="shrink-0">
                  Join the journal
                </Button>
              </div>

              {error && (
                <p
                  id="newsletter-error"
                  role="alert"
                  className="mt-2.5 text-left text-xs font-medium text-ink"
                >
                  {error}
                </p>
              )}

              <p id="newsletter-demo-note" className="mt-3 text-xs text-ink-soft">
                {NEWSLETTER_DATA.demoNote}
              </p>
            </form>
          )}
        </Reveal>
      </Container>
    </section>
  )
}
