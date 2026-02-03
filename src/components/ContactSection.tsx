export default function ContactSection() {
  return (
    <section id="contact" className="py-20">
      <div className="max-w-xl mx-auto px-4">
        <h2 className="text-3xl font-heading font-bold text-center mb-6">Request a Call Back</h2>
        <form className="space-y-4">
          <input required className="w-full p-3 border rounded-lg" placeholder="Full Name" />
          <input required type="email" className="w-full p-3 border rounded-lg" placeholder="Email" />
          <input required type="tel" className="w-full p-3 border rounded-lg" placeholder="Phone Number" />
          <textarea className="w-full p-3 border rounded-lg" placeholder="Your Requirement"></textarea>
          <button className="w-full bg-primary text-white py-3 rounded-lg">Submit</button>
        </form>
      </div>
    </section>
  )
}
