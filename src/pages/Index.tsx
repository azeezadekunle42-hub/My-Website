import Navigation from '@/components/Navigation';
import AnimatedBackground from '@/components/AnimatedBackground';
import HeroSection from '@/components/HeroSection';
import LogoSlider from '@/components/LogoSlider';
import ProjectsSection from '@/components/ProjectsSection';
import TestimonialSection from '@/components/TestimonialSection';
import ServicesSection from '@/components/ServicesSection';

const Index = () => {
  return (
    <div className="relative bg-background overflow-x-hidden">
      <AnimatedBackground />
      <Navigation />
      <HeroSection />
      <LogoSlider />
      <ProjectsSection />
      <TestimonialSection />
      <ServicesSection />
    </div>
  );
};

export default Index;