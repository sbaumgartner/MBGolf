import { useAppStore } from '@/store/app-store'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { UserRole } from '@/types/auth'

const ROLE_COLORS: Record<UserRole, string> = {
  Admin: 'bg-red-100 text-red-800 border-red-200',
  PlayGroupAdmin: 'bg-blue-100 text-blue-800 border-blue-200',
  Player: 'bg-green-100 text-green-800 border-green-200'
}

const ROLE_DESCRIPTIONS: Record<UserRole, string> = {
  Admin: 'System administrator with full access to all features',
  PlayGroupAdmin: 'Can manage play groups, create events, and add courses',
  Player: 'Can participate in events and submit scores'
}

export function UserProfile() {
  const { user, signOut } = useAppStore()

  if (!user) {
    return null
  }

  const initials = `${user.firstName?.[0] || ''}${user.lastName?.[0] || ''}`.toUpperCase() || user.username[0].toUpperCase()

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="text-center">
        <div className="flex justify-center mb-4">
          <Avatar className="h-20 w-20">
            <AvatarImage src="" alt={user.username} />
            <AvatarFallback className="text-lg">{initials}</AvatarFallback>
          </Avatar>
        </div>
        <CardTitle className="text-xl">
          {user.firstName && user.lastName 
            ? `${user.firstName} ${user.lastName}` 
            : user.username
          }
        </CardTitle>
        <CardDescription>{user.email}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-center">
          <Badge className={ROLE_COLORS[user.role]} variant="outline">
            {user.role}
          </Badge>
          <p className="text-sm text-muted-foreground mt-2">
            {ROLE_DESCRIPTIONS[user.role]}
          </p>
        </div>

        {user.handicap && (
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Handicap</p>
            <p className="text-lg font-semibold">{user.handicap}</p>
          </div>
        )}

        <div className="text-center text-xs text-muted-foreground">
          <p>Member since {new Date(user.createdAt).toLocaleDateString()}</p>
        </div>

        <Button 
          onClick={signOut} 
          variant="outline" 
          className="w-full"
        >
          Sign Out
        </Button>
      </CardContent>
    </Card>
  )
}