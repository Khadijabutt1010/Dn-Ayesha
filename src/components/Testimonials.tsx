import { useEffect, useRef, useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Fatima Khan',
    role: 'Weight Loss Client',
    text: 'DN Ayesha completely transformed my relationship with food. I lost 15kg in 4 months with her customized diet plan. Her support and guidance were incredible throughout my journey!',
    rating: 5,
    emoji: '👩',
    result: '-15kg in 4 months',
  },
  {
    name: 'Ahmed Raza',
    role: 'Diabetes Management',
    text: 'Being diagnosed with Type 2 diabetes was scary, but DN Ayesha\'s nutritional guidance helped me manage my blood sugar levels naturally. My HbA1c dropped from 9.2 to 6.5!',
    rating: 5,
    emoji: '👨',
    result: 'HbA1c: 9.2 → 6.5',
  },
  {
    name: 'Sana Malik',
    role: 'PCOS Diet Client',
    text: 'After years of struggling with PCOS, Ayesha\'s anti-inflammatory diet plan helped regulate my cycles and reduce symptoms dramatically. She truly understands hormonal health.',
    rating: 5,
    emoji: '👩',
    result: 'PCOS symptoms reduced',
  },
  {
    name: 'Usman Ali',
    role: 'Sports Nutrition',
    text: 'As a professional athlete, I needed precise nutrition. DN Ayesha designed a performance diet that increased my endurance by 30%. Highly recommended for athletes!',
    rating: 5,
    emoji: '🧑',
    result: '+30% endurance',
  },
  {
    name: 'Hira Javed',
    role: 'Prenatal Nutrition',
    text: 'Ayesha guided me through my entire pregnancy with proper nutrition plans. Both my baby and I stayed healthy throughout. She is truly amazing at what she does!',
    rating: 5,
    emoji: '👩',
    result: 'Healthy pregnancy',
  },
  {
    name: 'Bilal Hussain',
    role: 'Weight Gain Program',
    text: 'I was severely underweight and nothing worked until I consulted DN Ayesha. Her structured meal plans helped me gain 10kg of healthy weight in just 3 months.',
    rating: 5,
    emoji: '👨',
    result: '+10kg healthy gain',
  },
];

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [current, setCurrent] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!autoPlay) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [autoPlay]);

  const next = () => {
    setAutoPlay(false);
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setAutoPlay(false);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const t = testimonials[current];

  return (
    <section id="testimonials" className="relative py-20 sm:py-28 bg-white overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-50/60 rounded-full blur-3xl -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-peach-100/40 rounded-full blur-3xl translate-x-1/2" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-mint-100/20 rounded-full blur-3xl" />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className={`text-center mb-16 ${visible ? 'animate-slide-up' : 'opacity-0'}`}>
          <span className="font-dancing text-2xl sm:text-3xl text-emerald-500">Client Love</span>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold text-emerald-900 mt-2">
            Success <span className="text-gradient">Stories</span>
          </h2>
          <p className="mt-4 text-emerald-700/70 max-w-2xl mx-auto">
            Real results from real clients who transformed their health with DN Ayesha's guidance.
          </p>
          <div className="mt-4 mx-auto w-24 h-1 bg-gradient-to-r from-emerald-500 to-lime-400 rounded-full" />
        </div>

        {/* Main Testimonial Card */}
        <div className={`max-w-4xl mx-auto ${visible ? 'animate-scale-in' : 'opacity-0'}`}>
          <div className="relative bg-gradient-to-br from-emerald-50 to-mint-50 rounded-3xl p-8 sm:p-12 shadow-xl shadow-emerald-100/50 border border-emerald-100">
            {/* Quote icon */}
            <div className="absolute -top-5 left-8 sm:left-12 w-10 h-10 bg-gradient-to-br from-emerald-500 to-lime-500 rounded-xl flex items-center justify-center shadow-lg">
              <Quote className="w-5 h-5 text-white" />
            </div>

            <div className="grid md:grid-cols-3 gap-8 items-center">
              {/* Left: Avatar & Info */}
              <div className="text-center">
                <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-4xl shadow-lg shadow-emerald-200 mb-4">
                  {t.emoji}
                </div>
                <h4 className="font-playfair text-lg font-bold text-emerald-900">{t.name}</h4>
                <p className="text-sm text-emerald-600">{t.role}</p>
                <div className="flex justify-center gap-0.5 mt-2">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <div className="mt-3 inline-block px-3 py-1 bg-emerald-100 rounded-full">
                  <span className="text-xs font-bold text-emerald-700">{t.result}</span>
                </div>
              </div>

              {/* Right: Text */}
              <div className="md:col-span-2">
                <p className="text-emerald-800 leading-relaxed text-base sm:text-lg italic">
                  "{t.text}"
                </p>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full bg-emerald-100 hover:bg-emerald-200 text-emerald-700 flex items-center justify-center transition-all hover:scale-110"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setCurrent(i); setAutoPlay(false); }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === current ? 'w-8 bg-emerald-500' : 'w-2 bg-emerald-200 hover:bg-emerald-300'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full bg-emerald-100 hover:bg-emerald-200 text-emerald-700 flex items-center justify-center transition-all hover:scale-110"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Small cards */}
        <div className={`grid grid-cols-2 md:grid-cols-3 gap-4 mt-12 ${visible ? 'stagger-children visible' : 'stagger-children'}`}>
          {[
            { label: 'Clients Transformed', value: '500+', emoji: '🎯' },
            { label: 'Avg Weight Lost', value: '12kg', emoji: '⚖️' },
            { label: 'Success Rate', value: '95%', emoji: '🏆' },
            { label: 'Countries Served', value: '5+', emoji: '🌍' },
            { label: 'Diet Plans Created', value: '1000+', emoji: '📋' },
            { label: 'Client Satisfaction', value: '4.9/5', emoji: '⭐' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="text-center p-4 rounded-2xl bg-gradient-to-br from-emerald-50 to-white border border-emerald-100 hover:shadow-lg hover:shadow-emerald-50 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="text-2xl mb-2">{stat.emoji}</div>
              <div className="text-2xl font-bold text-emerald-800">{stat.value}</div>
              <div className="text-xs text-emerald-600/70 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
