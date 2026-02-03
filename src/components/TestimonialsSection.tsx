import { testimonials } from '../data/homeData'

export default function TestimonialsSection() {
  return (
    <section className="bg-gray-50 py-24">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-heading font-bold mb-12">Trusted by Families</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((quote, index) => (
            <div key={quote} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition">
              <div className="h-16 w-16 rounded-full bg-gray-200 mx-auto mb-4" />
              <p className="text-sm italic text-gray-600 mb-4">"{quote}"</p>
              <span className="text-xs text-gray-500">Customer {index + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
