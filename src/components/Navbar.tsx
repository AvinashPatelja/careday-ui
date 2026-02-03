import type { ReactNode } from 'react'

interface NavbarProps {
  onLoginClick: () => void
  onBookClick: () => void
  customerMenu?: ReactNode
}

export default function Navbar({ onLoginClick, onBookClick, customerMenu }: NavbarProps) {
  return (
    <header className="sticky top-0 bg-white shadow z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <div className="text-2xl font-heading font-bold text-primary">CareDay</div>
        <nav className="hidden md:flex space-x-6">
          <a href="#services" className="hover:text-primary">
            Services
          </a>
          <a href="#how" className="hover:text-primary">
            How It Works
          </a>
          <a href="#faq" className="hover:text-primary">
            FAQ
          </a>
          <button className="bg-primary text-white px-5 py-2 rounded-lg" onClick={onBookClick}>
            Book Now
          </button>
        </nav>
        <div className="flex items-center gap-3">
          {customerMenu ?? (
            <button className="border border-gray-200 px-4 py-2 rounded-lg text-sm" onClick={onLoginClick}>
              Login
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
