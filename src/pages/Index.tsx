import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AnalyticsSection from '@/components/AnalyticsSection';
import MetricsSection from '@/components/MetricsSection';
import HowItWorksSection from '@/components/HowItWorksSection';
import TrustSection from '@/components/TrustSection';
import FAQSection from '@/components/FAQSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <AnalyticsSection />
        <MetricsSection />
        <HowItWorksSection />
        <TrustSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
