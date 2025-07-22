import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import ServicesSection from "@/components/services-section";
import ResultsSection from "@/components/results-section";
import ClientsSection from "@/components/clients-section";
import PricingSection from "@/components/pricing-section";
import ConceptToWebSection from "@/components/concept-to-web-section";
import TeamSection from "@/components/team-section";
import FAQSection from "@/components/faq-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <ServicesSection />
      <ResultsSection />
      <ClientsSection />
      <PricingSection />
      <ConceptToWebSection />
      <TeamSection />
      <FAQSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
