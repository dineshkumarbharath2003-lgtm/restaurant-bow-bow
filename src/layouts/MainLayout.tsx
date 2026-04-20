
import { Outlet } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import Header from '../components/Header';
import { useAppStore } from '../store/useAppStore';

export default function MainLayout() {
  const { fetchAllData, cmsContent } = useAppStore();

  useEffect(() => {
    fetchAllData();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-deep-charcoal text-warm-white font-inter selection:bg-vibrant-orange selection:text-deep-charcoal">
      <Header />
      {/* Main Content Area */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <Outlet />
        </AnimatePresence>
      </main>
      
      {/* Enhanced Footer */}
      <footer className="bg-[#111111] border-t border-warm-white/5">
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="text-5xl font-bebas text-vibrant-orange tracking-widest mb-4">{cmsContent.footer_brand || 'BOW-BOW'}</div>
              <p className="text-warm-white/50 font-inter text-sm leading-relaxed max-w-xs mb-6">
                {cmsContent.footer_description || 'Messy, tasty, unforgettable. A bold dining experience crafted for those who refuse to settle for ordinary.'}
              </p>
              <div className="flex gap-4">
                {['Instagram', 'TikTok', 'Twitter'].map(s => (
                  <a key={s} href="#" className="text-warm-white/40 text-xs font-poppins font-semibold uppercase tracking-widest hover:text-vibrant-orange transition-colors border border-warm-white/10 px-3 py-2 rounded-full hover:border-vibrant-orange/40">
                    {s}
                  </a>
                ))}
              </div>
            </div>
            {/* Quick Links */}
            <div>
              <h4 className="font-poppins font-bold text-warm-white text-sm uppercase tracking-widest mb-5">Navigate</h4>
              <ul className="space-y-3">
                {[['Home', '/'], ['Menu', '/menu'], ['Reservations', '/reservation'], ['About', '/about'], ['Contact', '/contact']].map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="text-warm-white/50 font-inter text-sm hover:text-golden-yellow transition-colors">{label}</a>
                  </li>
                ))}
              </ul>
            </div>
            {/* Hours */}
            <div>
              <h4 className="font-poppins font-bold text-warm-white text-sm uppercase tracking-widest mb-5">Hours</h4>
              <ul className="space-y-2 text-warm-white/50 font-inter text-sm">
                <li>Mon–Thu: 12PM – 10PM</li>
                <li>Fri–Sat: 11AM – 11:30PM</li>
                <li>Sun: 12PM – 9PM</li>
              </ul>
              <div className="mt-5">
                <p className="text-warm-white/30 text-xs font-inter">📍 42 Flavor Street, Chennai</p>
                <p className="text-warm-white/30 text-xs font-inter mt-1">📞 +91 98765 43210</p>
              </div>
            </div>
          </div>
          <div className="border-t border-warm-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-warm-white/30 font-inter text-xs">© {new Date().getFullYear()} BOW-BOW Restaurant. All rights reserved.</p>
            <div className="flex gap-6 text-warm-white/30 text-xs font-inter">
              <a href="#" className="hover:text-warm-white/60 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-warm-white/60 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
