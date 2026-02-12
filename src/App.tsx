import { useEffect, useState } from 'react'

import CustomerMenu from './components/CustomerMenu'
import Navbar from './components/Navbar'
import { AUTH_STORAGE_KEY } from './services/api/apiClient'
import type { AuthSession } from './services/types/authTypes'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'

function App() {
  const [view, setView] = useState<'home' | 'login'>('home')
  const [authSession, setAuthSession] = useState<AuthSession | null>(null)
  const [showServices, setShowServices] = useState(false)
  const [selectedService, setSelectedService] = useState('')

  useEffect(() => {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY)
    if (!raw) {
      return
    }

    try {
      const parsed = JSON.parse(raw) as AuthSession
      if (parsed?.accessToken) {
        setAuthSession(parsed)
      }
    } catch {
      localStorage.removeItem(AUTH_STORAGE_KEY)
    }
  }, [])

  const handleLogout = () => {
    setAuthSession(null)
    localStorage.removeItem(AUTH_STORAGE_KEY)
    setShowServices(false)
    setSelectedService('')
  }

  const handleBookClick = () => {
    if (!authSession) {
      setView('login')
      return
    }

    setShowServices(true)
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
  }

  if (view === 'login') {
    return (
      <LoginPage
        onBack={() => setView('home')}
        onAuthenticated={(session) => {
          setAuthSession(session)
          localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session))
          setView('home')
        }}
      />
    )
  }

  return (
    <div className="font-body bg-light text-gray-800">
      <Navbar
        onLoginClick={() => setView('login')}
        onBookClick={handleBookClick}
        customerMenu={authSession ? <CustomerMenu onLogout={handleLogout} /> : undefined}
      />
      <HomePage
        canSelectService={Boolean(authSession) && showServices}
        selectedService={selectedService}
        onBookClick={handleBookClick}
        onSelectService={setSelectedService}
        isBookingVisible={Boolean(authSession) && showServices}
      />
    </div>
  )
}

export default App
