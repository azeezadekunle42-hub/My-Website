import Navigation from '@/components/Navigation';
import AnimatedBackground from '@/components/AnimatedBackground';
import ScrollMorphSection from '@/components/ScrollMorphSection';
import LogoSlider from '@/components/LogoSlider';

const Index = () => {
  return (
    <div className="relative bg-background overflow-x-hidden">
      <AnimatedBackground />
      <Navigation />
      <ScrollMorphSection />
      <LogoSlider />
    </div>
  );
};

export default Index;
