import axios, { type AxiosError, type AxiosInstance } from 'axios'

export interface ApiClientFactoryOptions {
  baseURL: string
  getAccessToken?: () => string | null
}

export function createApiClient(options: ApiClientFactoryOptions): AxiosInstance {
  const client = axios.create({
    baseURL: options.baseURL,
    headers: {
      'Content-Type': 'application/json',
    },
    timeout: 120000,
  })

  client.interceptors.request.use((config) => {
    const token = options.getAccessToken?.()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  })

  client.interceptors.response.use(
    (response) => response,
    (error: AxiosError<{ message?: string }>) => {
      const message = error.response?.data?.message ?? error.message ?? 'Request failed'
      return Promise.reject(new Error(message))
    }
  )

  return client
}
