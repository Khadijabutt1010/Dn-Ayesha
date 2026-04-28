import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import BMICalculator from './components/BMICalculator';
import NutritionTips from './components/NutritionTips';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white font-inter">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <BMICalculator />
      <NutritionTips />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
