import Navigation from '@/components/Navigation';
import AnimatedBackground from '@/components/AnimatedBackground';
import HeroSection from '@/components/HeroSection';
import LogoSlider from '@/components/LogoSlider';
import ProjectsSection from '@/components/ProjectsSection';
import TestimonialQuote from '@/components/TestimonialQuote';
import ServicesSection from '@/components/ServicesSection';
import DesigningExperiencesSection from '@/components/DesigningExperiencesSection';
import PricingSection from '@/components/PricingSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import FAQSection from '@/components/FAQSection';
import BlogSection from '@/components/BlogSection';
import FooterCTA from '@/components/FooterCTA';

const Index = () => {
  return (
    <div className="relative bg-background overflow-x-hidden">
      <AnimatedBackground />
      <Navigation />
      <HeroSection />
      <LogoSlider />
      <ProjectsSection />
      <TestimonialQuote />
      <ServicesSection />
      <DesigningExperiencesSection />
      <PricingSection />
      <LogoSlider />
      <TestimonialsSection />
      <FAQSection />
      <BlogSection />
      <FooterCTA />
    </div>
  );
};

export default Index;
