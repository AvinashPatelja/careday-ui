interface BookingSectionProps {
  isVisible: boolean
  selectedService: string
}

export default function BookingSection({ isVisible, selectedService }: BookingSectionProps) {
  if (!isVisible) {
    return null
  }

  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="bg-gray-50 border border-gray-100 rounded-3xl p-8">
          <h3 className="text-2xl font-heading font-bold mb-4">Complete your booking</h3>
          <p className="text-gray-600 mb-6">
            Selected service: <span className="font-semibold">{selectedService || 'Select a service first'}</span>
          </p>
          <form className="grid gap-4">
            <div className="grid md:grid-cols-2 gap-4">
              <input className="w-full p-3 border rounded-lg" placeholder="Preferred date" required />
              <input className="w-full p-3 border rounded-lg" placeholder="Preferred time" required />
            </div>
            <input className="w-full p-3 border rounded-lg" placeholder="Address" required />
            <textarea className="w-full p-3 border rounded-lg" placeholder="Notes for the caretaker"></textarea>
            <button className="w-full bg-primary text-white py-3 rounded-lg" type="submit">
              Submit Booking Request
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
