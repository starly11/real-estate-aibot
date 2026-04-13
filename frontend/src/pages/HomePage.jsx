import PageWrapper from '../components/layout/PageWrapper';
import HeroSection from '../components/sections/HeroSection';
import StatsBar from '../components/sections/StatsBar';
import ServicesSection from '../components/sections/ServicesSection';
import FeaturedProperties from '../components/sections/FeaturedProperties';
import HowItWorks from '../components/sections/HowItWorks';
import TestimonialsSection from '../components/sections/TestimonialsSection';
import CtaBanner from '../components/sections/CtaBanner';
import { mockProperties } from '../data/mockProperties';
import { mockTestimonials } from '../data/mockTestimonials';

export function HomePage() {
  return (
    <PageWrapper>
      <HeroSection />
      <StatsBar />
      <ServicesSection />
      <FeaturedProperties properties={mockProperties.slice(0, 3)} />
      <HowItWorks />
      <TestimonialsSection testimonials={mockTestimonials} />
      <CtaBanner />
    </PageWrapper>
  );
}

export default HomePage;
