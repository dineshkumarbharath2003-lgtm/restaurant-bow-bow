import { motion } from 'framer-motion';
import { useAppStore } from '../../store/useAppStore';

export default function Newsletter() {
  const { cmsContent } = useAppStore();

  return (
    <section className="py-32 bg-deep-charcoal relative overflow-hidden">
      {/* Decorative Gradients */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-vibrant-orange/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-golden-yellow/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center bg-[#1a1a1a]/80 backdrop-blur-xl p-10 md:p-20 rounded-[3rem] border border-warm-white/10 shadow-2xl relative overflow-hidden"
        >
          {/* Noise overlay texture */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
          
          <h2 className="text-5xl md:text-7xl font-bebas text-warm-white tracking-widest mb-6 leading-none">
            {cmsContent.newsletter_title_1 || "Join the "} 
            <br className="md:hidden" />
            <span className="text-golden-yellow">{cmsContent.newsletter_title_highlight || "BOW-BOW"}</span> 
            {cmsContent.newsletter_title_2 || " VIP Club"}
          </h2>
          <p className="font-inter text-warm-white/70 mb-10 max-w-xl mx-auto md:text-lg">
            {cmsContent.newsletter_description || "Subscribe to get exclusive access to secret menu items, early reservation bookings, and special weekend promotions before anyone else."}
          </p>
          
          <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder={cmsContent.newsletter_placeholder || "ENTER YOUR EMAIL"} 
              className="flex-1 bg-deep-charcoal/80 border border-warm-white/20 rounded-full px-8 py-5 font-inter text-warm-white placeholder:text-warm-white/30 focus:outline-none focus:border-vibrant-orange focus:bg-deep-charcoal transition-all shadow-inner"
              required
            />
            <button 
              type="submit"
              className="bg-vibrant-orange text-warm-white font-poppins font-bold uppercase tracking-widest px-10 py-5 rounded-full hover:bg-golden-yellow hover:text-deep-charcoal transition-all shadow-lg hover:shadow-[0_0_20px_rgba(255,107,53,0.4)] whitespace-nowrap transform hover:-translate-y-1"
            >
              {cmsContent.newsletter_button || "Subscribe"}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
