import { detailedFeatures } from '../data/homeData'

export default function FeaturesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-16">Holistic Care Services</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {detailedFeatures.map((feature) => (
            <div key={feature.title} className="bg-blue-50 p-8 rounded-2xl border border-blue-100">
              <div>
                <span className="text-4xl mb-4">{feature.icon}</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                {feature.items.map((item) => (
                  <li key={item}>- {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
