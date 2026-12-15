import test from 'node:test'
import assert from 'node:assert/strict'
import {
  getPasswordChecks,
  simulateDemoSignIn,
  validateLoginForm,
  validateProfileForm,
  validateRegisterForm,
} from '@/services/authService'

test('auth validation validates login, registration, password requirements, and profile', () => {
  assert.equal(validateLoginForm({ email: 'bad', password: '12' }).isValid, false)
  assert.equal(validateLoginForm({ email: 'ananya@elora.in', password: 'Password1' }).isValid, true)

  const checks = getPasswordChecks('Password1')
  assert.ok(checks.every((c) => c.met))

  assert.equal(
    validateRegisterForm({
      firstName: 'Ananya',
      lastName: 'Rao',
      email: 'ananya@elora.in',
      password: 'Password1',
      confirmPassword: 'Password1',
      acceptedTerms: true,
    }).isValid,
    true,
  )

  assert.equal(
    validateProfileForm({ firstName: '', lastName: 'Rao', email: 'bad' }).isValid,
    false,
  )
  assert.equal(
    validateProfileForm({ firstName: 'Ananya', lastName: 'Rao', email: 'ananya@elora.in' }).isValid,
    true,
  )

  const session = simulateDemoSignIn({ email: 'ananya@elora.in', firstName: 'Ananya', lastName: 'Rao' })
  assert.equal(session.isDemoSession, true)
  assert.equal('password' in session, false)
})
