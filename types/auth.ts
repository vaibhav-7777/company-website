export interface User {
  id: string
  email: string
  name: string | null
  role: UserRole
  companyId: string | null
  createdAt: Date
  updatedAt: Date
}

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  email: string
  password: string
  name: string
  companyName: string
}

export interface AuthResponse {
  user: User
  token: string
}