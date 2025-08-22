export type UserRole = 'Admin' | 'PlayGroupAdmin' | 'Player'

export interface MBGolfUser {
  userId: string
  username: string
  email: string
  role: UserRole
  firstName?: string
  lastName?: string
  handicap?: number
  photoURL?: string // Add photo URL for avatar
  playGroups?: string[] // Array of play group IDs the user belongs to
  createdAt: string
  updatedAt: string
}

export interface AuthState {
  user: MBGolfUser | null
  isAuthenticated: boolean
  isLoading: boolean
  role: UserRole | null
}

export interface AuthActions {
  setUser: (user: any) => void
  clearUser: () => void
  checkAuthStatus: () => Promise<void>
  signOut: () => Promise<void>
  hasRole: (role: UserRole) => boolean
  hasAnyRole: (roles: UserRole[]) => boolean
  isAdmin: () => boolean
  isPlayGroupAdmin: () => boolean
  isPlayer: () => boolean
}

// Role permissions
export const ROLE_PERMISSIONS = {
  Admin: [
    'view_all_playgroups',
    'manage_users',
    'assign_roles',
    'system_admin'
  ],
  PlayGroupAdmin: [
    'create_events',
    'manage_playgroup_members',
    'add_courses',
    'manage_events'
  ],
  Player: [
    'register_for_events',
    'submit_scores',
    'view_results'
  ]
} as const

export type Permission = typeof ROLE_PERMISSIONS[keyof typeof ROLE_PERMISSIONS][number]