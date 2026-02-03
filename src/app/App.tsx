import { HeroSection } from '@/app/components/HeroSection';
import { FeaturesSection } from '@/app/components/FeaturesSection';
import { ShowcaseSection } from '@/app/components/ShowcaseSection';
import { TestimonialsSection } from '@/app/components/TestimonialsSection';
import { PricingSection } from '@/app/components/PricingSection';
import { Footer } from '@/app/components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white">
      <HeroSection />
      <FeaturesSection />
      <ShowcaseSection />
      <TestimonialsSection />
      <PricingSection />
      <Footer />
    </div>
  );
}
