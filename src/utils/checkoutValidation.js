import { SHIPPING_POLICY } from '@/config/site'
import { formatPrice } from '@/utils/formatPrice'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PIN_PATTERN = /^[1-9]\d{5}$/

export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Assam',
  'Bihar',
  'Chandigarh',
  'Chhattisgarh',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu and Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Tamil Nadu',
  'Telangana',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
]

export const DELIVERY_OPTIONS = [
  {
    id: 'standard',
    title: 'Standard Delivery (Demo)',
    window: '3–5 business days (illustrative estimate)',
    description: `Complimentary on orders of ${formatPrice(SHIPPING_POLICY.freeThreshold)} or more; ${formatPrice(SHIPPING_POLICY.standardRate)} flat demo shipping below threshold.`,
  },
]

export const PAYMENT_OPTIONS = [
  {
    id: 'cod',
    title: 'Demo Cash on Delivery',
    badge: 'Simulated',
    description:
      'Simulated pay-on-delivery flow for storefront preview. No real courier or cash collection occurs.',
  },
  {
    id: 'upi',
    title: 'Simulated UPI Payment',
    badge: 'Simulated',
    description:
      'Simulated instant UPI confirmation. Do not enter real UPI IDs, PINs, card numbers or banking details.',
  },
]

export function normalizeIndianMobile(raw = '') {
  const digitsOnly = String(raw).replace(/[\s\-()]/g, '')
  if (digitsOnly.startsWith('+91')) return digitsOnly.slice(3)
  if (digitsOnly.startsWith('91') && digitsOnly.length === 12) return digitsOnly.slice(2)
  if (digitsOnly.startsWith('0') && digitsOnly.length === 11) return digitsOnly.slice(1)
  return digitsOnly
}

export function validateShippingStep(values) {
  const errors = {}
  const fullName = (values.fullName ?? '').trim()
  const email = (values.email ?? '').trim()
  const normalizedMobile = normalizeIndianMobile(values.mobile ?? '')
  const address1 = (values.address1 ?? '').trim()
  const city = (values.city ?? '').trim()
  const state = (values.state ?? '').trim()
  const pinCode = (values.pinCode ?? '').trim()

  if (!fullName || fullName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).'
  }

  if (!email) {
    errors.email = 'Please enter your email address.'
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!normalizedMobile) {
    errors.mobile = 'Please enter a 10-digit Indian mobile number.'
  } else if (!/^[6-9]\d{9}$/.test(normalizedMobile)) {
    errors.mobile = 'Enter a valid 10-digit Indian mobile number starting with 6–9.'
  }

  if (!address1 || address1.length < 5) {
    errors.address1 = 'Please enter your street address or house/flat details.'
  }

  if (!city || city.length < 2) {
    errors.city = 'Please enter your city.'
  }

  if (!state) {
    errors.state = 'Please select your state or union territory.'
  }

  if (!pinCode) {
    errors.pinCode = 'Please enter your 6-digit PIN code.'
  } else if (!PIN_PATTERN.test(pinCode)) {
    errors.pinCode = 'Enter a valid 6-digit Indian PIN code (e.g. 400001).'
  }

  const fieldOrder = ['fullName', 'email', 'mobile', 'address1', 'city', 'state', 'pinCode']
  const firstInvalidField = fieldOrder.find((field) => errors[field]) ?? null

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    firstInvalidField,
  }
}

export function validateDeliveryPaymentStep({ deliveryMethod, paymentMethod }) {
  const errors = {}
  if (!DELIVERY_OPTIONS.some((opt) => opt.id === deliveryMethod)) {
    errors.deliveryMethod = 'Please choose a delivery option.'
  }
  if (!PAYMENT_OPTIONS.some((opt) => opt.id === paymentMethod)) {
    errors.paymentMethod = 'Please choose a simulated payment method.'
  }
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}
