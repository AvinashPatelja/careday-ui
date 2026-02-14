import BrandLogo from './BrandLogo'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <BrandLogo textClassName="text-white" />
          <p className="text-gray-400 text-sm mt-1">Compassionate care, professional standards.</p>
        </div>
        <div className="text-gray-500 text-sm">Copyright 2026 CaringYou Services.</div>
      </div>
    </footer>
  )
}

