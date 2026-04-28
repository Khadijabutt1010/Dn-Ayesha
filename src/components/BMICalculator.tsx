import { useState, useEffect, useRef } from 'react';
import { Calculator, Info, RotateCcw } from 'lucide-react';

const bmiCategories = [
  { range: '< 18.5', label: 'Underweight', color: 'bg-blue-400', textColor: 'text-blue-700', emoji: '🔵', advice: 'Consider a balanced diet to gain healthy weight.' },
  { range: '18.5–24.9', label: 'Normal', color: 'bg-emerald-500', textColor: 'text-emerald-700', emoji: '🟢', advice: 'Great! Maintain your healthy lifestyle.' },
  { range: '25–29.9', label: 'Overweight', color: 'bg-yellow-400', textColor: 'text-yellow-700', emoji: '🟡', advice: 'Consider dietary adjustments and exercise.' },
  { range: '30–34.9', label: 'Obese I', color: 'bg-orange-400', textColor: 'text-orange-700', emoji: '🟠', advice: 'Consult a nutritionist for a personalized plan.' },
  { range: '≥ 35', label: 'Obese II+', color: 'bg-red-500', textColor: 'text-red-700', emoji: '🔴', advice: 'Seek professional guidance for weight management.' },
];

function getBMICategory(bmi: number) {
  if (bmi < 18.5) return 0;
  if (bmi < 25) return 1;
  if (bmi < 30) return 2;
  if (bmi < 35) return 3;
  return 4;
}



