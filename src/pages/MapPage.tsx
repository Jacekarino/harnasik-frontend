import { MapPin, PlusCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { StatusBadge } from '../components/StatusBadge'
import { useAuth } from '../context/AuthContext'

export function MapPage() {
  const { isAuthenticated, user } = useAuth()

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Mapa zgłoszeń miejskich
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {isAuthenticated && user
              ? `Zalogowano jako ${user.name} (${user.roles.join(', ')}).`
              : 'Przeglądaj zgłoszone usterki infrastruktury lub zaloguj się, aby dodać nowe zgłoszenie.'}
          </p>
        </div>

        <Link
          to={isAuthenticated ? '/report' : '/login'}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
        >
          <PlusCircle className="h-4 w-4" />
          {isAuthenticated ? 'Zgłoś usterkę' : 'Zaloguj się, aby zgłosić'}
        </Link>
      </div>

      <div className="flex min-h-[380px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-white p-8 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <MapPin className="h-7 w-7" />
        </div>
        <h2 className="mt-4 text-lg font-semibold text-slate-900">
          Interaktywna mapa Leaflet + OpenStreetMap (Sprint 2)
        </h2>
        <p className="mt-1 max-w-md text-sm text-slate-600">
          Tutaj pojawi się mapa z klastrowaniem znaczników (
          <code>leaflet.markercluster</code>), filtrowaniem po kategoriach i
          statusach oraz podglądem szczegółów zgłoszeń.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <StatusBadge status="reported" />
          <StatusBadge status="accepted" />
          <StatusBadge status="forwarded" />
          <StatusBadge status="in_progress" />
          <StatusBadge status="resolved" />
          <StatusBadge status="rejected" />
        </div>
      </div>
    </div>
  )
}
