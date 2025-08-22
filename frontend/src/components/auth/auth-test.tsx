import { useAppStore } from '@/store/app-store'
import { usePermissions } from '@/hooks/use-permissions'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { UserProfile } from './user-profile'

export function AuthTest() {
  const { user, isAuthenticated, role } = useAppStore()
  const permissions = usePermissions()

  if (!isAuthenticated || !user) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Authentication Test</CardTitle>
          <CardDescription>Please sign in to test role-based authentication</CardDescription>
        </CardHeader>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Authentication Status</CardTitle>
          <CardDescription>Current user authentication and role information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium">Status</p>
              <Badge variant="outline" className="bg-green-100 text-green-800">
                Authenticated
              </Badge>
            </div>
            <div>
              <p className="text-sm font-medium">Role</p>
              <Badge variant="outline">
                {role}
              </Badge>
            </div>
          </div>
          
          <div>
            <p className="text-sm font-medium mb-2">User Information</p>
            <div className="text-sm space-y-1">
              <p><strong>Username:</strong> {user.username}</p>
              <p><strong>Email:</strong> {user.email}</p>
              {user.firstName && <p><strong>Name:</strong> {user.firstName} {user.lastName}</p>}
              {user.handicap && <p><strong>Handicap:</strong> {user.handicap}</p>}
            </div>
          </div>

          <div>
            <p className="text-sm font-medium mb-2">Permissions</p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className={permissions.canViewAllPlayGroups() ? 'text-green-600' : 'text-gray-400'}>
                ✓ View All Play Groups: {permissions.canViewAllPlayGroups() ? 'Yes' : 'No'}
              </div>
              <div className={permissions.canManageUsers() ? 'text-green-600' : 'text-gray-400'}>
                ✓ Manage Users: {permissions.canManageUsers() ? 'Yes' : 'No'}
              </div>
              <div className={permissions.canCreateEvents() ? 'text-green-600' : 'text-gray-400'}>
                ✓ Create Events: {permissions.canCreateEvents() ? 'Yes' : 'No'}
              </div>
              <div className={permissions.canManagePlayGroupMembers() ? 'text-green-600' : 'text-gray-400'}>
                ✓ Manage Members: {permissions.canManagePlayGroupMembers() ? 'Yes' : 'No'}
              </div>
              <div className={permissions.canRegisterForEvents() ? 'text-green-600' : 'text-gray-400'}>
                ✓ Register for Events: {permissions.canRegisterForEvents() ? 'Yes' : 'No'}
              </div>
              <div className={permissions.canSubmitScores() ? 'text-green-600' : 'text-gray-400'}>
                ✓ Submit Scores: {permissions.canSubmitScores() ? 'Yes' : 'No'}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <UserProfile />
    </div>
  )
}