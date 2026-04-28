import { Leaf, Heart, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-900 text-white overflow-hidden">
      {/* Top wave */}
      <div className="absolute top-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 0L60 7.5C120 15 240 30 360 35C480 40 600 35 720 27.5C840 20 960 10 1080 12.5C1200 15 1320 30 1380 37.5L1440 45V0H0Z"
            fill="white"
            fillOpacity="0.05"
          />
        </svg>
      </div>

      {/* Decorative */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl" />
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-lime-400/10 rounded-full blur-2xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8 relative z-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-lime-500 flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="font-playfair font-bold text-lg">DN Ayesha</span>
                <p className="text-emerald-300 text-xs">Sarwar Butt</p>
              </div>
            </div>
            <p className="text-emerald-300/70 text-sm leading-relaxed">
              Your trusted nutrition partner. Transforming lives through personalized, 
              evidence-based dietary guidance and holistic wellness coaching.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-playfair font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'About', 'Services', 'BMI Calculator', 'Testimonials', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(' ', '')}`}
                    className="text-emerald-300/70 hover:text-lime-400 transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-playfair font-bold text-lg mb-4">Services</h4>
            <ul className="space-y-2">
              {['Weight Management', 'Clinical Nutrition', 'Sports Nutrition', 'PCOS/Thyroid Diet', 'Pediatric Nutrition', 'Body Composition'].map((s) => (
                <li key={s}>
                  <a href="#services" className="text-emerald-300/70 hover:text-lime-400 transition-colors text-sm">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-playfair font-bold text-lg mb-4">Stay Updated</h4>
            <p className="text-emerald-300/70 text-sm mb-4">
              Subscribe for nutrition tips and wellness advice.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder-emerald-300/40 text-sm focus:outline-none focus:border-lime-400 transition-all"
              />
              <button className="px-4 py-2.5 bg-gradient-to-r from-lime-400 to-emerald-500 rounded-xl hover:shadow-lg transition-all hover:scale-105">
                →
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-emerald-700/50 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-emerald-300/60 text-sm text-center sm:text-left">
              © 2025 DN Ayesha Sarwar Butt. All rights reserved. Made with{' '}
              <Heart className="w-3.5 h-3.5 inline text-red-400 fill-red-400" /> for better health.
            </p>

            {/* Scroll to top */}
            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full bg-emerald-700 hover:bg-emerald-600 flex items-center justify-center transition-all hover:scale-110 hover:-translate-y-1"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
