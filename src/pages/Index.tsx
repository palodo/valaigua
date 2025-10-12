import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import Benefits from "@/components/Benefits";
import AboutSection from "@/components/AboutSection";
import DemoSection from "@/components/DemoSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <div className="h-20"></div>
      <Navbar />
      <Hero />
      <Products />
      <Benefits />
      <AboutSection />
      <DemoSection />
      <Footer />
    </div>
  );
};

export default Index;
