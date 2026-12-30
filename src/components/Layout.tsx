import { useState } from 'react'
import {
  BarChart3,
  Bell,
  ClipboardList,
  LogIn,
  LogOut,
  MapPin,
  Menu,
  PlusCircle,
  ShieldCheck,
  UserPlus,
  Wrench,
  X,
} from 'lucide-react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export function Layout() {
  const { user, isAuthenticated, hasAnyRole, hasRole, logout } = useAuth()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    setMobileMenuOpen(false)
    navigate('/')
  }

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-emerald-50 text-emerald-700'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`

  const closeMobile = () => setMobileMenuOpen(false)

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <Link
              to="/"
              onClick={closeMobile}
              className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-slate-900"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-white shadow-sm">
                <MapPin className="h-5 w-5" />
              </span>
              <span>HARNASIK</span>
            </Link>

            <nav className="hidden items-center gap-1 md:flex">
              <NavLink to="/" end className={navLinkClass}>
                <MapPin className="h-4 w-4" />
                Mapa zgłoszeń
              </NavLink>
              <NavLink to="/statistics" className={navLinkClass}>
                <BarChart3 className="h-4 w-4" />
                Statystyki
              </NavLink>

              {isAuthenticated && (
                <>
                  <NavLink to="/report" className={navLinkClass}>
                    <PlusCircle className="h-4 w-4" />
                    Zgłoś usterkę
                  </NavLink>
                  <NavLink to="/my-issues" className={navLinkClass}>
                    <ClipboardList className="h-4 w-4" />
                    Moje zgłoszenia
                  </NavLink>
                </>
              )}

              {hasAnyRole(['official', 'admin']) && (
                <NavLink to="/official" className={navLinkClass}>
                  <Wrench className="h-4 w-4" />
                  Panel Urzędnika
                </NavLink>
              )}

              {hasRole('admin') && (
                <NavLink to="/admin" className={navLinkClass}>
                  <ShieldCheck className="h-4 w-4" />
                  Administracja
                </NavLink>
              )}
            </nav>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            {isAuthenticated && user ? (
              <>
                <Link
                  to="/my-issues"
                  title="Powiadomienia (Sprint 3)"
                  className="relative rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800"
                >
                  <Bell className="h-5 w-5" />
                </Link>
                <div className="flex items-center gap-3 border-l border-slate-200 pl-3">
                  <div className="text-right">
                    <p className="text-sm font-semibold text-slate-800">
                      {user.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {user.roles.join(', ')}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleLogout()}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100"
                  >
                    <LogOut className="h-4 w-4" />
                    Wyloguj
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100"
                >
                  <LogIn className="h-4 w-4" />
                  Zaloguj się
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-700"
                >
                  <UserPlus className="h-4 w-4" />
                  Rejestracja
                </Link>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
            aria-label="Otwórz menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
            <nav className="flex flex-col gap-1">
              <NavLink to="/" end onClick={closeMobile} className={navLinkClass}>
                <MapPin className="h-4 w-4" />
                Mapa zgłoszeń
              </NavLink>
              <NavLink
                to="/statistics"
                onClick={closeMobile}
                className={navLinkClass}
              >
                <BarChart3 className="h-4 w-4" />
                Statystyki
              </NavLink>

              {isAuthenticated && (
                <>
                  <NavLink
                    to="/report"
                    onClick={closeMobile}
                    className={navLinkClass}
                  >
                    <PlusCircle className="h-4 w-4" />
                    Zgłoś usterkę
                  </NavLink>
                  <NavLink
                    to="/my-issues"
                    onClick={closeMobile}
                    className={navLinkClass}
                  >
                    <ClipboardList className="h-4 w-4" />
                    Moje zgłoszenia
                  </NavLink>
                </>
              )}

              {hasAnyRole(['official', 'admin']) && (
                <NavLink
                  to="/official"
                  onClick={closeMobile}
                  className={navLinkClass}
                >
                  <Wrench className="h-4 w-4" />
                  Panel Urzędnika
                </NavLink>
              )}

              {hasRole('admin') && (
                <NavLink
                  to="/admin"
                  onClick={closeMobile}
                  className={navLinkClass}
                >
                  <ShieldCheck className="h-4 w-4" />
                  Administracja
                </NavLink>
              )}
            </nav>

            <div className="mt-3 border-t border-slate-200 pt-3">
              {isAuthenticated && user ? (
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      {user.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {user.roles.join(', ')}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleLogout()}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
                  >
                    <LogOut className="h-4 w-4" />
                    Wyloguj
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  <Link
                    to="/login"
                    onClick={closeMobile}
                    className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700"
                  >
                    <LogIn className="h-4 w-4" />
                    Zaloguj się
                  </Link>
                  <Link
                    to="/register"
                    onClick={closeMobile}
                    className="flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-3 py-2 text-sm font-semibold text-white"
                  >
                    <UserPlus className="h-4 w-4" />
                    Rejestracja
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <Outlet />
      </main>
    </div>
  )
}
