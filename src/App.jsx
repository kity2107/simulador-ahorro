import { useState } from 'react'
import Login from './components/Login'

export default function App() {
  const [token, setToken] = useState(null)
  const [sessionExpired, setSessionExpired] = useState(false)

  function handleToken(t) {
    setToken(t)
    setSessionExpired(false)
  }

  function handleAuthError() {
    setToken(null)
    setSessionExpired(true)
  }

  if (!token) {
    return (
      <Login
        onToken={handleToken}
        expiredMessage={sessionExpired ? 'Sesión expirada, volvé a conectar' : null}
      />
    )
  }

  return <div>{/* tarea 3+ */}</div>
}
