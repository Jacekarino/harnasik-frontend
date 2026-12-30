import axios, { AxiosError } from 'axios'
import type { ApiErrorResponse } from '../types/api'

export const AUTH_TOKEN_KEY = 'harnasik_auth_token'

export const apiBaseUrl =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1'

export const apiClient = axios.create({
  baseURL: apiBaseUrl,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem(AUTH_TOKEN_KEY)
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(AUTH_TOKEN_KEY)
      window.dispatchEvent(new Event('harnasik:unauthorized'))
    }
    return Promise.reject(error)
  },
)

/**
 * Extracts a human-readable error message from a Laravel REST API error response.
 */
export function getApiErrorMessage(
  error: unknown,
  fallback = 'Wystąpił nieoczekiwany błąd komunikacji z serwerem.',
): string {
  if (!axios.isAxiosError<ApiErrorResponse>(error)) {
    return fallback
  }

  const data = error.response?.data
  if (data?.errors) {
    const firstFieldErrors = Object.values(data.errors)[0]
    if (firstFieldErrors && firstFieldErrors.length > 0) {
      return firstFieldErrors[0]
    }
  }

  if (data?.message) {
    return data.message
  }

  if (error.code === 'ERR_NETWORK') {
    return 'Brak połączenia z serwerem API. Upewnij się, że backend jest uruchomiony.'
  }

  return fallback
}
