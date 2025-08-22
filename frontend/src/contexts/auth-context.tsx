import { createContext, useContext, ReactNode } from 'react'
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
  const authState = useAppStore((state) => ({
    user: state.user,
    isAuthenticated: state.isAuthenticated,
    isLoading: state.isLoading,
    role: state.role,
    hasRole: state.hasRole,
    hasAnyRole: state.hasAnyRole,
    isAdmin: state.isAdmin,
    isPlayGroupAdmin: state.isPlayGroupAdmin,
    isPlayer: state.isPlayer,
    signOut: state.signOut
  }))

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