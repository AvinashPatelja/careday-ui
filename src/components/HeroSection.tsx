interface HeroSectionProps {
  onBookClick: () => void
}

export default function HeroSection({ onBookClick }: HeroSectionProps) {
  return (
    <section
      className="relative bg-cover bg-center"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600880292089-90a7e086ee0c')" }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-primary/70"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-32 md:py-44 text-white">
        <h1 className="text-4xl md:text-6xl font-heading font-bold max-w-3xl">
          Compassionate Care for Your Loved Ones, Right at Home
        </h1>

        <p className="mt-6 text-lg max-w-2xl text-blue-100">
          Verified caregivers for elderly care, post-op recovery, and baby sitting - trusted by families across
          Bangalore.
        </p>

        <div className="mt-8 flex gap-4">
          <button className="bg-white text-blue-700 px-8 py-3 rounded-xl font-semibold" onClick={onBookClick}>
            Book a Caregiver
          </button>
          <a href="#services" className="border border-white px-8 py-3 rounded-xl">
            View Services
          </a>
        </div>
      </div>
    </section>
  )
}
