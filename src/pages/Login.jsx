import { useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Info, Sparkles } from 'lucide-react'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import FormField from '@/components/ui/FormField'
import PasswordInput from '@/components/ui/PasswordInput'
import usePageTitle from '@/hooks/usePageTitle'
import { PAGE_SEO } from '@/config/seo'
import useAuth from '@/hooks/useAuth'
import { DEMO_ACCOUNT, validateLoginForm } from '@/services/authService'
import { ROUTES } from '@/config/routes'
import routineRitual from '@/assets/images/routine-ritual.webp'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Login() {
  usePageTitle(PAGE_SEO.login.title, PAGE_SEO.login.description)
  const navigate = useNavigate()
  const location = useLocation()
  const { user, isSignedIn, signInDemo, signInWithDemoAccount, signOut } = useAuth()

  const redirectTo = location.state?.from ?? ROUTES.account

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [forgotOpen, setForgotOpen] = useState(false)
  const [resetEmail, setResetEmail] = useState('')
  const [resetError, setResetError] = useState('')
  const [resetSentTo, setResetSentTo] = useState('')

  const emailRef = useRef(null)
  const passwordRef = useRef(null)

  const handleSubmit = (event) => {
    event.preventDefault()
    const result = validateLoginForm({ email, password })
    if (!result.isValid) {
      setErrors(result.errors)
      if (result.firstInvalidField === 'email') emailRef.current?.focus()
      else if (result.firstInvalidField === 'password') passwordRef.current?.focus()
      return
    }

    setErrors({})
    signInDemo({ email })
    navigate(redirectTo, { replace: true })
  }

  const handleDemoAccountSignIn = () => {
    signInWithDemoAccount()
    navigate(redirectTo, { replace: true })
  }

  const handleForgotSubmit = (event) => {
    event.preventDefault()
    const trimmed = resetEmail.trim()
    if (!trimmed || !EMAIL_PATTERN.test(trimmed)) {
      setResetError('Please enter a valid email address for the demo reset notice.')
      return
    }
    setResetError('')
    setResetSentTo(trimmed)
    setResetEmail('')
  }

  return (
    <Container className="py-10 sm:py-16">
      <div className="grid overflow-hidden border border-wisteria/70 bg-white lg:grid-cols-12">
        {/* Left: Editorial luxury photography */}
        <div className="relative aspect-[16/10] overflow-hidden bg-lilac/35 lg:col-span-5 lg:aspect-auto lg:min-h-[620px]">
          <img
            src={routineRitual}
            alt="Three ÉLORA frosted lilac skincare vessels arranged on pale travertine stone"
            width={1000}
            height={1250}
            loading="eager"
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/15 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 p-6 text-mist sm:p-8">
            <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-lilac">
              Lavender Serenity
            </p>
            <p className="mt-2 font-display text-3xl leading-tight text-white">
              Calm Skin. Confident You.
            </p>
            <p className="mt-2 text-xs leading-relaxed text-lilac/90">
              Sign in with our demo member profile or continue straight to guest checkout.
            </p>
          </div>
        </div>

        {/* Right: Demo login form */}
        <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-7 lg:p-14">
          <div className="mx-auto w-full max-w-md">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-plum">
              Member Access (Demo)
            </p>
            <h1 className="mt-2 font-display text-4xl text-ink sm:text-5xl">Welcome back</h1>

            <div className="mt-4 flex items-start gap-2.5 border border-wisteria/60 bg-mist/70 p-3.5 text-xs leading-relaxed text-ink-soft">
              <Info size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-plum" />
              <p>
                Frontend demonstration only: no real authentication occurs, and no passwords,
                tokens or credentials are stored in your browser.
              </p>
            </div>

            {isSignedIn ? (
              <div className="mt-8 space-y-5 border border-wisteria/70 bg-mist/40 p-6">
                <p className="text-xs uppercase tracking-[0.16em] text-plum">Active Demo Session</p>
                <p className="font-display text-2xl text-ink">
                  Signed in as {user.displayName}
                </p>
                <p className="text-sm text-ink-soft">{user.email}</p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Button to={ROUTES.account}>Go to account</Button>
                  <Button onClick={signOut} variant="secondary">
                    Sign out
                  </Button>
                </div>
              </div>
            ) : (
              <>
                {/* One-click demo account option */}
                <div className="mt-6 border border-wisteria/70 bg-lilac/25 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink">
                        Quick Demo Account
                      </p>
                      <p className="mt-0.5 text-xs text-ink-soft">
                        {DEMO_ACCOUNT.firstName} {DEMO_ACCOUNT.lastName} · {DEMO_ACCOUNT.email}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleDemoAccountSignIn}
                      className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-sm border border-plum bg-white px-3.5 text-xs font-medium uppercase tracking-[0.12em] text-plum transition-colors hover:bg-plum hover:text-white"
                    >
                      <Sparkles size={13} aria-hidden="true" />
                      <span>Use Demo Account</span>
                    </button>
                  </div>
                </div>

                <form noValidate onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <FormField
                    id="login-email"
                    label="Email address"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      if (errors.email) setErrors((prev) => ({ ...prev, email: '' }))
                    }}
                    error={errors.email}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    inputRef={emailRef}
                  />

                  <PasswordInput
                    id="login-password"
                    label="Password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value)
                      if (errors.password) setErrors((prev) => ({ ...prev, password: '' }))
                    }}
                    error={errors.password}
                    autoComplete="current-password"
                    required
                    inputRef={passwordRef}
                  />

                  <div className="flex items-center justify-between text-xs">
                    <button
                      type="button"
                      onClick={() => {
                        setForgotOpen((prev) => !prev)
                        setResetSentTo('')
                        setResetError('')
                      }}
                      className="cursor-pointer text-plum underline decoration-wisteria underline-offset-4 hover:decoration-plum"
                    >
                      Forgot password?
                    </button>
                    <Link
                      to={ROUTES.shop}
                      className="text-ink-soft transition-colors hover:text-ink"
                    >
                      Continue shopping
                    </Link>
                  </div>

                  <Button type="submit" className="w-full">
                    <span>Demo Sign In</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Button>
                </form>

                {/* Simulated forgot password panel */}
                {forgotOpen && (
                  <div className="mt-5 border border-wisteria/70 bg-mist/60 p-4">
                    <p className="text-xs font-medium uppercase tracking-[0.14em] text-ink">
                      Simulated Password Reset
                    </p>
                    <p className="mt-1 text-xs text-ink-soft">
                      Demo only — no email is sent and no password is updated.
                    </p>

                    {resetSentTo ? (
                      <div
                        role="status"
                        aria-live="polite"
                        className="mt-3 flex items-start gap-2 text-xs text-ink"
                      >
                        <CheckCircle2
                          size={15}
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-plum"
                        />
                        <span>
                          Simulated reset instructions prepared for{' '}
                          <span className="font-medium">{resetSentTo}</span>.
                        </span>
                      </div>
                    ) : (
                      <form noValidate onSubmit={handleForgotSubmit} className="mt-3 flex gap-2">
                        <label htmlFor="reset-email" className="sr-only">
                          Email for demo password reset
                        </label>
                        <input
                          id="reset-email"
                          type="email"
                          value={resetEmail}
                          onChange={(e) => {
                            setResetEmail(e.target.value)
                            if (resetError) setResetError('')
                          }}
                          placeholder="Enter your email"
                          aria-invalid={Boolean(resetError)}
                          className="h-9 min-w-0 flex-1 rounded-sm border border-wisteria bg-white px-3 text-xs text-ink focus:border-plum focus:outline-none"
                        />
                        <button
                          type="submit"
                          className="h-9 cursor-pointer rounded-sm border border-plum px-3 text-xs font-medium uppercase tracking-[0.12em] text-plum transition-colors hover:bg-plum hover:text-white"
                        >
                          Simulate
                        </button>
                      </form>
                    )}

                    {resetError && (
                      <p role="alert" className="mt-2 text-xs font-medium text-ink">
                        {resetError}
                      </p>
                    )}
                  </div>
                )}

                <p className="mt-7 border-t border-wisteria/50 pt-5 text-sm text-ink-soft">
                  New to ÉLORA?{' '}
                  <Link
                    to={ROUTES.register}
                    state={{ from: redirectTo }}
                    className="font-medium text-plum underline decoration-wisteria underline-offset-4 hover:decoration-plum"
                  >
                    Create a demo account
                  </Link>
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </Container>
  )
}
