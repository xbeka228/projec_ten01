import { useLocalStorage } from './components/use-local-storage'
import Authenticated from './authenticated'
import Unauthenticated from './unauthenticated'

export function App() {
  const [auth] = useLocalStorage("authenticated", false);

  if (auth) {
    return <Authenticated />
  }

  return <Unauthenticated />
}
