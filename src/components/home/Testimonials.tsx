import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export default function Testimonials() {
  const { cmsContent } = useAppStore();

  const reviews = [
    { 
      id: 1, 
      name: cmsContent.review_1_author || "Sarah J.", 
      text: cmsContent.review_1_text || "Easily the best burger I've had in this city. Messy in the best way possible! The sauce is out of this world.", 
      rating: 5 
    },
    { 
      id: 2, 
      name: cmsContent.review_2_author || "Mark T.", 
      text: cmsContent.review_2_text || "The vibe, the food, the service. Everything is 10/10. Highly recommend the loaded truffle fries alongside the spicy wings.", 
      rating: 5 
    },
    { 
      id: 3, 
      name: cmsContent.review_3_author || "Elena R.", 
      text: cmsContent.review_3_text || "Unforgettable experience. We booked a table for a birthday and they made it so special. We will absolutely be back soon.", 
      rating: 5 
    },
  ];

  return (
    <section className="py-32 bg-[#1a1a1a] relative">
      <div className="container mx-auto px-4 z-10 relative">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-golden-yellow font-inter font-bold tracking-widest uppercase text-sm mb-4">
            {cmsContent.testimonials_subtitle || "Don't just take our word"}
          </h2>
          <h3 className="text-5xl md:text-7xl font-bebas text-warm-white tracking-widest">
            {cmsContent.testimonials_title || "Customer Love"}
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              className="bg-deep-charcoal border border-warm-white/10 p-10 rounded-3xl hover:border-golden-yellow/50 hover:shadow-[0_10px_30px_rgba(255,210,63,0.1)] transition-all group cursor-default"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, idx) => (
                  <Star key={idx} className="w-5 h-5 fill-golden-yellow text-golden-yellow" />
                ))}
              </div>
              <p className="font-inter text-warm-white/80 text-lg mb-8 leading-relaxed">
                "{review.text}"
              </p>
              <div className="font-bebas text-2xl text-vibrant-orange tracking-wider">
                - {review.name}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="absolute bottom-0 right-0 w-1/3 h-1/2 bg-golden-yellow/5 blur-[150px] rounded-full pointer-events-none -z-0"></div>
    </section>
  );
}
