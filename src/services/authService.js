const isMockMode = !import.meta.env?.VITE_API_BASE_URL

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const DEMO_ACCOUNT = {
  id: 'demo-member-01',
  firstName: 'Ananya',
  lastName: 'Rao',
  email: 'ananya.demo@elora.in',
}

export function getPasswordChecks(password = '') {
  return [
    { id: 'length', label: 'At least 8 characters', met: password.length >= 8 },
    { id: 'upper', label: 'One uppercase letter', met: /[A-Z]/.test(password) },
    { id: 'lower', label: 'One lowercase letter', met: /[a-z]/.test(password) },
    { id: 'number', label: 'One number', met: /\d/.test(password) },
  ]
}

export function validateLoginForm({ email = '', password = '' }) {
  const errors = {}
  const cleanEmail = email.trim()

  if (!cleanEmail) {
    errors.email = 'Please enter your email address.'
  } else if (!EMAIL_PATTERN.test(cleanEmail)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!password) {
    errors.password = 'Please enter a demo password.'
  } else if (password.length < 6) {
    errors.password = 'Demo password must be at least 6 characters.'
  }

  const fieldOrder = ['email', 'password']
  const firstInvalidField = fieldOrder.find((field) => errors[field]) ?? null

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    firstInvalidField,
  }
}

export function validateRegisterForm({
  firstName = '',
  lastName = '',
  email = '',
  password = '',
  confirmPassword = '',
  acceptedTerms = false,
}) {
  const errors = {}
  const cleanFirst = firstName.trim()
  const cleanLast = lastName.trim()
  const cleanEmail = email.trim()
  const checks = getPasswordChecks(password)

  if (!cleanFirst) {
    errors.firstName = 'First name is required.'
  }
  if (!cleanLast) {
    errors.lastName = 'Last name is required.'
  }
  if (!cleanEmail) {
    errors.email = 'Email address is required.'
  } else if (!EMAIL_PATTERN.test(cleanEmail)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!password) {
    errors.password = 'Please choose a demo password.'
  } else if (checks.some((check) => !check.met)) {
    errors.password = 'Password must meet all requirements below.'
  }

  if (!confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.'
  } else if (confirmPassword !== password) {
    errors.confirmPassword = 'Passwords do not match.'
  }

  if (!acceptedTerms) {
    errors.acceptedTerms = 'Please acknowledge the demo storefront notice to continue.'
  }

  const fieldOrder = [
    'firstName',
    'lastName',
    'email',
    'password',
    'confirmPassword',
    'acceptedTerms',
  ]
  const firstInvalidField = fieldOrder.find((field) => errors[field]) ?? null

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    firstInvalidField,
  }
}

/**
 * Simulated authentication boundary.
 * Returns only non-sensitive display identity in memory; never stores passwords or JWTs.
 */
export function simulateDemoSignIn({ email, firstName, lastName }) {
  if (!isMockMode) {
    // Future API integration will post to `/auth/login` via httpClient.
  }

  const cleanEmail = (email || DEMO_ACCOUNT.email).trim().toLowerCase()
  const derivedFirst =
    firstName?.trim() ||
    cleanEmail.split('@')[0]?.replace(/[^a-zA-Z]/g, ' ').trim().split(/\s+/)[0] ||
    'Guest'

  const formattedFirst =
    derivedFirst.charAt(0).toUpperCase() + derivedFirst.slice(1).toLowerCase()
  const formattedLast = lastName?.trim() || ''

  return {
    id: `demo-${cleanEmail}`,
    firstName: formattedFirst,
    lastName: formattedLast,
    displayName: formattedLast ? `${formattedFirst} ${formattedLast}` : formattedFirst,
    email: cleanEmail,
    isDemoSession: true,
  }
}

export function validateProfileForm({ firstName = '', lastName = '', email = '' }) {
  const errors = {}
  const cleanFirst = firstName.trim()
  const cleanLast = lastName.trim()
  const cleanEmail = email.trim()

  if (!cleanFirst) {
    errors.firstName = 'First name is required.'
  }
  if (!cleanLast) {
    errors.lastName = 'Last name is required.'
  }
  if (!cleanEmail) {
    errors.email = 'Email address is required.'
  } else if (!EMAIL_PATTERN.test(cleanEmail)) {
    errors.email = 'Please enter a valid email address.'
  }

  const fieldOrder = ['firstName', 'lastName', 'email']
  const firstInvalidField = fieldOrder.find((field) => errors[field]) ?? null

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    firstInvalidField,
  }
}
