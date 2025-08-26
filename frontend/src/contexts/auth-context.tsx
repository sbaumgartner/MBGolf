import { createContext, useContext, ReactNode, useMemo } from 'react'
import { useAppStore } from '@/store/app-store'
import { MBGolfUser, UserRole } from '@/types/auth'

interface AuthContextType {
  user: MBGolfUser | null
  isAuthenticated: boolean
  isLoading: boolean
  role: UserRole | null
  hasRole: (role: UserRole) => boolean
  hasAnyRole: (roles: UserRole[]) => boolean
  isAdmin: () => boolean
  isPlayGroupAdmin: () => boolean
  isPlayer: () => boolean
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  // Use individual selectors to avoid creating new objects on every render
  const user = useAppStore((state) => state.user)
  const isAuthenticated = useAppStore((state) => state.isAuthenticated)
  const isLoading = useAppStore((state) => state.isLoading)
  const role = useAppStore((state) => state.role)
  const hasRole = useAppStore((state) => state.hasRole)
  const hasAnyRole = useAppStore((state) => state.hasAnyRole)
  const isAdmin = useAppStore((state) => state.isAdmin)
  const isPlayGroupAdmin = useAppStore((state) => state.isPlayGroupAdmin)
  const isPlayer = useAppStore((state) => state.isPlayer)
  const signOut = useAppStore((state) => state.signOut)

  // Memoize the context value to prevent unnecessary re-renders
  const authState = useMemo(() => ({
    user,
    isAuthenticated,
    isLoading,
    role,
    hasRole,
    hasAnyRole,
    isAdmin,
    isPlayGroupAdmin,
    isPlayer,
    signOut
  }), [user, isAuthenticated, isLoading, role, hasRole, hasAnyRole, isAdmin, isPlayGroupAdmin, isPlayer, signOut])

  return (
    <AuthContext.Provider value={authState}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuthContext() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuthContext must be used within an AuthProvider')
  }
  return context
}