import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

const services = [
  {
    emoji: '🥗',
    title: 'Personalized Diet Plans',
    desc: 'Custom meal plans tailored to your body type, lifestyle, and health goals for sustainable results.',
    color: 'from-emerald-400 to-emerald-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
  },
  {
    emoji: '⚖️',
    title: 'Weight Management',
    desc: 'Scientific approach to healthy weight loss or gain with balanced nutrition and lifestyle modifications.',
    color: 'from-lime-400 to-emerald-500',
    bg: 'bg-lime-50',
    border: 'border-lime-200',
  },
  {
    emoji: '🩺',
    title: 'Clinical Nutrition',
    desc: 'Specialized nutrition therapy for diabetes, hypertension, PCOS, thyroid, and other medical conditions.',
    color: 'from-teal-400 to-emerald-600',
    bg: 'bg-teal-50',
    border: 'border-teal-200',
  },
  {
    emoji: '🏋️',
    title: 'Sports Nutrition',
    desc: 'Performance-focused nutrition plans for athletes and fitness enthusiasts to optimize training.',
    color: 'from-emerald-500 to-lime-500',
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
  },
  {
    emoji: '👶',
    title: 'Pediatric Nutrition',
    desc: 'Specialized dietary guidance for children\'s growth, development, and healthy eating habits.',
    color: 'from-peach-400 to-peach-500',
    bg: 'bg-peach-100',
    border: 'border-peach-200',
  },
  {
    emoji: '📊',
    title: 'Body Composition Analysis',
    desc: 'Comprehensive anthropometric assessment including BMI, body fat percentage, and metabolic analysis.',
    color: 'from-emerald-500 to-teal-600',
    bg: 'bg-mint-100',
    border: 'border-emerald-200',
  },
  {
    emoji: '🫄',
    title: 'Prenatal & Postnatal Nutrition',
    desc: 'Nutritional support for expectant and new mothers ensuring optimal health for mom and baby.',
    color: 'from-pink-400 to-peach-400',
    bg: 'bg-pink-50',
    border: 'border-pink-200',
  },
  {
    emoji: '🧘',
    title: 'Lifestyle & Wellness Coaching',
    desc: 'Holistic approach combining nutrition, mindfulness, and lifestyle changes for overall wellbeing.',
    color: 'from-emerald-400 to-lime-400',
    bg: 'bg-emerald-50',
    border: 'border-lime-200',
  },
];

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="relative py-20 sm:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-emerald-50/50 to-white" />
      <div className="absolute top-20 left-1/4 w-72 h-72 bg-lime-100/40 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-peach-100/30 rounded-full blur-3xl" />

      {/* Decorative elements */}
      <div className="absolute top-10 right-10 text-4xl opacity-30 animate-float">🍊</div>
      <div className="absolute bottom-10 left-10 text-4xl opacity-30 animate-float-slow">🥝</div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 ${visible ? 'animate-slide-up' : 'opacity-0'}`}>
          <span className="font-dancing text-2xl sm:text-3xl text-emerald-500">What I Offer</span>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold text-emerald-900 mt-2">
            My <span className="text-gradient">Services</span>
          </h2>
          <p className="mt-4 text-emerald-700/70 max-w-2xl mx-auto">
            Comprehensive nutrition and wellness services designed to transform your health journey
            with evidence-based, personalized care.
          </p>
          <div className="mt-4 mx-auto w-24 h-1 bg-gradient-to-r from-emerald-500 to-lime-400 rounded-full" />
        </div>

        {/* Services Grid */}
        <div className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-6 ${visible ? 'stagger-children visible' : 'stagger-children'}`}>
          {services.map((service) => (
            <div
              key={service.title}
              className={`group relative ${service.bg} ${service.border} border rounded-2xl p-6 hover:shadow-xl hover:shadow-emerald-100/50 transition-all duration-500 hover:-translate-y-2 cursor-pointer overflow-hidden`}
            >
              {/* Hover gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`} />

              <div className="relative z-10">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {service.emoji}
                </div>
                <h3 className="font-playfair text-lg font-bold text-emerald-900 group-hover:text-white transition-colors duration-300 mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-emerald-700/70 group-hover:text-white/90 transition-colors duration-300 leading-relaxed">
                  {service.desc}
                </p>
                <div className="mt-4 flex items-center gap-1 text-emerald-600 group-hover:text-white text-sm font-medium transition-colors duration-300">
                  Learn more
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
