import { apiBaseUrl, apiClient } from './client'
import type {
  AuthResponse,
  LoginPayload,
  OAuthProvider,
  RegisterPayload,
  User,
} from '../types/api'

export async function registerUser(
  payload: RegisterPayload,
): Promise<AuthResponse> {
  const { data } = await apiClient.post<AuthResponse>('/auth/register', payload)
  return data
}

export async function loginUser(payload: LoginPayload): Promise<AuthResponse> {
  const { data } = await apiClient.post<AuthResponse>('/auth/login', payload)
  return data
}

export async function logoutUser(): Promise<void> {
  await apiClient.post('/auth/logout')
}

export async function fetchCurrentUser(): Promise<User> {
  const { data } = await apiClient.get<{ data?: User } | User>('/auth/me')
  // Support both Laravel JsonResource `{ data: User }` and direct `User` payload
  if ('data' in data && data.data) {
    return data.data
  }
  return data as User
}

export function getOAuthRedirectUrl(provider: OAuthProvider): string {
  const base = apiBaseUrl.replace(/\/+$/, '')
  return `${base}/auth/oauth/${provider}/redirect`
}
