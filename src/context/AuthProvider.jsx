import { useCallback, useMemo, useState } from 'react'
import { AuthContext } from './AuthContext'
import { DEMO_ACCOUNT, simulateDemoSignIn } from '@/services/authService'

/**
 * In-memory demo session provider.
 * Intentionally avoids storing credentials, passwords, or fake tokens in localStorage.
 */
export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null)

  const signInDemo = useCallback(({ email }) => {
    const sessionUser = simulateDemoSignIn({ email })
    setUser(sessionUser)
    return sessionUser
  }, [])

  const signInWithDemoAccount = useCallback(() => {
    const sessionUser = simulateDemoSignIn({
      email: DEMO_ACCOUNT.email,
      firstName: DEMO_ACCOUNT.firstName,
      lastName: DEMO_ACCOUNT.lastName,
    })
    setUser(sessionUser)
    return sessionUser
  }, [])

  const registerDemo = useCallback(({ firstName, lastName, email }) => {
    const sessionUser = simulateDemoSignIn({ firstName, lastName, email })
    setUser(sessionUser)
    return sessionUser
  }, [])

  const updateProfile = useCallback(({ firstName, lastName, email }) => {
    const updatedUser = simulateDemoSignIn({ firstName, lastName, email })
    setUser(updatedUser)
    return updatedUser
  }, [])

  const signOut = useCallback(() => {
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({
      user,
      isSignedIn: Boolean(user),
      signInDemo,
      signInWithDemoAccount,
      registerDemo,
      updateProfile,
      signOut,
    }),
    [user, signInDemo, signInWithDemoAccount, registerDemo, updateProfile, signOut],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
