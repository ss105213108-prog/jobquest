import App from './App'
import { AuthGateway } from './components/auth/AuthGateway'

export function AuthenticatedApp() {
  return <AuthGateway><App /></AuthGateway>
}
