import { useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, Check, Info } from 'lucide-react'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import FormField from '@/components/ui/FormField'
import PasswordInput from '@/components/ui/PasswordInput'
import usePageTitle from '@/hooks/usePageTitle'
import { PAGE_SEO } from '@/config/seo'
import useAuth from '@/hooks/useAuth'
import { getPasswordChecks, validateRegisterForm } from '@/services/authService'
import { ROUTES } from '@/config/routes'
import catMoisturisers from '@/assets/images/cat-moisturisers.webp'

export default function Register() {
  usePageTitle(PAGE_SEO.register.title, PAGE_SEO.register.description)
  const navigate = useNavigate()
  const location = useLocation()
  const { registerDemo } = useAuth()

  const redirectTo = location.state?.from ?? ROUTES.account

  const [values, setValues] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    acceptedTerms: false,
  })
  const [errors, setErrors] = useState({})

  const firstNameRef = useRef(null)
  const lastNameRef = useRef(null)
  const emailRef = useRef(null)
  const passwordRef = useRef(null)
  const confirmPasswordRef = useRef(null)
  const acceptedTermsRef = useRef(null)

  const passwordChecks = getPasswordChecks(values.password)

  const updateField = (field, nextValue) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const result = validateRegisterForm(values)
    if (!result.isValid) {
      setErrors(result.errors)
      const refMap = {
        firstName: firstNameRef,
        lastName: lastNameRef,
        email: emailRef,
        password: passwordRef,
        confirmPassword: confirmPasswordRef,
        acceptedTerms: acceptedTermsRef,
      }
      refMap[result.firstInvalidField]?.current?.focus()
      return
    }

    setErrors({})
    registerDemo({
      firstName: values.firstName,
      lastName: values.lastName,
      email: values.email,
    })
    navigate(redirectTo, { replace: true })
  }

  return (
    <Container className="py-10 sm:py-16">
      <div className="grid overflow-hidden border border-wisteria/70 bg-white lg:grid-cols-12">
        {/* Left: Editorial image */}
        <div className="relative aspect-[16/10] overflow-hidden bg-lilac/35 lg:col-span-5 lg:aspect-auto lg:min-h-[680px]">
          <img
            src={catMoisturisers}
            alt="Open ÉLORA frosted lilac glass cream jar showing whipped lavender-ivory cream"
            width={800}
            height={1000}
            loading="eager"
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/15 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 p-6 text-mist sm:p-8">
            <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-lilac">
              ÉLORA Showcase
            </p>
            <p className="mt-2 font-display text-3xl leading-tight text-white">
              Begin your quiet skincare ritual.
            </p>
            <p className="mt-2 text-xs leading-relaxed text-lilac/90">
              Preview account creation in our frontend demo without submitting data to any server.
            </p>
          </div>
        </div>

        {/* Right: Registration form */}
        <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-7 lg:p-14">
          <div className="mx-auto w-full max-w-md">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-plum">
              Demo Registration
            </p>
            <h1 className="mt-2 font-display text-4xl text-ink sm:text-5xl">Create account</h1>

            <div className="mt-4 flex items-start gap-2.5 border border-wisteria/60 bg-mist/70 p-3.5 text-xs leading-relaxed text-ink-soft">
              <Info size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-plum" />
              <p>
                Frontend demonstration only: no real account is created, nothing is sent to a
                server, and passwords are never saved.
              </p>
            </div>

            <form noValidate onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                  id="reg-first-name"
                  label="First name"
                  value={values.firstName}
                  onChange={(e) => updateField('firstName', e.target.value)}
                  error={errors.firstName}
                  autoComplete="given-name"
                  required
                  inputRef={firstNameRef}
                />

                <FormField
                  id="reg-last-name"
                  label="Last name"
                  value={values.lastName}
                  onChange={(e) => updateField('lastName', e.target.value)}
                  error={errors.lastName}
                  autoComplete="family-name"
                  required
                  inputRef={lastNameRef}
                />
              </div>

              <FormField
                id="reg-email"
                label="Email address"
                type="email"
                value={values.email}
                onChange={(e) => updateField('email', e.target.value)}
                error={errors.email}
                placeholder="you@example.com"
                autoComplete="email"
                required
                inputRef={emailRef}
              />

              <PasswordInput
                id="reg-password"
                label="Password"
                value={values.password}
                onChange={(e) => updateField('password', e.target.value)}
                error={errors.password}
                autoComplete="new-password"
                required
                inputRef={passwordRef}
              />

              {/* Password requirement indicator */}
              <ul
                aria-label="Password requirements"
                className="grid grid-cols-2 gap-x-4 gap-y-1.5 border border-wisteria/50 bg-mist/40 p-3 text-xs"
              >
                {passwordChecks.map((check) => (
                  <li
                    key={check.id}
                    className={`flex items-center gap-1.5 ${
                      check.met ? 'font-medium text-plum' : 'text-ink-soft'
                    }`}
                  >
                    <Check
                      size={13}
                      aria-hidden="true"
                      className={check.met ? 'text-plum' : 'text-wisteria'}
                    />
                    <span>{check.label}</span>
                  </li>
                ))}
              </ul>

              <PasswordInput
                id="reg-confirm-password"
                label="Confirm password"
                value={values.confirmPassword}
                onChange={(e) => updateField('confirmPassword', e.target.value)}
                error={errors.confirmPassword}
                autoComplete="new-password"
                required
                inputRef={confirmPasswordRef}
              />

              {/* Terms acknowledgement */}
              <div>
                <label className="group flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-ink-soft">
                  <span className="relative mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center">
                    <input
                      ref={acceptedTermsRef}
                      type="checkbox"
                      checked={values.acceptedTerms}
                      onChange={(e) => updateField('acceptedTerms', e.target.checked)}
                      aria-invalid={Boolean(errors.acceptedTerms)}
                      className="peer sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-4 w-4 items-center justify-center rounded-sm border transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-plum ${
                        values.acceptedTerms
                          ? 'border-plum bg-plum text-white'
                          : 'border-wisteria bg-white group-hover:border-plum'
                      }`}
                    >
                      {values.acceptedTerms && <Check size={11} strokeWidth={2.5} />}
                    </span>
                  </span>
                  <span>
                    I understand this is an illustrative ÉLORA frontend demo and no real member
                    account or personal data storage occurs.
                  </span>
                </label>

                {errors.acceptedTerms && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-ink">
                    {errors.acceptedTerms}
                  </p>
                )}
              </div>

              <Button type="submit" className="mt-2 w-full">
                <span>Create Demo Account</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </form>

            <p className="mt-7 border-t border-wisteria/50 pt-5 text-sm text-ink-soft">
              Already have a demo session?{' '}
              <Link
                to={ROUTES.login}
                state={{ from: redirectTo }}
                className="font-medium text-plum underline decoration-wisteria underline-offset-4 hover:decoration-plum"
              >
                Log in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </Container>
  )
}
