import { create } from 'zustand'
import { getCurrentUser, signOut } from 'aws-amplify/auth'
import { MBGolfUser, UserRole, AuthState, AuthActions } from '@/types/auth'

export interface Task {
  id: string
  title: string
  description: string
  status: 'todo' | 'in-progress' | 'completed'
  createdAt: Date
  updatedAt: Date
}

interface TaskState {
  tasks: Task[]
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void
  updateTask: (id: string, updates: Partial<Omit<Task, 'id' | 'createdAt' | 'updatedAt'>>) => void
  deleteTask: (id: string) => void
}

interface AppState extends AuthState, TaskState, AuthActions {}

// Sample tasks data
const sampleTasks: Task[] = [
  {
    id: '1',
    title: 'Complete project documentation',
    description: 'Write up the technical documentation for the new feature',
    status: 'todo',
    createdAt: new Date('2023-05-01'),
    updatedAt: new Date('2023-05-01')
  },
  {
    id: '2',
    title: 'Review pull requests',
    description: 'Go through open PRs and provide feedback',
    status: 'in-progress',
    createdAt: new Date('2023-05-02'),
    updatedAt: new Date('2023-05-03')
  },
  {
    id: '3',
    title: 'Fix login bug',
    description: 'Address the authentication issue reported by users',
    status: 'completed',
    createdAt: new Date('2023-04-28'),
    updatedAt: new Date('2023-05-04')
  }
];

// Helper function to extract user role from Cognito groups
function extractUserRole(cognitoUser: any): UserRole {
  // In a real implementation, this would come from Cognito user groups
  // For now, we'll use a mock implementation
  const groups = cognitoUser?.signInUserSession?.accessToken?.payload?.['cognito:groups'] || []
  
  if (groups.includes('Admin')) return 'Admin'
  if (groups.includes('PlayGroupAdmin')) return 'PlayGroupAdmin'
  return 'Player' // Default role
}

// Helper function to transform Cognito user to MBGolfUser
function transformCognitoUser(cognitoUser: any): MBGolfUser {
  const role = extractUserRole(cognitoUser)
  
  return {
    userId: cognitoUser.userId || cognitoUser.username,
    username: cognitoUser.username,
    email: cognitoUser.attributes?.email || '',
    role,
    firstName: cognitoUser.attributes?.given_name,
    lastName: cognitoUser.attributes?.family_name,
    handicap: cognitoUser.attributes?.['custom:handicap'] ? parseFloat(cognitoUser.attributes['custom:handicap']) : undefined,
    photoURL: cognitoUser.attributes?.picture,
    playGroups: [], // Will be populated from backend
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
}

export const useAppStore = create<AppState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  role: null,
  tasks: sampleTasks,

  setUser: (cognitoUser) => {
    if (cognitoUser) {
      const user = transformCognitoUser(cognitoUser)
      set({ 
        user, 
        isAuthenticated: true, 
        isLoading: false,
        role: user.role
      })
    } else {
      set({ 
        user: null, 
        isAuthenticated: false, 
        isLoading: false,
        role: null
      })
    }
  },
  
  clearUser: () => 
    set({ 
      user: null, 
      isAuthenticated: false, 
      isLoading: false,
      role: null
    }),
  
  checkAuthStatus: async () => {
    try {
      set({ isLoading: true })
      const cognitoUser = await getCurrentUser()
      const user = transformCognitoUser(cognitoUser)
      set({ 
        user, 
        isAuthenticated: true, 
        isLoading: false,
        role: user.role
      })
    } catch (error) {
      set({ 
        user: null, 
        isAuthenticated: false, 
        isLoading: false,
        role: null
      })
    }
  },

  signOut: async () => {
    try {
      await signOut()
      set({ 
        user: null, 
        isAuthenticated: false,
        role: null
      })
    } catch (error) {
      console.error('Error signing out:', error)
    }
  },

  // Role-based helper methods
  hasRole: (role: UserRole) => {
    const currentUser = get().user
    return currentUser?.role === role
  },

  hasAnyRole: (roles: UserRole[]) => {
    const currentUser = get().user
    return currentUser ? roles.includes(currentUser.role) : false
  },

  isAdmin: () => {
    return get().hasRole('Admin')
  },

  isPlayGroupAdmin: () => {
    return get().hasRole('PlayGroupAdmin')
  },

  isPlayer: () => {
    return get().hasRole('Player')
  },

  addTask: (taskData) => set((state) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      ...taskData,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    return { tasks: [...state.tasks, newTask] };
  }),

  updateTask: (id, updates) => set((state) => {
    const updatedTasks = state.tasks.map(task => 
      task.id === id ? { ...task, ...updates, updatedAt: new Date() } : task
    );
    return { tasks: updatedTasks };
  }),

  deleteTask: (id) => set((state) => ({
    tasks: state.tasks.filter(task => task.id !== id)
  }))
})) 