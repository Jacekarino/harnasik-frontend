export type UserRole = 'user' | 'official' | 'admin'

export type OAuthProvider = 'google' | 'github'

export type IssueStatus =
  | 'reported'
  | 'accepted'
  | 'forwarded'
  | 'in_progress'
  | 'resolved'
  | 'rejected'

export interface User {
  id: number
  name: string
  email: string
  oauth_provider: string | null
  is_active: boolean
  roles: UserRole[]
  permissions?: string[]
  created_at: string
}

export interface AuthResponse {
  token: string
  user: User
}

export interface RegisterPayload {
  name: string
  email: string
  password: string
  password_confirmation: string
}

export interface LoginPayload {
  email: string
  password: string
}

export interface Category {
  id: number
  name: string
  slug: string
  description: string | null
  icon: string | null
  color: string | null
  is_active: boolean
}

export interface IssueAttachment {
  id: number
  issue_id: number
  url: string
  type: 'before' | 'after'
  mime_type: string
  file_size: number
  created_at: string
}

export interface IssueComment {
  id: number
  issue_id: number
  author_name: string
  content: string
  created_at: string
}

export interface IssueStatusHistory {
  id: number
  old_status: IssueStatus | null
  new_status: IssueStatus
  comment: string | null
  changed_by_name: string | null
  created_at: string
}

export interface Issue {
  id: number
  user_id: number
  category_id: number
  category?: Category
  title: string
  description: string
  latitude: number
  longitude: number
  address_hint: string | null
  status: IssueStatus
  upvotes_count: number
  is_upvoted?: boolean
  is_followed?: boolean
  resolved_at: string | null
  created_at: string
  updated_at: string
  attachments?: IssueAttachment[]
  comments?: IssueComment[]
  status_histories?: IssueStatusHistory[]
}

export interface PublicStats {
  total_issues: number
  resolved_issues: number
  average_resolution_hours: number | null
  by_category: Array<{
    category_id: number
    category_name: string
    color: string | null
    count: number
  }>
}

export interface SystemLog {
  id: number
  user_id: number | null
  level: 'INFO' | 'WARNING' | 'ERROR' | 'AUDIT'
  action: string
  message: string
  context: Record<string, unknown> | null
  ip_address: string | null
  created_at: string
}

export interface ApiErrorResponse {
  message?: string
  errors?: Record<string, string[]>
}
