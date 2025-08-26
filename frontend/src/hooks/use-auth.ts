import { useAuthenticator } from '@aws-amplify/ui-react'
import { useEffect, useRef } from 'react'
import { useAppStore } from '@/store/app-store'

export function useAuth() {
  const { authStatus, user } = useAuthenticator((context) => [context.authStatus, context.user])
  const { setUser, clearUser } = useAppStore()
  const hasInitialized = useRef(false)

  useEffect(() => {
    // Handle authenticated state
    if (authStatus === 'authenticated' && user) {
      setUser(user)
      hasInitialized.current = true
    } 
    // Handle unauthenticated state - this sets isLoading to false
    else if (authStatus === 'unauthenticated') {
      clearUser()
      hasInitialized.current = true
    }
    // Handle configuring state (initial load)
    else if (authStatus === 'configuring') {
      // Keep loading state during initial configuration
      hasInitialized.current = false
    }
  }, [authStatus, user, setUser, clearUser])

  return { authStatus, user }
} 