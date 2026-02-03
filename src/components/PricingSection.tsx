import { pricingPlans } from '../data/homeData'

export default function PricingSection() {
  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-4">Transparent Pricing</h2>
        <p className="text-center text-gray-600 mb-14 max-w-2xl mx-auto">
          Choose the care plan that best fits your family's needs.
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {pricingPlans.map((plan) => (
            <div
              key={plan.name}
              className={`border rounded-2xl p-8 hover:shadow-lg transition-shadow ${
                plan.highlight ? 'border-primary shadow-xl relative bg-white md:-translate-y-4' : 'border-gray-200'
              }`}
            >
              {plan.highlight && (
                <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">
                  MOST POPULAR
                </div>
              )}
              <h3 className="text-xl font-bold text-gray-800 mb-2">{plan.name}</h3>
              <div className="text-4xl font-bold text-primary mb-4">
                {plan.price}
                <span className="text-sm font-normal text-gray-500">/mo</span>
              </div>
              <p className="text-gray-600 text-sm mb-6">{plan.summary}</p>
              <ul className="space-y-3 text-sm text-gray-600 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature}>- {feature}</li>
                ))}
              </ul>
              <button className="block w-full py-3 rounded-xl border border-primary text-primary font-semibold text-center hover:bg-blue-50 transition">
                Choose {plan.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
