import { useState } from 'react'
import { getAccessToken } from '../utils/googleAuth'

export default function Login({ onToken, expiredMessage }) {
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  async function handleLogin() {
    setError(null)
    setLoading(true)
    try {
      const token = await getAccessToken(import.meta.env.VITE_GOOGLE_CLIENT_ID)
      onToken(token)
    } catch (err) {
      if (err.message !== 'popup_closed_by_user') {
        setError('No se pudo conectar con Google. Intentá de nuevo.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4">
      <h1 className="text-2xl font-semibold">Simulador de Ahorro</h1>
      <button
        type="button"
        onClick={handleLogin}
        disabled={loading}
        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? 'Conectando…' : 'Conectar con Google'}
      </button>
      {expiredMessage && <p className="text-amber-600 text-sm">{expiredMessage}</p>}
      {error && <p className="text-red-600 text-sm">{error}</p>}
    </div>
  )
}
