import Navbar from "./components/Navbar";
import HeroCarousel from "./components/HeroCarousel";
import OffersStrip from "./components/OffersStrip";
import About from "./components/About";
import ProductCategories from "./components/ProductCategories";
import GifShowcase from "./components/GifShowcase";
import Testimonials from "./components/Testimonials";
import Faq from "./components/Faq";
import ContactSection from "./components/ContactSection";
import FloatingActions from "./components/FloatingActions";
import MobileCallBar from "./components/MobileCallBar";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-cream-50 pb-16 sm:pb-0">
      <Navbar />
      <HeroCarousel />
      <OffersStrip />
      <About />
      <ProductCategories />
      <GifShowcase />
      <Testimonials />
      <Faq />
      <ContactSection />
      <Footer />
      <FloatingActions />
      <MobileCallBar />
    </div>
  );
}
