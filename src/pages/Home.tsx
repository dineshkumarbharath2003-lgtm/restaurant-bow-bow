
import Hero from '../components/home/Hero';
import FeaturedDishes from '../components/home/FeaturedDishes';
import Promotions from '../components/home/Promotions';
import Testimonials from '../components/home/Testimonials';
import Newsletter from '../components/home/Newsletter';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="overflow-hidden bg-deep-charcoal"
    >
      <Hero />
      <Promotions />
      <FeaturedDishes />
      <Testimonials />
      <Newsletter />
    </motion.div>
  );
}
