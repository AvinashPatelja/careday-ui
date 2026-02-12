import { apiClient } from './apiClient'
import type { ApiResponse, LoginRequest, LoginResult, RegisterRequest, RegisterResult } from '../types/authTypes'

export const authApi = {
  async register(payload: RegisterRequest): Promise<ApiResponse<RegisterResult>> {
    const response = await apiClient.post<ApiResponse<RegisterResult>>('/api/auth/register', payload)
    return response.data
  },

  async login(payload: LoginRequest): Promise<ApiResponse<LoginResult>> {
    const response = await apiClient.post<ApiResponse<LoginResult>>('/api/auth/login', payload)
    return response.data
  },
}
