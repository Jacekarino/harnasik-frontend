import { ShieldAlert } from 'lucide-react'
import { Link } from 'react-router-dom'

export function ForbiddenPage() {
  return (
    <div className="mx-auto mt-10 max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
      <ShieldAlert className="mx-auto h-12 w-12 text-amber-600" />
      <h1 className="mt-4 text-2xl font-bold text-slate-900">
        403 — Brak dostępu
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        Twoje konto nie posiada wymaganych uprawnień do wyświetlenia tej sekcji.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
      >
        Wróć na mapę główną
      </Link>
    </div>
  )
}
