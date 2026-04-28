import { useEffect, useRef, useState } from 'react';
import { GraduationCap, Award, Users, BookOpen, CheckCircle, Star } from 'lucide-react';

const credentials = [
  { icon: GraduationCap, title: 'BSc. Nutrition & Dietetics', desc: 'Qualified Dietitian' },
  { icon: Award, title: 'Certified Clinical Nutritionist', desc: 'Professional Certification' },
  { icon: Users, title: 'Community Health Expert', desc: 'Public Health Nutrition' },
  { icon: BookOpen, title: 'Continuous Research', desc: 'Evidence-Based Practice' },
];

const specializations = [
  'Weight Management',
  'Clinical Nutrition',
  'Sports Nutrition',
  'Pediatric Nutrition',
  'PCOS/PCOD Diet',
  'Diabetes Management',
  'Thyroid Diet Plans',
  'Gut Health',
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="relative py-20 sm:py-28 bg-white overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-50/60 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-peach-100/40 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div ref={ref} className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 ${visible ? 'visible' : ''}`}>
        {/* Section Header */}
        <div className={`text-center mb-16 ${visible ? 'animate-slide-up' : 'opacity-0'}`}>
          <span className="font-dancing text-2xl sm:text-3xl text-emerald-500">Get to Know</span>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold text-emerald-900 mt-2">
            About <span className="text-gradient">DN Ayesha</span>
          </h2>
          <div className="mt-4 mx-auto w-24 h-1 bg-gradient-to-r from-emerald-500 to-lime-400 rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Image / Visual */}
          <div className={`relative ${visible ? 'animate-slide-in' : 'opacity-0'}`}>
            <div className="relative mx-auto max-w-md">
              {/* Background shape */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-200 to-lime-100 rounded-[2rem] rotate-3 scale-105" />
              
              {/* Main card */}
              <div className="relative bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-[2rem] p-8 sm:p-10 text-white shadow-2xl shadow-emerald-200/50">
                <div className="text-center">
                  <div className="w-28 h-28 sm:w-32 sm:h-32 mx-auto rounded-full bg-white/20 flex items-center justify-center mb-6 ring-4 ring-white/30">
                    <span className="text-6xl sm:text-7xl">👩‍⚕️</span>
                  </div>
                  <h3 className="font-playfair text-2xl sm:text-3xl font-bold">Ayesha Sarwar Butt</h3>
                  <p className="font-dancing text-lg sm:text-xl text-emerald-200 mt-1">Dietitian & Nutritionist</p>
                  
                  <div className="flex justify-center gap-1 mt-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-emerald-200 text-sm mt-2">Rated 5.0 by 500+ clients</p>
                </div>

                {/* Credential grid */}
                <div className="grid grid-cols-2 gap-3 mt-8">
                  {credentials.map((cred) => (
                    <div
                      key={cred.title}
                      className="bg-white/10 rounded-xl p-3 text-center hover:bg-white/20 transition-colors"
                    >
                      <cred.icon className="w-5 h-5 mx-auto mb-1.5 text-lime-300" />
                      <p className="text-xs font-semibold leading-tight">{cred.title}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating decoration */}
              <div className="absolute -top-4 -right-4 bg-peach-200 rounded-2xl p-3 shadow-lg animate-float">
                <span className="text-3xl">🥗</span>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-lime-200 rounded-2xl p-3 shadow-lg animate-float-delay">
                <span className="text-3xl">🌱</span>
              </div>
            </div>
          </div>

          {/* Right: Text */}
          <div className={`space-y-6 ${visible ? 'animate-slide-up' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
            <div>
              <h3 className="font-playfair text-2xl sm:text-3xl font-bold text-emerald-900">
                Your Partner in Health & Wellness
              </h3>
              <p className="mt-4 text-emerald-700/80 leading-relaxed">
                I'm <strong className="text-emerald-800">DN Ayesha Sarwar Butt</strong>, a passionate 
                Dietitian and Nutritionist dedicated to helping individuals achieve their health goals 
                through personalized, science-backed nutrition plans. With years of clinical experience 
                and a deep understanding of human nutrition, I craft dietary solutions that work for 
                your unique body and lifestyle.
              </p>
              <p className="mt-3 text-emerald-700/80 leading-relaxed">
                My approach combines evidence-based nutrition science with compassionate care, 
                ensuring every client receives a tailored plan that is not only effective but also 
                sustainable and enjoyable. From weight management to clinical nutrition therapy, 
                I'm here to guide you every step of the way.
              </p>
            </div>

            {/* Specializations */}
            <div>
              <h4 className="font-semibold text-emerald-800 mb-3 flex items-center gap-2">
                <span className="w-8 h-0.5 bg-emerald-500 rounded-full" />
                Specializations
              </h4>
              <div className="grid grid-cols-2 gap-2">
                {specializations.map((spec) => (
                  <div key={spec} className="flex items-center gap-2 text-sm text-emerald-700">
                    <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    {spec}
                  </div>
                ))}
              </div>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-emerald-600 to-emerald-500 text-white font-semibold rounded-full shadow-lg shadow-emerald-200 hover:shadow-emerald-300 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              Let's Work Together
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
