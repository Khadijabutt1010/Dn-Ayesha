import { ArrowRight, Sparkles, Heart, Award } from 'lucide-react';

const floatingItems = [
  { emoji: '🥑', top: '15%', left: '8%', delay: '0s', size: 'text-4xl md:text-5xl' },
  { emoji: '🍊', top: '25%', right: '10%', delay: '1s', size: 'text-3xl md:text-4xl' },
  { emoji: '🥦', bottom: '30%', left: '5%', delay: '2s', size: 'text-3xl md:text-4xl' },
  { emoji: '🍇', bottom: '20%', right: '8%', delay: '0.5s', size: 'text-4xl md:text-5xl' },
  { emoji: '🥕', top: '60%', left: '12%', delay: '1.5s', size: 'text-2xl md:text-3xl' },
  { emoji: '🍓', top: '10%', right: '25%', delay: '3s', size: 'text-2xl md:text-3xl' },
  { emoji: '🫐', bottom: '15%', left: '25%', delay: '2.5s', size: 'text-2xl md:text-3xl' },
  { emoji: '🥬', top: '45%', right: '5%', delay: '1.8s', size: 'text-3xl md:text-4xl' },
];

const stats = [
  { icon: Heart, value: '500+', label: 'Happy Clients' },
  { icon: Award, value: '8+', label: 'Years Experience' },
  { icon: Sparkles, value: '1000+', label: 'Diet Plans' },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-mint-50 to-peach-100" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(16,185,129,0.15),_transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(249,115,22,0.08),_transparent_50%)]" />

      {/* Decorative circles */}
      <div className="absolute top-20 right-1/4 w-72 h-72 bg-emerald-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-1/4 w-96 h-96 bg-lime-200/20 rounded-full blur-3xl" />
      <div className="absolute top-1/2 right-10 w-64 h-64 bg-peach-200/30 rounded-full blur-3xl" />

      {/* Floating food items */}
      {floatingItems.map((item, i) => (
        <div
          key={i}
          className={`absolute ${item.size} opacity-40 md:opacity-60 pointer-events-none select-none`}
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
            bottom: item.bottom,
            animation: `float 6s ease-in-out infinite`,
            animationDelay: item.delay,
          }}
        >
          {item.emoji}
        </div>
      ))}

      {/* Spinning decorative ring */}
      <div className="absolute -right-32 top-1/4 w-64 h-64 border-2 border-dashed border-emerald-200/50 rounded-full animate-spin-slow" />
      <div className="absolute -left-20 bottom-1/4 w-48 h-48 border-2 border-dashed border-lime-200/50 rounded-full animate-spin-slow" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div className="space-y-8 text-center lg:text-left">
            <div className="animate-slide-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-strong text-emerald-700 text-sm font-medium mb-6 shadow-sm">
                <Sparkles className="w-4 h-4 text-lime-500" />
                Certified Dietitian & Nutritionist
              </div>

              <h1 className="font-playfair text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="text-emerald-900">Nourish Your</span>
                <br />
                <span className="text-gradient">Body & Soul</span>
              </h1>

              <p className="mt-6 text-base sm:text-lg text-emerald-700/80 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                Transform your health journey with personalized nutrition plans crafted by{' '}
                <span className="font-semibold text-emerald-800">DN Ayesha Sarwar Butt</span>
                . Evidence-based dietary guidance for a healthier, happier you.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-600 text-white font-semibold rounded-full shadow-xl shadow-emerald-200 hover:shadow-emerald-300 transition-all duration-300 hover:scale-105 active:scale-95 animate-gradient"
              >
                Start Your Journey
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 glass-strong text-emerald-700 font-semibold rounded-full hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                View Services
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4 animate-slide-up" style={{ animationDelay: '0.4s' }}>
              {stats.map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <div className="flex items-center justify-center lg:justify-start gap-1.5 mb-1">
                    <stat.icon className="w-4 h-4 text-emerald-500" />
                    <span className="text-2xl sm:text-3xl font-bold text-emerald-800">{stat.value}</span>
                  </div>
                  <span className="text-xs sm:text-sm text-emerald-600/70">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual Card */}
          <div className="relative flex justify-center lg:justify-end animate-scale-in" style={{ animationDelay: '0.3s' }}>
            <div className="relative">
              {/* Main card */}
              <div className="w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-[2.5rem] shadow-2xl shadow-emerald-300/50 flex items-center justify-center overflow-hidden relative">
                <img src="/images/hero-nutrition.jpg" alt="Fresh healthy foods" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/90 via-emerald-800/50 to-transparent" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,_rgba(255,255,255,0.1),_transparent)]" />
                <div className="text-center relative z-10 p-6 flex flex-col items-center justify-end h-full pb-8">
                  <h3 className="font-playfair text-2xl sm:text-3xl font-bold text-white mb-1 drop-shadow-lg">Ayesha Sarwar</h3>
                  <p className="font-dancing text-xl sm:text-2xl text-emerald-200 drop-shadow-lg">Butt</p>
                  <div className="mt-3 px-4 py-1.5 bg-white/20 backdrop-blur-sm rounded-full inline-block">
                    <span className="text-white text-sm font-medium">BSc. Nutrition & Dietetics</span>
                  </div>
                </div>
              </div>

              {/* Floating badge 1 */}
              <div className="absolute -top-4 -left-4 sm:-top-6 sm:-left-6 glass-strong rounded-2xl p-3 sm:p-4 shadow-xl animate-float">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🍎</span>
                  <div>
                    <p className="text-xs font-semibold text-emerald-800">Healthy Diet</p>
                    <p className="text-[10px] text-emerald-600">Personalized</p>
                  </div>
                </div>
              </div>

              {/* Floating badge 2 */}
              <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 glass-strong rounded-2xl p-3 sm:p-4 shadow-xl animate-float-delay">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">📊</span>
                  <div>
                    <p className="text-xs font-semibold text-emerald-800">BMI Analysis</p>
                    <p className="text-[10px] text-emerald-600">Expert Care</p>
                  </div>
                </div>
              </div>

              {/* Floating badge 3 */}
              <div className="absolute top-1/2 -right-8 sm:-right-12 glass-strong rounded-2xl p-3 shadow-xl animate-float-slow">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">💪</span>
                  <div>
                    <p className="text-xs font-semibold text-emerald-800">Wellness</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 120L60 105C120 90 240 60 360 52.5C480 45 600 60 720 67.5C840 75 960 75 1080 67.5C1200 60 1320 45 1380 37.5L1440 30V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
