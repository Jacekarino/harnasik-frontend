import { apiBaseUrl } from './client'

const healthUrl = `${apiBaseUrl.replace(/\/v1\/?$/, '').replace(/\/+$/, '')}/health`

/**
 * Checks backend API health status.
 */
export async function checkApiHealth(): Promise<unknown> {
  const response = await fetch(healthUrl)
  if (!response.ok) {
    throw new Error(`Health check failed with status ${response.status}`)
  }
  return response.json()
}
