import { ReactNode } from 'react'
import { useAppStore } from '@/store/app-store'
import { UserRole } from '@/types/auth'

interface RoleGuardProps {
  children: ReactNode
  allowedRoles: UserRole[]
  fallback?: ReactNode
}

export function RoleGuard({ children, allowedRoles, fallback }: RoleGuardProps) {
  const { user, hasAnyRole } = useAppStore()

  if (!user) {
    return fallback || <div>Access denied: Please log in</div>
  }

  if (!hasAnyRole(allowedRoles)) {
    return fallback || (
      <div className="flex items-center justify-center min-h-[200px]">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Access Denied</h2>
          <p className="text-gray-600">
            You don't have permission to access this section.
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Required roles: {allowedRoles.join(', ')}
          </p>
        </div>
      </div>
    )
  }

  return <>{children}</>
}

// Convenience components for specific roles
export function AdminOnly({ children, fallback }: { children: ReactNode; fallback?: ReactNode }) {
  return (
    <RoleGuard allowedRoles={['Admin']} fallback={fallback}>
      {children}
    </RoleGuard>
  )
}

export function PlayGroupAdminOnly({ children, fallback }: { children: ReactNode; fallback?: ReactNode }) {
  return (
    <RoleGuard allowedRoles={['PlayGroupAdmin']} fallback={fallback}>
      {children}
    </RoleGuard>
  )
}

export function AdminOrPlayGroupAdmin({ children, fallback }: { children: ReactNode; fallback?: ReactNode }) {
  return (
    <RoleGuard allowedRoles={['Admin', 'PlayGroupAdmin']} fallback={fallback}>
      {children}
    </RoleGuard>
  )
}

export function PlayerOnly({ children, fallback }: { children: ReactNode; fallback?: ReactNode }) {
  return (
    <RoleGuard allowedRoles={['Player']} fallback={fallback}>
      {children}
    </RoleGuard>
  )
}