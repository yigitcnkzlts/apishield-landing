import Navbar from "@/components/Navbar";
import HeroSection from "@/components/hero-section";
import IntroSection from "@/components/intro-section";
import GartnerBanner from "@/components/gartner-banner";
import WhyApifortSection from "@/components/why-apifort-section";
import FeaturesSection from "@/components/features-section";
import AdvancedInfoSection from "@/components/advanced-info-section";
import RiskScannerSection from "@/components/risk-scanner-section";
import PartnersSection from "@/components/partners-section";
import FooterSection from "@/components/footer-section";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#040816]">
      <Navbar />
      <HeroSection />
      <IntroSection />
      <GartnerBanner />
      <WhyApifortSection />
      <FeaturesSection />
      <AdvancedInfoSection />
      <RiskScannerSection />
      <PartnersSection />
      <FooterSection />
    </main>
  );
}
