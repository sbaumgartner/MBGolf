import { useAuthenticator } from '@aws-amplify/ui-react'
import { useEffect, useRef } from 'react'
import { useAppStore } from '@/store/app-store'

export function useAuth() {
  const { authStatus, user } = useAuthenticator((context) => [context.authStatus, context.user])
  const { setUser, clearUser } = useAppStore()
  const hasInitialized = useRef(false)

  useEffect(() => {
    // Prevent infinite loops by only updating when status actually changes
    if (authStatus === 'authenticated' && user && !hasInitialized.current) {
      setUser(user)
      hasInitialized.current = true
    } else if (authStatus === 'unauthenticated' && hasInitialized.current) {
      clearUser()
      hasInitialized.current = false
    }
  }, [authStatus, user, setUser, clearUser])

  return { authStatus, user }
} 