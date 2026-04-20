import FoodCard from '../ui/FoodCard';
import { motion } from 'framer-motion';
import { useAppStore } from '../../store/useAppStore';
import { Link } from 'react-router-dom';

export default function FeaturedDishes() {
  const { menuItems, cmsContent } = useAppStore();
  
  const featuredItems = menuItems.filter(item => item.isFeatured).slice(0, 3);

  return (
    <section className="py-32 bg-deep-charcoal relative">
      <div className="container mx-auto px-4 z-10 relative">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6"
        >
          <div>
            <h2 className="text-vibrant-orange font-inter font-bold tracking-widest uppercase text-sm mb-4">
              {cmsContent.featured_dishes_subtitle || 'Taste the Mess'}
            </h2>
            <h3 className="text-6xl md:text-8xl font-bebas text-warm-white tracking-widest leading-none">
              {cmsContent.featured_dishes_title || 'Featured Dishes'}
            </h3>
          </div>
          <Link to="/menu" className="text-warm-white font-inter uppercase tracking-widest text-sm border-b-2 border-golden-yellow pb-1 hover:text-golden-yellow transition-colors font-bold group">
            View Full Menu
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-2 ml-2">→</span>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8">
          {featuredItems.map((item, index) => (
            <motion.div
              key={item._id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
            >
              <FoodCard 
                id={item._id}
                name={item.name}
                price={`$${item.price}`}
                image={item.image}
                description={item.description}
              />
            </motion.div>
          ))}
          {featuredItems.length === 0 && Array.from({ length: 3 }).map((_, i) => (
            <motion.div 
              key={i} 
              whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.08)" }}
              className="aspect-[4/5] rounded-3xl bg-white/5 border border-white/10 flex flex-col items-center justify-center text-warm-white/20 font-bebas text-2xl tracking-widest cursor-wait group transition-colors duration-300"
            >
              <div className="mb-4 opacity-50 group-hover:scale-110 transition-transform duration-500">🍽️</div>
              Slot for Featured Dish
              <div className="absolute bottom-6 text-[10px] font-inter uppercase tracking-[0.2em] opacity-30 group-hover:opacity-60 transition-opacity">Coming Soon</div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Background Decor */}
      <div className="absolute top-1/2 left-0 w-1/3 h-1/2 bg-vibrant-orange/5 blur-[150px] rounded-full pointer-events-none -z-0"></div>
    </section>
  );
}
