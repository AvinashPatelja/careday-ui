import { useState } from 'react'

import { authApi } from '../services/api/authApi'
import type { AuthSession } from '../services/types/authTypes'

interface LoginPageProps {
  onBack: () => void
  onAuthenticated: (session: AuthSession) => void
}

interface LoginFormState {
  identifier: string
  password: string
}

interface RegisterFormState {
  fullName: string
  phone: string
  email: string
  password: string
}

const initialLoginForm: LoginFormState = {
  identifier: '',
  password: '',
}

const initialRegisterForm: RegisterFormState = {
  fullName: '',
  phone: '',
  email: '',
  password: '',
}

export default function LoginPage({ onBack, onAuthenticated }: LoginPageProps) {
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login')
  const [loginForm, setLoginForm] = useState<LoginFormState>(initialLoginForm)
  const [registerForm, setRegisterForm] = useState<RegisterFormState>(initialRegisterForm)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const handleLoginSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitting(true)
    setErrorMessage('')
    setSuccessMessage('')

    try {
      const response = await authApi.login({
        identifier: loginForm.identifier.trim(),
        password: loginForm.password,
      })

      if (!response.success || !response.data) {
        throw new Error(response.message || 'Login failed')
      }

      onAuthenticated({
        accessToken: response.data.accessToken,
        userId: response.data.userId,
        userCode: response.data.userCode,
        role: response.data.role,
        expiresAtUtc: response.data.expiresAtUtc,
      })
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to login'
      setErrorMessage(message)
      if (message.toLowerCase().includes('invalid credentials')) {
        setAuthMode('register')
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleRegisterSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitting(true)
    setErrorMessage('')
    setSuccessMessage('')

    try {
      const response = await authApi.register({
        fullName: registerForm.fullName.trim(),
        phone: registerForm.phone.trim(),
        email: registerForm.email.trim(),
        password: registerForm.password,
      })

      if (!response.success) {
        throw new Error(response.message || 'Registration failed')
      }

      setSuccessMessage(response.message || 'Registration successful. Please login.')
      setAuthMode('login')
      setLoginForm({ identifier: registerForm.email.trim(), password: '' })
      setRegisterForm(initialRegisterForm)
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to register'
      setErrorMessage(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#fafafa] text-gray-800 font-body">
      <header className="sticky top-0 bg-white shadow z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-heading font-bold text-primary">CareDay</div>
          <button className="border border-gray-200 px-4 py-2 rounded-lg text-sm" onClick={onBack}>
            Back to Home
          </button>
        </div>
      </header>

      <section className="max-w-3xl mx-auto px-4 py-16">
        <div className="bg-white rounded-3xl shadow-lg p-8">
          <h1 className="text-3xl font-heading font-bold mb-2">Welcome back</h1>
          <p className="text-gray-600 mb-8">Login to manage bookings or register a new customer account.</p>

          {errorMessage ? (
            <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{errorMessage}</div>
          ) : null}
          {successMessage ? (
            <div className="mb-4 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">
              {successMessage}
            </div>
          ) : null}

          <div className="flex gap-3 mb-8">
            <button
              className={`px-4 py-2 rounded-lg text-sm ${
                authMode === 'login' ? 'bg-blue-600 text-white' : 'border border-gray-200 text-gray-600'
              }`}
              onClick={() => {
                setAuthMode('login')
                setErrorMessage('')
              }}
            >
              Login
            </button>
            <button
              className={`px-4 py-2 rounded-lg text-sm ${
                authMode === 'register' ? 'bg-blue-600 text-white' : 'border border-gray-200 text-gray-600'
              }`}
              onClick={() => {
                setAuthMode('register')
                setErrorMessage('')
              }}
            >
              Register
            </button>
          </div>

          {authMode === 'login' ? (
            <form className="space-y-4" onSubmit={handleLoginSubmit}>
              <input
                className="w-full p-3 border rounded-lg"
                placeholder="Email or Phone"
                value={loginForm.identifier}
                onChange={(event) => setLoginForm((prev) => ({ ...prev, identifier: event.target.value }))}
                required
              />
              <input
                className="w-full p-3 border rounded-lg"
                type="password"
                placeholder="Password"
                value={loginForm.password}
                onChange={(event) => setLoginForm((prev) => ({ ...prev, password: event.target.value }))}
                required
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {isSubmitting ? 'Logging in...' : 'Login'}
              </button>
            </form>
          ) : (
            <form className="space-y-4" onSubmit={handleRegisterSubmit}>
              <input
                className="w-full p-3 border rounded-lg"
                placeholder="Full Name"
                value={registerForm.fullName}
                onChange={(event) => setRegisterForm((prev) => ({ ...prev, fullName: event.target.value }))}
                required
              />
              <input
                className="w-full p-3 border rounded-lg"
                placeholder="Phone Number"
                value={registerForm.phone}
                onChange={(event) => setRegisterForm((prev) => ({ ...prev, phone: event.target.value }))}
                required
              />
              <input
                className="w-full p-3 border rounded-lg"
                type="email"
                placeholder="Email"
                value={registerForm.email}
                onChange={(event) => setRegisterForm((prev) => ({ ...prev, email: event.target.value }))}
                required
              />
              <input
                className="w-full p-3 border rounded-lg"
                type="password"
                placeholder="Create Password"
                value={registerForm.password}
                onChange={(event) => setRegisterForm((prev) => ({ ...prev, password: event.target.value }))}
                required
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {isSubmitting ? 'Creating account...' : 'Create Account'}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}


