import { useEffect, useRef, useState } from 'react';

const tips = [
  {
    emoji: '💧',
    title: 'Stay Hydrated',
    desc: 'Drink at least 8 glasses of water daily. Add lemon or cucumber for natural flavor.',
    color: 'from-blue-400 to-cyan-400',
  },
  {
    emoji: '🥬',
    title: 'Eat Your Greens',
    desc: 'Include dark leafy vegetables in every meal for essential vitamins and minerals.',
    color: 'from-emerald-400 to-green-500',
  },
  {
    emoji: '🍎',
    title: 'Rainbow Plate',
    desc: 'Eat fruits and vegetables of different colors to get a wide range of nutrients.',
    color: 'from-red-400 to-pink-400',
  },
  {
    emoji: '🥜',
    title: 'Healthy Fats',
    desc: 'Include nuts, seeds, and olive oil for essential fatty acids and brain health.',
    color: 'from-amber-400 to-orange-400',
  },
  {
    emoji: '🍗',
    title: 'Protein Power',
    desc: 'Include lean protein in every meal to maintain muscle mass and stay satiated.',
    color: 'from-orange-400 to-red-400',
  },
  {
    emoji: '⏰',
    title: 'Meal Timing',
    desc: 'Eat at regular intervals and avoid skipping meals to maintain stable blood sugar.',
    color: 'from-purple-400 to-indigo-400',
  },
];

export default function NutritionTips() {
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
    <section className="relative py-20 sm:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-peach-100/30 to-white" />
      <div className="absolute top-20 right-10 text-5xl opacity-20 animate-float">🍐</div>
      <div className="absolute bottom-20 left-10 text-5xl opacity-20 animate-float-slow">🫑</div>

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className={`text-center mb-16 ${visible ? 'animate-slide-up' : 'opacity-0'}`}>
          <span className="font-dancing text-2xl sm:text-3xl text-peach-500">Daily Wellness</span>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold text-emerald-900 mt-2">
            Nutrition <span className="text-gradient">Tips</span>
          </h2>
          <p className="mt-4 text-emerald-700/70 max-w-2xl mx-auto">
            Simple yet powerful nutrition tips by DN Ayesha to help you make healthier choices every day.
          </p>
          <div className="mt-4 mx-auto w-24 h-1 bg-gradient-to-r from-peach-400 to-emerald-400 rounded-full" />
        </div>

        {/* Tips Grid */}
        <div className={`grid sm:grid-cols-2 lg:grid-cols-3 gap-6 ${visible ? 'stagger-children visible' : 'stagger-children'}`}>
          {tips.map((tip, i) => (
            <div
              key={i}
              className="group relative bg-white rounded-2xl p-6 border border-emerald-100/50 hover:shadow-xl hover:shadow-emerald-100/30 transition-all duration-500 hover:-translate-y-2 overflow-hidden"
            >
              {/* Top gradient bar */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${tip.color} opacity-60 group-hover:opacity-100 transition-opacity`} />

              <div className="flex items-start gap-4">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${tip.color} flex items-center justify-center text-2xl flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform`}>
                  {tip.emoji}
                </div>
                <div>
                  <h3 className="font-playfair text-lg font-bold text-emerald-900 mb-1">{tip.title}</h3>
                  <p className="text-sm text-emerald-700/70 leading-relaxed">{tip.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
