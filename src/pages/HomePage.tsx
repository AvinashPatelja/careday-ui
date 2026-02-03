import BookingSection from '../components/BookingSection'
import ChatButton from '../components/ChatButton'
import ContactSection from '../components/ContactSection'
import FaqSection from '../components/FaqSection'
import FeaturesSection from '../components/FeaturesSection'
import Footer from '../components/Footer'
import HeroSection from '../components/HeroSection'
import HowItWorksSection from '../components/HowItWorksSection'
import PricingSection from '../components/PricingSection'
import ServicesSection from '../components/ServicesSection'
import TestimonialsSection from '../components/TestimonialsSection'
import TrustBar from '../components/TrustBar'

interface HomePageProps {
  canSelectService: boolean
  selectedService: string
  onBookClick: () => void
  onSelectService: (serviceTitle: string) => void
  isBookingVisible: boolean
}

export default function HomePage({
  canSelectService,
  selectedService,
  onBookClick,
  onSelectService,
  isBookingVisible,
}: HomePageProps) {
  return (
    <div className="font-body bg-light text-gray-800">
      <HeroSection onBookClick={onBookClick} />
      <TrustBar />
      <ServicesSection canSelect={canSelectService} selectedService={selectedService} onSelectService={onSelectService} />
      <BookingSection isVisible={isBookingVisible} selectedService={selectedService} />
      <FeaturesSection />
      <TestimonialsSection />
      <PricingSection />
      <HowItWorksSection />
      <FaqSection />
      <ContactSection />
      <Footer />
      <ChatButton />
    </div>
  )
}