export default function BMICalculator() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState<number | null>(null);
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric');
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

  const calculateBMI = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    if (!w || !h || w <= 0 || h <= 0) return;
    
    let result: number;
    if (unit === 'metric') {
      result = w / ((h / 100) ** 2);
    } else {
      result = (w * 703) / (h ** 2);
    }
    setBmi(Math.round(result * 10) / 10);
  };

  const reset = () => {
    setWeight('');
    setHeight('');
    setBmi(null);
  };

  const category = bmi !== null ? bmiCategories[getBMICategory(bmi)] : null;

  return (
    <section id="bmi" className="relative py-20 sm:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-900" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(16,185,129,0.3),_transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(132,204,22,0.15),_transparent_50%)]" />

      {/* Decorative */}
      <div className="absolute top-10 left-10 text-5xl opacity-20 animate-float">📏</div>
      <div className="absolute bottom-10 right-10 text-5xl opacity-20 animate-float-slow">⚖️</div>
      <div className="absolute top-1/3 right-20 w-32 h-32 border border-emerald-500/20 rounded-full" />
      <div className="absolute bottom-1/3 left-20 w-24 h-24 border border-lime-400/20 rounded-full" />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 ${visible ? 'animate-slide-up' : 'opacity-0'}`}>
          <span className="font-dancing text-2xl sm:text-3xl text-lime-400">Check Your Health</span>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-2">
            BMI <span className="text-gradient-warm">Calculator</span>
          </h2>
          <p className="mt-4 text-emerald-200/70 max-w-2xl mx-auto">
            Calculate your Body Mass Index to understand your weight status and get personalized advice.
          </p>
          <div className="mt-4 mx-auto w-24 h-1 bg-gradient-to-r from-lime-400 to-emerald-400 rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Calculator */}
          <div className={`${visible ? 'animate-slide-in' : 'opacity-0'}`}>
            <div className="glass rounded-3xl p-6 sm:p-8 shadow-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-lime-400 to-emerald-500 rounded-xl flex items-center justify-center">
                  <Calculator className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-playfair text-xl font-bold text-white">Calculate BMI</h3>
              </div>

              {/* Unit toggle */}
              <div className="flex bg-white/10 rounded-xl p-1 mb-6">
                {(['metric', 'imperial'] as const).map((u) => (
                  <button
                    key={u}
                    onClick={() => { setUnit(u); reset(); }}
                    className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                      unit === u ? 'bg-emerald-500 text-white shadow-lg' : 'text-emerald-200 hover:text-white'
                    }`}
                  >
                    {u === 'metric' ? 'Metric (kg/cm)' : 'Imperial (lb/in)'}
                  </button>
                ))}
              </div>

              {/* Inputs */}
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-emerald-200 font-medium mb-1.5 block">
                    Weight ({unit === 'metric' ? 'kg' : 'lbs'})
                  </label>
                  <input
                    type="number"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder={unit === 'metric' ? 'e.g., 70' : 'e.g., 154'}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-emerald-300/40 focus:outline-none focus:border-lime-400 focus:ring-2 focus:ring-lime-400/20 transition-all"
                  />
                </div>
                <div>
                  <label className="text-sm text-emerald-200 font-medium mb-1.5 block">
                    Height ({unit === 'metric' ? 'cm' : 'inches'})
                  </label>
                  <input
                    type="number"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    placeholder={unit === 'metric' ? 'e.g., 170' : 'e.g., 67'}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-emerald-300/40 focus:outline-none focus:border-lime-400 focus:ring-2 focus:ring-lime-400/20 transition-all"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={calculateBMI}
                  className="flex-1 py-3.5 bg-gradient-to-r from-lime-400 to-emerald-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-emerald-500/30 transition-all duration-300 hover:scale-[1.02] active:scale-95"
                >
                  Calculate BMI
                </button>
                <button
                  onClick={reset}
                  className="px-4 py-3.5 bg-white/10 text-emerald-200 rounded-xl hover:bg-white/20 transition-all"
                >
                  <RotateCcw className="w-5 h-5" />
                </button>
              </div>

              {/* Result */}
              {bmi !== null && category && (
                <div className="mt-6 p-5 bg-white/10 rounded-2xl border border-white/10 animate-scale-in">
                  <div className="text-center">
                    <p className="text-emerald-200 text-sm">Your BMI</p>
                    <p className="text-5xl font-bold text-white mt-1 font-playfair">{bmi}</p>
                    <div className={`inline-flex items-center gap-2 mt-3 px-4 py-1.5 rounded-full ${category.color}/20`}>
                      <span>{category.emoji}</span>
                      <span className="text-white font-semibold text-sm">{category.label}</span>
                    </div>
                    <p className="text-emerald-200/70 text-sm mt-3">{category.advice}</p>
                  </div>

                  {/* Visual gauge */}
                  <div className="mt-6 relative h-4 rounded-full overflow-hidden bg-white/10">
                    <div className="absolute inset-0 flex">
                      <div className="flex-1 bg-blue-400/60" />
                      <div className="flex-1 bg-emerald-500/60" />
                      <div className="flex-1 bg-yellow-400/60" />
                      <div className="flex-1 bg-orange-400/60" />
                      <div className="flex-1 bg-red-500/60" />
                    </div>
                    <div
                      className="absolute top-1/2 -translate-y-1/2 w-3 h-6 bg-white rounded-full shadow-lg transition-all duration-700"
                      style={{
                        left: `${Math.min(95, Math.max(2, ((Math.min(45, Math.max(10, bmi)) - 10) / 35) * 100))}%`,
                      }}
                    />
                  </div>
                  <div className="flex justify-between mt-1 text-[10px] text-emerald-300/60">
                    <span>10</span>
                    <span>18.5</span>
                    <span>25</span>
                    <span>30</span>
                    <span>35</span>
                    <span>45</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: BMI Chart & Info */}
          <div className={`space-y-6 ${visible ? 'animate-slide-up' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
            {/* BMI Reference Chart */}
            <div className="glass rounded-3xl p-6 sm:p-8 shadow-2xl">
              <div className="flex items-center gap-2 mb-6">
                <Info className="w-5 h-5 text-lime-400" />
                <h3 className="font-playfair text-xl font-bold text-white">BMI Categories</h3>
              </div>

              <div className="space-y-3">
                {bmiCategories.map((cat, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-300 ${
                      category && bmiCategories.indexOf(category) === i
                        ? 'bg-white/20 ring-2 ring-lime-400/50 scale-[1.02]'
                        : 'bg-white/5 hover:bg-white/10'
                    }`}
                  >
                    <div className={`w-3 h-3 rounded-full ${cat.color} flex-shrink-0`} />
                    <span className="text-sm font-mono text-emerald-200 w-20">{cat.range}</span>
                    <span className="text-sm font-semibold text-white flex-1">{cat.label}</span>
                    <span className="text-lg">{cat.emoji}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Anthropometric Info */}
            <div className="glass rounded-3xl p-6 shadow-2xl">
              <h4 className="font-playfair text-lg font-bold text-white mb-4">
                📐 Anthropometric Assessment
              </h4>
              <p className="text-emerald-200/70 text-sm leading-relaxed mb-4">
                Beyond BMI, DN Ayesha performs comprehensive body composition analysis including:
              </p>
              <div className="grid grid-cols-2 gap-2">
                {[
                  '📊 Body Fat %',
                  '💪 Muscle Mass',
                  '📏 Waist-Hip Ratio',
                  '🦴 Bone Density',
                  '💧 Hydration Level',
                  '🔥 Metabolic Rate',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-emerald-100 bg-white/5 rounded-lg px-3 py-2">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
