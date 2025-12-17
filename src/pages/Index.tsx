import Navigation from '@/components/Navigation';
import AnimatedBackground from '@/components/AnimatedBackground';
import HeroSection from '@/components/HeroSection';
import LogoSlider from '@/components/LogoSlider';
import SocialProofSection from '@/components/SocialProofSection';
import ProjectsSection from '@/components/ProjectsSection';

const Index = () => {
  return (
    <div className="relative bg-background overflow-x-hidden">
      <AnimatedBackground />
      <Navigation />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* Logo Slider with Client Proof */}
      <LogoSlider />
      
      {/* Social Proof Section */}
      <SocialProofSection />
      
      {/* Latest Projects Section */}
      <ProjectsSection />
      
      {/* Footer Spacer */}
      <div className="h-20 bg-background" />
    </div>
  );
};

export default Index;
