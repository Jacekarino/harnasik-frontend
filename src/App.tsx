import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { checkApiHealth } from './api/health'
import { Layout } from './components/Layout'
import { ProtectedRoleRoute } from './components/ProtectedRoleRoute'
import { AuthProvider } from './context/AuthContext'
import { ForbiddenPage } from './pages/ForbiddenPage'
import { LoginPage } from './pages/LoginPage'
import { MapPage } from './pages/MapPage'
import { OAuthCallbackPage } from './pages/OAuthCallbackPage'
import { PlaceholderPage } from './pages/PlaceholderPage'
import { RegisterPage } from './pages/RegisterPage'

export function App() {
  useEffect(() => {
    checkApiHealth()
      .then((data) => {
        console.log(data)
      })
      .catch((error) => {
        console.error('API health check failed:', error)
      })
  }, [])

  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<MapPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route
              path="/auth/oauth/callback"
              element={<OAuthCallbackPage />}
            />
            <Route path="/forbidden" element={<ForbiddenPage />} />
            <Route
              path="/statistics"
              element={
                <PlaceholderPage
                  sprint="Sprint 4 (PBI-22)"
                  title="Statystyki Publiczne"
                  description="Widok prezentujący liczbę zgłoszeń wg kategorii, średni czas realizacji oraz łączną liczbę rozwiązanych zgłoszeń."
                />
              }
            />

            <Route element={<ProtectedRoleRoute />}>
              <Route
                path="/report"
                element={
                  <PlaceholderPage
                    sprint="Sprint 2 (PBI-11 – PBI-14)"
                    title="Zgłoś nową usterkę"
                    description="Formularz zgłoszenia z wyborem lokalizacji GPS/mapa, wykrywaniem duplikatów w promieniu 100 m (PostGIS) oraz uploadem zdjęć."
                  />
                }
              />
              <Route
                path="/my-issues"
                element={
                  <PlaceholderPage
                    sprint="Sprint 2–3 (PBI-15, PBI-16, PBI-21)"
                    title="Moje zgłoszenia i powiadomienia"
                    description="Lista zgłoszonych i obserwowanych usterek wraz z historią powiadomień o zmianach statusów."
                  />
                }
              />
            </Route>

            <Route
              element={
                <ProtectedRoleRoute allowedRoles={['official', 'admin']} />
              }
            >
              <Route
                path="/official"
                element={
                  <PlaceholderPage
                    sprint="Sprint 3 (PBI-17 – PBI-20)"
                    title="Panel Pracownika Urzędu"
                    description="Zarządzanie cyklem życia zgłoszeń (6 statusów), publiczne komentarze urzędowe oraz dodawanie zdjęć po naprawie."
                  />
                }
              />
            </Route>

            <Route element={<ProtectedRoleRoute allowedRoles={['admin']} />}>
              <Route
                path="/admin"
                element={
                  <PlaceholderPage
                    sprint="Sprint 4 (PBI-23 – PBI-26)"
                    title="Panel Administratora"
                    description="Mapa ciepła (leaflet.heat), zarządzanie użytkownikami i rolami, CRUD kategorii usterek oraz podgląd logów systemowych."
                  />
                }
              />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
