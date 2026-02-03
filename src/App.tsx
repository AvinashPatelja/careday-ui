import { useState } from 'react'

import CustomerMenu from './components/CustomerMenu'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'

function App() {
  const [view, setView] = useState<'home' | 'login'>('home')
  const [auth, setAuth] = useState(false)
  const [showServices, setShowServices] = useState(false)
  const [selectedService, setSelectedService] = useState('')

  const handleLogout = () => {
    setAuth(false)
    setShowServices(false)
    setSelectedService('')
  }

  const handleBookClick = () => {
    if (!auth) {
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
        onAuthenticated={() => {
          setAuth(true)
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
        customerMenu={auth ? <CustomerMenu onLogout={handleLogout} /> : undefined}
      />
      <HomePage
        canSelectService={auth && showServices}
        selectedService={selectedService}
        onBookClick={handleBookClick}
        onSelectService={setSelectedService}
        isBookingVisible={auth && showServices}
      />
    </div>
  )
}

export default App
