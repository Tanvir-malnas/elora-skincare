import { useRef, useState } from 'react'
import { CheckCircle2, Info, Pencil } from 'lucide-react'
import Button from '@/components/ui/Button'
import FormField from '@/components/ui/FormField'
import { validateProfileForm } from '@/services/authService'

export default function ProfileForm({ user, onSave }) {
  const [editing, setEditing] = useState(false)
  const [values, setValues] = useState({
    firstName: user.firstName ?? '',
    lastName: user.lastName ?? '',
    email: user.email ?? '',
  })
  const [errors, setErrors] = useState({})
  const [savedMessage, setSavedMessage] = useState('')

  const firstNameRef = useRef(null)
  const lastNameRef = useRef(null)
  const emailRef = useRef(null)

  const startEditing = () => {
    setValues({
      firstName: user.firstName ?? '',
      lastName: user.lastName ?? '',
      email: user.email ?? '',
    })
    setErrors({})
    setSavedMessage('')
    setEditing(true)
  }

  const cancelEditing = () => {
    setErrors({})
    setEditing(false)
  }

  const updateField = (field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const result = validateProfileForm(values)
    if (!result.isValid) {
      setErrors(result.errors)
      const refMap = {
        firstName: firstNameRef,
        lastName: lastNameRef,
        email: emailRef,
      }
      refMap[result.firstInvalidField]?.current?.focus()
      return
    }

    onSave({
      firstName: values.firstName.trim(),
      lastName: values.lastName.trim(),
      email: values.email.trim(),
    })
    setErrors({})
    setEditing(false)
    setSavedMessage('Demo profile updated in memory for this session.')
  }

  return (
    <div className="border border-wisteria/70 bg-white p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-wisteria/50 pb-5">
        <div>
          <p className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-plum">
            Profile Details
          </p>
          <h2 className="mt-1.5 font-display text-3xl text-ink">Demo Member Profile</h2>
        </div>

        {!editing && (
          <Button
            onClick={startEditing}
            variant="secondary"
            size="sm"
            className="text-xs uppercase tracking-[0.12em]"
          >
            <Pencil size={13} aria-hidden="true" />
            <span>Edit Profile</span>
          </Button>
        )}
      </div>

      <div className="mt-5 flex items-start gap-2.5 border border-wisteria/60 bg-mist/60 p-3.5 text-xs leading-relaxed text-ink-soft">
        <Info size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-plum" />
        <p>
          Profile edits stay in memory for your active tab only and are never saved to
          localStorage or transmitted to a server.
        </p>
      </div>

      {savedMessage && (
        <div
          role="status"
          aria-live="polite"
          className="mt-5 flex items-center gap-2 border border-plum/40 bg-mist/40 px-4 py-3 text-xs font-medium text-ink"
        >
          <CheckCircle2 size={15} aria-hidden="true" className="shrink-0 text-plum" />
          <span>{savedMessage}</span>
        </div>
      )}

      {editing ? (
        <form noValidate onSubmit={handleSubmit} className="mt-6 max-w-lg space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              id="profile-first-name"
              label="First name"
              value={values.firstName}
              onChange={(e) => updateField('firstName', e.target.value)}
              error={errors.firstName}
              autoComplete="given-name"
              required
              inputRef={firstNameRef}
            />
            <FormField
              id="profile-last-name"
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
            id="profile-email"
            label="Email address"
            type="email"
            value={values.email}
            onChange={(e) => updateField('email', e.target.value)}
            error={errors.email}
            autoComplete="email"
            required
            inputRef={emailRef}
          />

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button type="submit">Save Changes</Button>
            <Button type="button" onClick={cancelEditing} variant="secondary">
              Cancel
            </Button>
          </div>
        </form>
      ) : (
        <dl className="mt-6 grid max-w-lg gap-5 sm:grid-cols-2">
          <div>
            <dt className="text-xs uppercase tracking-[0.14em] text-ink-soft">First name</dt>
            <dd className="mt-1 text-base font-medium text-ink">{user.firstName}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.14em] text-ink-soft">Last name</dt>
            <dd className="mt-1 text-base font-medium text-ink">{user.lastName || '—'}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs uppercase tracking-[0.14em] text-ink-soft">Email address</dt>
            <dd className="mt-1 text-base font-medium text-ink">{user.email}</dd>
          </div>
        </dl>
      )}
    </div>
  )
}
