import { BrowserRouter } from 'react-router'
import { Authenticator } from '@aws-amplify/ui-react'
import { AppRoutes } from '@/routes'
import { useAuth } from '@/hooks/use-auth'
import { AuthProvider } from '@/contexts/auth-context'
import '@aws-amplify/ui-react/styles.css'

export default function App() {
  return (
    <Authenticator.Provider>
      <AuthProvider>
        <AuthHandler />
      </AuthProvider>
    </Authenticator.Provider>
  )
}

function AuthHandler() {
  // This component handles auth state sync between Amplify and our store
  useAuth()
  
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
