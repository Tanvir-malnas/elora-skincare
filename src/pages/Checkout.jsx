import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ChevronRight, Lock, ShieldCheck, ShoppingBag } from 'lucide-react'
import Container from '@/components/ui/Container'
import Button from '@/components/ui/Button'
import FormField from '@/components/ui/FormField'
import CheckoutStepper from '@/components/checkout/CheckoutStepper'
import CheckoutSummary from '@/components/checkout/CheckoutSummary'
import usePageTitle from '@/hooks/usePageTitle'
import { PAGE_SEO } from '@/config/seo'
import useCart from '@/hooks/useCart'
import useAuth from '@/hooks/useAuth'
import { ROUTES, orderConfirmationPath } from '@/config/routes'
import { SHIPPING_POLICY } from '@/config/site'
import { formatPrice } from '@/utils/formatPrice'
import {
  DELIVERY_OPTIONS,
  INDIAN_STATES,
  PAYMENT_OPTIONS,
  validateDeliveryPaymentStep,
  validateShippingStep,
} from '@/utils/checkoutValidation'
import { createDemoOrderSnapshot, saveDemoOrder } from '@/services/orderService'

export default function Checkout() {
  usePageTitle(PAGE_SEO.checkout.title, PAGE_SEO.checkout.description)
  const navigate = useNavigate()
  const { detailedItems, itemCount, pricing, appliedCoupon, clearCart } = useCart()
  const { user, isSignedIn } = useAuth()

  const [step, setStep] = useState(1)
  const [shipping, setShipping] = useState(() => ({
    fullName: user?.displayName ?? '',
    email: user?.email ?? '',
    mobile: '',
    address1: '',
    address2: '',
    city: '',
    state: '',
    pinCode: '',
    country: 'India',
  }))
  const [deliveryMethod, setDeliveryMethod] = useState('standard')
  const [paymentMethod, setPaymentMethod] = useState('cod')
  const [errors, setErrors] = useState({})
  const [orderError, setOrderError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [orderCompleted, setOrderCompleted] = useState(false)

  const submittedRef = useRef(false)
  const timerRef = useRef(null)
  const fullNameRef = useRef(null)
  const emailRef = useRef(null)
  const mobileRef = useRef(null)
  const address1Ref = useRef(null)
  const cityRef = useRef(null)
  const stateRef = useRef(null)
  const pinCodeRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

  const updateShippingField = (field, value) => {
    setShipping((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  const handleStep1Continue = (event) => {
    event.preventDefault()
    const result = validateShippingStep(shipping)
    if (!result.isValid) {
      setErrors(result.errors)
      const refMap = {
        fullName: fullNameRef,
        email: emailRef,
        mobile: mobileRef,
        address1: address1Ref,
        city: cityRef,
        state: stateRef,
        pinCode: pinCodeRef,
      }
      refMap[result.firstInvalidField]?.current?.focus()
      return
    }
    setErrors({})
    setStep(2)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleStep2Continue = (event) => {
    event.preventDefault()
    const result = validateDeliveryPaymentStep({ deliveryMethod, paymentMethod })
    if (!result.isValid) {
      setErrors(result.errors)
      return
    }
    setErrors({})
    setStep(3)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handlePlaceOrder = () => {
    if (isSubmitting || submittedRef.current) return

    const step1Check = validateShippingStep(shipping)
    if (!step1Check.isValid) {
      setErrors(step1Check.errors)
      setStep(1)
      return
    }

    const step2Check = validateDeliveryPaymentStep({ deliveryMethod, paymentMethod })
    if (!step2Check.isValid) {
      setErrors(step2Check.errors)
      setStep(2)
      return
    }

    const snapshotResult = createDemoOrderSnapshot({
      detailedItems,
      pricing,
      appliedCoupon,
      deliveryMethod,
      paymentMethod,
    })

    if (!snapshotResult.ok) {
      setOrderError(snapshotResult.error)
      return
    }

    setOrderError('')
    setIsSubmitting(true)
    submittedRef.current = true

    const order = snapshotResult.order

    timerRef.current = window.setTimeout(() => {
      saveDemoOrder(order)
      setOrderCompleted(true)
      clearCart()
      navigate(orderConfirmationPath(order.orderId), {
        replace: true,
        state: { order },
      })
    }, 450)
  }

  if (orderCompleted) {
    return (
      <Container className="py-16 sm:py-24">
        <div
          role="status"
          aria-live="polite"
          className="mx-auto max-w-md border border-wisteria/70 bg-white p-8 text-center"
        >
          <p className="font-display text-3xl text-ink">Confirming your demo order…</p>
          <p className="mt-2 text-sm text-ink-soft">Preparing your order summary.</p>
        </div>
      </Container>
    )
  }

  if (detailedItems.length === 0) {
    return (
      <Container className="py-16 sm:py-24">
        <div className="mx-auto max-w-xl border border-wisteria/70 bg-white px-6 py-14 text-center sm:px-10">
          <span className="mx-auto inline-flex h-14 w-14 items-center justify-center border border-wisteria/70 bg-mist text-plum">
            <ShoppingBag size={24} strokeWidth={1.6} aria-hidden="true" />
          </span>
          <h1 className="mt-6 font-display text-4xl text-ink">Your shopping bag is empty</h1>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
            Add at least one ÉLORA formulation to your bag before proceeding to demo checkout.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button to={ROUTES.shop}>Explore Collection</Button>
            <Button to={ROUTES.cart} variant="secondary">
              View Shopping Bag
            </Button>
          </div>
        </div>
      </Container>
    )
  }

  const selectedDelivery =
    DELIVERY_OPTIONS.find((opt) => opt.id === deliveryMethod) ?? DELIVERY_OPTIONS[0]
  const selectedPayment =
    PAYMENT_OPTIONS.find((opt) => opt.id === paymentMethod) ?? PAYMENT_OPTIONS[0]

  return (
    <>
      <section className="border-b border-wisteria/60 bg-lilac/30 py-7 sm:py-9">
        <Container>
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-ink-soft">
            <Link to={ROUTES.home} className="transition-colors hover:text-plum">
              Home
            </Link>
            <ChevronRight size={13} aria-hidden="true" />
            <Link to={ROUTES.cart} className="transition-colors hover:text-plum">
              Shopping Bag
            </Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span aria-current="page" className="font-medium text-ink">
              Checkout
            </span>
          </nav>

          <div className="mt-3.5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-plum">
                Simulated Checkout
              </p>
              <h1 className="mt-1.5 font-display text-4xl text-ink sm:text-5xl">Checkout</h1>
            </div>

            <p className="inline-flex items-center gap-1.5 text-xs text-ink-soft">
              <Lock size={14} aria-hidden="true" className="text-plum" />
              <span>Demo storefront — no real payment or shipping data is stored</span>
            </p>
          </div>
        </Container>
      </section>

      <Container className="py-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-start lg:gap-12">
          {/* Left: Stepper + Form */}
          <div className="space-y-8">
            <CheckoutStepper
              currentStep={step}
              onStepSelect={(nextStep) => {
                setErrors({})
                setStep(nextStep)
              }}
            />

            {/* Guest / Demo session strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 border border-wisteria/60 bg-white px-4 py-3 text-xs">
              {isSignedIn ? (
                <span className="text-ink-soft">
                  Demo session active:{' '}
                  <span className="font-medium text-ink">
                    {user.displayName} ({user.email})
                  </span>
                </span>
              ) : (
                <>
                  <span className="text-ink-soft">
                    Checking out as a <span className="font-medium text-ink">Guest</span>.
                  </span>
                  <Link
                    to={ROUTES.login}
                    state={{ from: ROUTES.checkout }}
                    className="font-medium text-plum underline decoration-wisteria underline-offset-4 hover:decoration-plum"
                  >
                    Sign in with Demo Account
                  </Link>
                </>
              )}
            </div>

            {/* Step 1: Contact & Shipping */}
            {step === 1 && (
              <form
                noValidate
                onSubmit={handleStep1Continue}
                className="border border-wisteria/70 bg-white p-6 sm:p-8"
              >
                <h2 className="font-display text-3xl text-ink">Contact &amp; Shipping</h2>
                <p className="mt-1.5 text-xs text-ink-soft">
                  Your shipping details stay in memory for this checkout preview only and are not
                  saved to localStorage.
                </p>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <FormField
                      id="checkout-full-name"
                      label="Full name"
                      value={shipping.fullName}
                      onChange={(e) => updateShippingField('fullName', e.target.value)}
                      error={errors.fullName}
                      placeholder="Ananya Rao"
                      autoComplete="name"
                      required
                      inputRef={fullNameRef}
                    />
                  </div>

                  <FormField
                    id="checkout-email"
                    label="Email address"
                    type="email"
                    value={shipping.email}
                    onChange={(e) => updateShippingField('email', e.target.value)}
                    error={errors.email}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    inputRef={emailRef}
                  />

                  <FormField
                    id="checkout-mobile"
                    label="Mobile number"
                    type="tel"
                    inputMode="tel"
                    value={shipping.mobile}
                    onChange={(e) => updateShippingField('mobile', e.target.value)}
                    error={errors.mobile}
                    placeholder="9876543210"
                    hint="10-digit Indian mobile number"
                    autoComplete="tel-national"
                    required
                    inputRef={mobileRef}
                  />

                  <div className="sm:col-span-2">
                    <FormField
                      id="checkout-address1"
                      label="Address line 1"
                      value={shipping.address1}
                      onChange={(e) => updateShippingField('address1', e.target.value)}
                      error={errors.address1}
                      placeholder="Flat / House no., Building, Street"
                      autoComplete="address-line1"
                      required
                      inputRef={address1Ref}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <FormField
                      id="checkout-address2"
                      label="Address line 2"
                      value={shipping.address2}
                      onChange={(e) => updateShippingField('address2', e.target.value)}
                      placeholder="Apartment, landmark or locality"
                      autoComplete="address-line2"
                      optional
                    />
                  </div>

                  <FormField
                    id="checkout-city"
                    label="City"
                    value={shipping.city}
                    onChange={(e) => updateShippingField('city', e.target.value)}
                    error={errors.city}
                    placeholder="Mumbai"
                    autoComplete="address-level2"
                    required
                    inputRef={cityRef}
                  />

                  <FormField
                    id="checkout-state"
                    label="State / UT"
                    value={shipping.state}
                    onChange={(e) => updateShippingField('state', e.target.value)}
                    error={errors.state}
                    options={INDIAN_STATES}
                    autoComplete="address-level1"
                    required
                    inputRef={stateRef}
                  />

                  <FormField
                    id="checkout-pin"
                    label="PIN code"
                    inputMode="numeric"
                    maxLength={6}
                    value={shipping.pinCode}
                    onChange={(e) => updateShippingField('pinCode', e.target.value)}
                    error={errors.pinCode}
                    placeholder="400001"
                    autoComplete="postal-code"
                    required
                    inputRef={pinCodeRef}
                  />

                  <FormField
                    id="checkout-country"
                    label="Country"
                    value={shipping.country}
                    readOnly
                    autoComplete="country-name"
                  />
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-wisteria/50 pt-6">
                  <Link
                    to={ROUTES.cart}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-ink-soft transition-colors hover:text-ink"
                  >
                    <ArrowLeft size={14} aria-hidden="true" />
                    <span>Return to bag</span>
                  </Link>

                  <Button type="submit">
                    <span>Continue to Delivery</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Button>
                </div>
              </form>
            )}

            {/* Step 2: Delivery & Payment */}
            {step === 2 && (
              <form
                noValidate
                onSubmit={handleStep2Continue}
                className="space-y-8 border border-wisteria/70 bg-white p-6 sm:p-8"
              >
                <div>
                  <h2 className="font-display text-3xl text-ink">Delivery Method</h2>
                  <p className="mt-1 text-xs text-ink-soft">{SHIPPING_POLICY.demoNote}</p>

                  <div className="mt-4 space-y-3">
                    {DELIVERY_OPTIONS.map((option) => {
                      const selected = deliveryMethod === option.id
                      return (
                        <label
                          key={option.id}
                          className={`flex cursor-pointer items-start justify-between gap-4 border p-4 transition-colors ${
                            selected
                              ? 'border-plum bg-mist/60'
                              : 'border-wisteria/70 bg-white hover:border-plum/60'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <input
                              type="radio"
                              name="deliveryMethod"
                              value={option.id}
                              checked={selected}
                              onChange={() => setDeliveryMethod(option.id)}
                              className="mt-1 h-4 w-4 accent-plum"
                            />
                            <div>
                              <p className="text-sm font-medium text-ink">{option.title}</p>
                              <p className="mt-0.5 text-xs text-plum">{option.window}</p>
                              <p className="mt-1 text-xs text-ink-soft">{option.description}</p>
                            </div>
                          </div>
                          <span className="shrink-0 text-sm font-medium text-ink">
                            {pricing.shipping === 0
                              ? 'Complimentary'
                              : formatPrice(pricing.shipping)}
                          </span>
                        </label>
                      )
                    })}
                  </div>
                </div>

                <div className="border-t border-wisteria/50 pt-7">
                  <h2 className="font-display text-3xl text-ink">Simulated Payment</h2>
                  <p className="mt-1 text-xs text-ink-soft">
                    All payment methods below are frontend simulations. Never enter real card
                    numbers, UPI PINs or bank credentials.
                  </p>

                  <div className="mt-4 space-y-3">
                    {PAYMENT_OPTIONS.map((option) => {
                      const selected = paymentMethod === option.id
                      return (
                        <label
                          key={option.id}
                          className={`flex cursor-pointer items-start gap-3 border p-4 transition-colors ${
                            selected
                              ? 'border-plum bg-mist/60'
                              : 'border-wisteria/70 bg-white hover:border-plum/60'
                          }`}
                        >
                          <input
                            type="radio"
                            name="paymentMethod"
                            value={option.id}
                            checked={selected}
                            onChange={() => setPaymentMethod(option.id)}
                            className="mt-1 h-4 w-4 accent-plum"
                          />
                          <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="text-sm font-medium text-ink">{option.title}</p>
                              <span className="border border-wisteria/70 bg-mist px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-plum">
                                {option.badge}
                              </span>
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                              {option.description}
                            </p>
                          </div>
                        </label>
                      )
                    })}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-wisteria/50 pt-6">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-ink-soft transition-colors hover:text-ink"
                  >
                    <ArrowLeft size={14} aria-hidden="true" />
                    <span>Back to Shipping</span>
                  </button>

                  <Button type="submit">
                    <span>Review Order</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Button>
                </div>
              </form>
            )}

            {/* Step 3: Review & Place Order */}
            {step === 3 && (
              <div className="space-y-6 border border-wisteria/70 bg-white p-6 sm:p-8">
                <div>
                  <h2 className="font-display text-3xl text-ink">Review &amp; Place Demo Order</h2>
                  <p className="mt-1 text-xs text-ink-soft">
                    Verify your formulations, shipping details and simulated payment selection.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="border border-wisteria/60 bg-mist/40 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-plum">
                        Contact &amp; Shipping
                      </p>
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="cursor-pointer text-xs text-plum underline decoration-wisteria underline-offset-4 hover:decoration-plum"
                      >
                        Edit
                      </button>
                    </div>
                    <div className="mt-2.5 space-y-1 text-xs leading-relaxed text-ink-soft">
                      <p className="font-medium text-ink">{shipping.fullName}</p>
                      <p>{shipping.email}</p>
                      <p>{shipping.mobile}</p>
                      <p>{shipping.address1}</p>
                      {shipping.address2 && <p>{shipping.address2}</p>}
                      <p>
                        {shipping.city}, {shipping.state} — {shipping.pinCode}
                      </p>
                      <p>{shipping.country}</p>
                    </div>
                  </div>

                  <div className="border border-wisteria/60 bg-mist/40 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-plum">
                        Delivery &amp; Payment
                      </p>
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="cursor-pointer text-xs text-plum underline decoration-wisteria underline-offset-4 hover:decoration-plum"
                      >
                        Edit
                      </button>
                    </div>
                    <div className="mt-2.5 space-y-2 text-xs leading-relaxed text-ink-soft">
                      <div>
                        <p className="font-medium text-ink">{selectedDelivery.title}</p>
                        <p>{selectedDelivery.window}</p>
                      </div>
                      <div>
                        <p className="font-medium text-ink">{selectedPayment.title}</p>
                        <p>Simulated preview — no real charge</p>
                      </div>
                    </div>
                  </div>
                </div>

                {orderError && (
                  <p
                    role="alert"
                    className="border border-ink/40 bg-mist px-4 py-3 text-xs font-medium text-ink"
                  >
                    {orderError}
                  </p>
                )}

                <div className="flex items-start gap-2.5 border border-wisteria/50 bg-mist/50 p-3.5 text-xs text-ink-soft">
                  <ShieldCheck
                    size={16}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-plum"
                  />
                  <p>
                    Clicking <strong>Place Demo Order</strong> records a non-sensitive demo receipt
                    (order reference, items and totals only) and clears your shopping bag.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-wisteria/50 pt-6">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    disabled={isSubmitting}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-ink-soft transition-colors hover:text-ink disabled:opacity-50"
                  >
                    <ArrowLeft size={14} aria-hidden="true" />
                    <span>Back to Payment</span>
                  </button>

                  <Button
                    onClick={handlePlaceOrder}
                    disabled={isSubmitting}
                    aria-busy={isSubmitting}
                  >
                    <span>
                      {isSubmitting
                        ? 'Placing demo order…'
                        : `Place Demo Order · ${formatPrice(pricing.total)}`}
                    </span>
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Right: Sticky summary */}
          <CheckoutSummary
            detailedItems={detailedItems}
            itemCount={itemCount}
            pricing={pricing}
            appliedCoupon={appliedCoupon}
          />
        </div>
      </Container>
    </>
  )
}
