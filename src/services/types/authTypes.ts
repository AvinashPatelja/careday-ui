export interface ApiResponse<T> {
  success: boolean
  message: string
  data: T | null
}

export interface RegisterRequest {
  fullName: string
  email: string
  phone: string
  password: string
}

export interface RegisterResult {
  userId: string
  userCode: string
  email: string
  phone: string
  message: string
}

export interface LoginRequest {
  identifier: string
  password: string
}

export interface LoginResult {
  userId: string
  userCode: string
  role: string
  accessToken: string
  expiresAtUtc: string
}

export interface AuthSession {
  accessToken: string
  userId: string
  userCode: string
  role: string
  expiresAtUtc: string
}
