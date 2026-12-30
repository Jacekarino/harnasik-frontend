import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  fetchCurrentUser,
  loginUser,
  logoutUser,
  registerUser,
} from '../api/auth'
import { AUTH_TOKEN_KEY } from '../api/client'
import type {
  LoginPayload,
  RegisterPayload,
  User,
  UserRole,
} from '../types/api'

interface AuthContextValue {
  user: User | null
  token: string | null
  isLoading: boolean
  isAuthenticated: boolean
  hasRole: (role: UserRole) => boolean
  hasAnyRole: (roles: UserRole[]) => boolean
  login: (payload: LoginPayload) => Promise<User>
  register: (payload: RegisterPayload) => Promise<User>
  loginWithToken: (token: string) => Promise<User>
  logout: () => Promise<void>
  refreshUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem(AUTH_TOKEN_KEY),
  )
  const [isLoading, setIsLoading] = useState<boolean>(() =>
    Boolean(localStorage.getItem(AUTH_TOKEN_KEY)),
  )

  const clearSession = useCallback(() => {
    localStorage.removeItem(AUTH_TOKEN_KEY)
    setToken(null)
    setUser(null)
  }, [])

  const refreshUser = useCallback(async () => {
    const storedToken = localStorage.getItem(AUTH_TOKEN_KEY)
    if (!storedToken) {
      setUser(null)
      setIsLoading(false)
      return
    }

    setIsLoading(true)
    try {
      const currentUser = await fetchCurrentUser()
      setUser(currentUser)
    } catch {
      clearSession()
    } finally {
      setIsLoading(false)
    }
  }, [clearSession])

  useEffect(() => {
    void refreshUser()
  }, [refreshUser])

  useEffect(() => {
    const handleUnauthorized = () => {
      clearSession()
    }
    window.addEventListener('harnasik:unauthorized', handleUnauthorized)
    return () => {
      window.removeEventListener('harnasik:unauthorized', handleUnauthorized)
    }
  }, [clearSession])

  const login = useCallback(async (payload: LoginPayload): Promise<User> => {
    const data = await loginUser(payload)
    localStorage.setItem(AUTH_TOKEN_KEY, data.token)
    setToken(data.token)
    setUser(data.user)
    return data.user
  }, [])

  const register = useCallback(
    async (payload: RegisterPayload): Promise<User> => {
      const data = await registerUser(payload)
      localStorage.setItem(AUTH_TOKEN_KEY, data.token)
      setToken(data.token)
      setUser(data.user)
      return data.user
    },
    [],
  )

  const loginWithToken = useCallback(
    async (newToken: string): Promise<User> => {
      localStorage.setItem(AUTH_TOKEN_KEY, newToken)
      setToken(newToken)
      setIsLoading(true)
      try {
        const currentUser = await fetchCurrentUser()
        setUser(currentUser)
        return currentUser
      } catch (error) {
        clearSession()
        throw error
      } finally {
        setIsLoading(false)
      }
    },
    [clearSession],
  )

  const logout = useCallback(async () => {
    try {
      if (localStorage.getItem(AUTH_TOKEN_KEY)) {
        await logoutUser()
      }
    } finally {
      clearSession()
    }
  }, [clearSession])

  const hasRole = useCallback(
    (role: UserRole): boolean => Boolean(user?.roles.includes(role)),
    [user],
  )

  const hasAnyRole = useCallback(
    (roles: UserRole[]): boolean =>
      roles.some((role) => Boolean(user?.roles.includes(role))),
    [user],
  )

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isLoading,
      isAuthenticated: Boolean(user && token),
      hasRole,
      hasAnyRole,
      login,
      register,
      loginWithToken,
      logout,
      refreshUser,
    }),
    [
      user,
      token,
      isLoading,
      hasRole,
      hasAnyRole,
      login,
      register,
      loginWithToken,
      logout,
      refreshUser,
    ],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
