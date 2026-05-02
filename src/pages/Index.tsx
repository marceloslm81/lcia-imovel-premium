import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import PropertyGallery from "@/components/PropertyGallery";
import CTASection from "@/components/CTASection";
import Testimonials from "@/components/Testimonials";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="relative overflow-x-clip">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="mesh-overlay absolute inset-0 opacity-50" />
        <div className="absolute -top-48 -left-24 h-[32rem] w-[32rem] rounded-full bg-primary/20 blur-[130px]" />
        <div className="absolute top-[35%] -right-32 h-[28rem] w-[28rem] rounded-full bg-violet-500/20 blur-[120px]" />
      </div>
      <Header />
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <PropertyGallery />
        <CTASection />
        <Testimonials />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
