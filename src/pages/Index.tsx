import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Branches from "@/components/Branches";
import Mission from "@/components/Mission";
import Partnership from "@/components/Partnership";
import Contact from "@/components/Contact";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Branches />
      <Mission />
      <Partnership />
      <Contact />
      <WhatsAppFloat />
    </div>
  );
};

export default Index;
