import { services } from '../data/homeData'

interface ServicesSectionProps {
  canSelect: boolean
  selectedService: string
  onSelectService: (serviceTitle: string) => void
}

export default function ServicesSection({
  canSelect,
  selectedService,
  onSelectService,
}: ServicesSectionProps) {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-4">Our Core Care Plans</h2>
        <p className="text-center text-gray-600 mb-14 max-w-2xl mx-auto">
          Flexible and reliable care packages tailored for your family's specific needs.
        </p>

        <div className="grid md:grid-cols-2 gap-10">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
            >
              <div className="h-64 w-full overflow-hidden bg-slate-100">
                <img
                  src={service.image}
                  alt={service.title}
                  className={`h-full w-full object-cover ${service.imageClassName ?? 'object-center'}`}
                  loading="lazy"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-semibold mb-4">{service.title}</h3>
                <ul className="grid grid-cols-2 gap-3 text-gray-700 text-sm">
                  {service.features.map((feature) => (
                    <li key={feature}>- {feature}</li>
                  ))}
                </ul>
                {canSelect && (
                  <button
                    className={`mt-6 px-5 py-2 rounded-lg text-sm font-semibold ${
                      selectedService === service.title
                        ? 'bg-primary text-white'
                        : 'border border-gray-200 text-gray-700'
                    }`}
                    onClick={() => onSelectService(service.title)}
                  >
                    {selectedService === service.title ? 'Selected' : 'Select Service'}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
