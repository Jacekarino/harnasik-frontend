import { useEffect, useState } from 'react'
import { AlertCircle } from 'lucide-react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { getApiErrorMessage } from '../api/client'
import { useAuth } from '../context/AuthContext'

export function OAuthCallbackPage() {
  const [searchParams] = useSearchParams()
  const { loginWithToken } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const token = searchParams.get('token')
    const oauthError = searchParams.get('error')

    // Clean query params from browser history immediately (ADR-005)
    window.history.replaceState({}, document.title, window.location.pathname)

    if (oauthError) {
      setError(`Logowanie OAuth nie powiodło się: ${oauthError}`)
      return
    }

    if (!token) {
      setError('Brak tokenu autoryzacyjnego w odpowiedzi z serwera OAuth.')
      return
    }

    loginWithToken(token)
      .then(() => {
        navigate('/', { replace: true })
      })
      .catch((err) => {
        setError(
          getApiErrorMessage(err, 'Nie udało się zweryfikować tokenu OAuth.'),
        )
      })
  }, [loginWithToken, navigate, searchParams])

  if (error) {
    return (
      <div className="mx-auto mt-10 max-w-md rounded-2xl border border-red-200 bg-white p-6 text-center shadow-sm">
        <AlertCircle className="mx-auto h-10 w-10 text-red-600" />
        <h1 className="mt-3 text-lg font-bold text-slate-900">
          Błąd uwierzytelniania OAuth
        </h1>
        <p className="mt-2 text-sm text-slate-600">{error}</p>
        <Link
          to="/login"
          className="mt-5 inline-flex rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          Wróć do logowania
        </Link>
      </div>
    )
  }

  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="flex flex-col items-center gap-3 text-slate-600">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-emerald-600 border-t-transparent" />
        <span className="text-sm font-medium">
          Finalizowanie logowania OAuth...
        </span>
      </div>
    </div>
  )
}
