import Navigation from '@/components/Navigation';
import AnimatedBackground from '@/components/AnimatedBackground';
import HeroSection from '@/components/HeroSection';
import LogoSlider from '@/components/LogoSlider';
import ProjectsSection from '@/components/ProjectsSection';

const Index = () => {
  return (
    <div className="relative bg-background overflow-x-hidden">
      <AnimatedBackground />
      <Navigation />
      <HeroSection />
      <LogoSlider />
      <ProjectsSection />
    </div>
  );
};

export default Index;