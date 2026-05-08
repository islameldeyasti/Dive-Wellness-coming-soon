import HeroSection from '../sections/home/HeroSection'
import MissionSection from '../sections/home/MissionSection'
import BusinessModelSection from '../sections/home/BusinessModelSection'
import ProductsSection from '../sections/home/ProductsSection'
import PartnershipSection from '../sections/home/PartnershipSection'
import CTASection from '../sections/home/CTASection'
import SEO from '../components/SEO'

const Home = () => {
  return (
    <>
      <SEO
        title="Global Wellness Platform"
        description="Dive Wellness builds a global wellness ecosystem with premium beverages, partnerships, and impact-led programs for healthier lifestyles."
        path="/"
        image="/hero3.webp"
        keywords="Dive Wellness, global wellness platform, wellness ecosystem, premium wellness products, partnership wellness"
      />
      <HeroSection />
      <BusinessModelSection />
      <PartnershipSection />

      <CTASection />
    </>
  )
}

export default Home
