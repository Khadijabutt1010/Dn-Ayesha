import { useEffect, useRef, useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageCircle, Camera, Globe } from 'lucide-react';

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', phone: '', message: '', service: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormState({ name: '', email: '', phone: '', message: '', service: '' });
  };

  const contactInfo = [
    { icon: Phone, label: 'Phone', value: '+92 300 1234567', href: 'tel:+923001234567' },
    { icon: Mail, label: 'Email', value: 'dn.ayesha@gmail.com', href: 'mailto:dn.ayesha@gmail.com' },
    { icon: MapPin, label: 'Location', value: 'Lahore, Pakistan', href: '#' },
    { icon: Clock, label: 'Hours', value: 'Mon–Sat: 9AM – 7PM', href: '#' },
  ];

  const socials = [
    { icon: Camera, label: 'Instagram', color: 'from-pink-500 to-purple-500' },
    { icon: Globe, label: 'Facebook', color: 'from-blue-500 to-blue-600' },
    { icon: MessageCircle, label: 'WhatsApp', color: 'from-green-500 to-emerald-600' },
  ];

  return (
    <section id="contact" className="relative py-20 sm:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-peach-100/30" />
      <div className="absolute top-0 left-1/3 w-96 h-96 bg-emerald-100/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/3 w-80 h-80 bg-lime-100/20 rounded-full blur-3xl" />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className={`text-center mb-16 ${visible ? 'animate-slide-up' : 'opacity-0'}`}>
          <span className="font-dancing text-2xl sm:text-3xl text-emerald-500">Let's Connect</span>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold text-emerald-900 mt-2">
            Book a <span className="text-gradient">Consultation</span>
          </h2>
          <p className="mt-4 text-emerald-700/70 max-w-2xl mx-auto">
            Ready to transform your health? Get in touch with DN Ayesha for a personalized consultation.
          </p>
          <div className="mt-4 mx-auto w-24 h-1 bg-gradient-to-r from-emerald-500 to-lime-400 rounded-full" />
        </div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Contact Info */}
          <div className={`lg:col-span-2 space-y-6 ${visible ? 'animate-slide-in' : 'opacity-0'}`}>
            {/* Info Cards */}
            <div className="space-y-4">
              {contactInfo.map((info) => (
                <a
                  key={info.label}
                  href={info.href}
                  className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-emerald-100 hover:shadow-lg hover:shadow-emerald-50 transition-all duration-300 hover:-translate-y-0.5 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-200 group-hover:scale-110 transition-transform">
                    <info.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-emerald-500 font-medium uppercase tracking-wider">{info.label}</p>
                    <p className="text-emerald-800 font-semibold">{info.value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Social Links */}
            <div className="p-6 bg-gradient-to-br from-emerald-700 to-emerald-800 rounded-2xl text-white shadow-xl shadow-emerald-200/30">
              <h4 className="font-playfair text-lg font-bold mb-4">Follow DN Ayesha</h4>
              <div className="flex gap-3">
                {socials.map((social) => (
                  <button
                    key={social.label}
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${social.color} flex items-center justify-center hover:scale-110 hover:shadow-lg transition-all duration-300`}
                  >
                    <social.icon className="w-5 h-5 text-white" />
                  </button>
                ))}
              </div>
              <p className="text-emerald-200/70 text-sm mt-4">
                Stay updated with nutrition tips, recipes, and health insights!
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className={`lg:col-span-3 ${visible ? 'animate-slide-up' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl shadow-emerald-100/30 border border-emerald-100"
            >
              <h3 className="font-playfair text-xl font-bold text-emerald-900 mb-6">
                📋 Request a Consultation
              </h3>

              {submitted && (
                <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-700 text-sm font-medium animate-scale-in flex items-center gap-2">
                  ✅ Thank you! DN Ayesha will get back to you within 24 hours.
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-emerald-700 mb-1.5 block">Full Name</label>
                  <input
                    type="text"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Your name"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-emerald-200 bg-emerald-50/30 text-emerald-800 placeholder-emerald-300 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-emerald-700 mb-1.5 block">Email</label>
                  <input
                    type="email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="your@email.com"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-emerald-200 bg-emerald-50/30 text-emerald-800 placeholder-emerald-300 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-emerald-700 mb-1.5 block">Phone</label>
                  <input
                    type="tel"
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    placeholder="+92 300 1234567"
                    className="w-full px-4 py-3 rounded-xl border border-emerald-200 bg-emerald-50/30 text-emerald-800 placeholder-emerald-300 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-emerald-700 mb-1.5 block">Service</label>
                  <select
                    value={formState.service}
                    onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-emerald-200 bg-emerald-50/30 text-emerald-800 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
                  >
                    <option value="">Select a service</option>
                    <option>Weight Management</option>
                    <option>Clinical Nutrition</option>
                    <option>Sports Nutrition</option>
                    <option>PCOS/Thyroid Diet</option>
                    <option>Pediatric Nutrition</option>
                    <option>Prenatal/Postnatal</option>
                    <option>General Consultation</option>
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label className="text-sm font-medium text-emerald-700 mb-1.5 block">Message</label>
                <textarea
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Tell us about your health goals..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-emerald-200 bg-emerald-50/30 text-emerald-800 placeholder-emerald-300 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="mt-6 w-full py-4 bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-600 text-white font-semibold rounded-xl shadow-lg shadow-emerald-200 hover:shadow-emerald-300 transition-all duration-300 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 animate-gradient"
              >
                <Send className="w-5 h-5" />
                Book Consultation
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
