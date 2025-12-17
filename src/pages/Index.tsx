import Navigation from '@/components/Navigation';
import AnimatedBackground from '@/components/AnimatedBackground';
import HeroSection from '@/components/HeroSection';
import SocialProofSection from '@/components/SocialProofSection';
import ProjectsSection from '@/components/ProjectsSection';
import LogoSlider from '@/components/LogoSlider';

const Index = () => {
  return (
    <div className="relative bg-background overflow-x-hidden">
      <AnimatedBackground />
      <Navigation />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* Social Proof Section - 99+ Happy Clients */}
      <SocialProofSection />
      
      {/* Latest Projects Section */}
      <ProjectsSection />
      
      {/* Logo Slider */}
      <LogoSlider />
      
      {/* Footer Spacer */}
      <div className="h-20 bg-background" />
    </div>
  );
};

export default Index;
