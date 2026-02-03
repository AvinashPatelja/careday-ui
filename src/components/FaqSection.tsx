export default function FaqSection() {
  return (
    <section id="faq" className="bg-gray-100 py-20">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-heading font-bold text-center mb-8">FAQs</h2>
        <details className="bg-white p-4 rounded-lg mb-4">
          <summary className="font-semibold">Do you provide reliable nanny services?</summary>
          <p className="mt-2 text-gray-600">Yes, all nannies are verified, trained, and background checked.</p>
        </details>
        <details className="bg-white p-4 rounded-lg">
          <summary className="font-semibold">Is home elderly care available?</summary>
          <p className="mt-2 text-gray-600">We offer certified in-home senior care across Bangalore.</p>
        </details>
      </div>
    </section>
  )
}
