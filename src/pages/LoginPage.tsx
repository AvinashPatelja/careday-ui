import { useState } from 'react'

interface LoginPageProps {
  onBack: () => void
  onAuthenticated: () => void
}

export default function LoginPage({ onBack, onAuthenticated }: LoginPageProps) {
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login')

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

          <div className="flex gap-3 mb-8">
            <button
              className={`px-4 py-2 rounded-lg text-sm ${
                authMode === 'login' ? 'bg-primary text-white' : 'border border-gray-200 text-gray-600'
              }`}
              onClick={() => setAuthMode('login')}
            >
              Login
            </button>
            <button
              className={`px-4 py-2 rounded-lg text-sm ${
                authMode === 'register' ? 'bg-primary text-white' : 'border border-gray-200 text-gray-600'
              }`}
              onClick={() => setAuthMode('register')}
            >
              Register
            </button>
          </div>

          {authMode === 'login' ? (
            <form
              className="space-y-4"
              onSubmit={(event) => {
                event.preventDefault()
                onAuthenticated()
              }}
            >
              <input className="w-full p-3 border rounded-lg" placeholder="Email or Phone" required />
              <input className="w-full p-3 border rounded-lg" type="password" placeholder="Password" required />
              <button className="w-full px-4 py-2 rounded-lg text-sm border border-gray-200 text-gray-600">Login</button>
            </form>
          ) : (
            <form
              className="space-y-4"
              onSubmit={(event) => {
                event.preventDefault()
                onAuthenticated()
              }}
            >
              <input className="w-full p-3 border rounded-lg" placeholder="Full Name" required />
              <input className="w-full p-3 border rounded-lg" placeholder="Phone Number" required />
              <input className="w-full p-3 border rounded-lg" type="email" placeholder="Email" required />
              <input className="w-full p-3 border rounded-lg" type="password" placeholder="Create Password" required />
              <button className="w-full px-4 py-2 rounded-lg text-sm border border-gray-200 text-gray-600">
                Create Account
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}
