import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';

export default function Hero() {
  const { cmsContent } = useAppStore();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "80%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-deep-charcoal">
      {/* Parallax Background */}
      <motion.div 
        className="absolute inset-0 z-0 bg-cover bg-center opacity-40"
        style={{ 
          y: yBg,
          backgroundImage: cmsContent.hero_background ? `url('${cmsContent.hero_background}')` : "url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=2000&auto=format&fit=crop')"
        }}
      />
      
      {/* Dark gradient overlay to blend with content below */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent via-deep-charcoal/30 to-deep-charcoal"></div>
      
      {/* Animated Content */}
      <motion.div 
        className="relative z-10 container mx-auto px-4 text-center flex flex-col items-center"
        style={{ y: yText, opacity }}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="inline-block border-2 border-golden-yellow/50 bg-deep-charcoal/50 backdrop-blur-sm px-6 py-2 rounded-full mb-8 text-golden-yellow font-inter text-sm uppercase tracking-widest font-bold"
        >
          {cmsContent.hero_subtitle || 'A Premium Dining Experience'}
        </motion.div>
        
        <motion.h1 
          className="text-5xl md:text-7xl lg:text-9xl font-bebas text-warm-white tracking-widest uppercase drop-shadow-2xl leading-[0.9]"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {cmsContent.hero_title_1 || 'Messy.'}<br/>
          <span className="text-vibrant-orange">{cmsContent.hero_title_2 || 'Tasty.'}</span><br/>
          {cmsContent.hero_title_3 || 'Unforgettable.'}
        </motion.h1>
        
        <motion.div 
          className="mt-8 flex gap-4 flex-col sm:flex-row items-center justify-center w-full"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Link to="/menu" className="bg-golden-yellow text-deep-charcoal px-8 py-4 rounded-full font-poppins font-bold uppercase tracking-wider hover:bg-warm-white transition transform hover:-translate-y-1 shadow-[0_10px_30px_rgba(255,210,63,0.3)] min-w-[180px] text-center">
            Explore Menu
          </Link>
          <Link to="/reservation" className="bg-deep-charcoal/50 backdrop-blur-sm border-2 border-vibrant-orange text-vibrant-orange px-8 py-4 rounded-full font-poppins font-bold uppercase tracking-wider hover:bg-vibrant-orange hover:text-warm-white transition transform hover:-translate-y-1 min-w-[180px] text-center">
            Reserve Table
          </Link>
        </motion.div>
      </motion.div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <span className="text-warm-white/50 font-inter text-xs uppercase tracking-widest">Scroll</span>
        <motion.div 
          className="w-px h-16 bg-gradient-to-b from-warm-white/50 to-transparent"
          animate={{ 
            scaleY: [0, 1, 0.5],
            originY: [0, 0, 1],
          }}
          transition={{ 
            duration: 2, 
            repeat: Infinity,
            ease: "easeInOut" 
          }}
        />
      </motion.div>
    </section>
  );
}
