import { motion } from 'framer-motion';
import { useAppStore } from '../../store/useAppStore';

export default function Promotions() {
  const { offers, cmsContent } = useAppStore();
  
  // Filter active offers again just in case, though the API should handle it
  const activeOffers = offers.filter(o => o.isActive);

  if (activeOffers.length === 0) {
    return (
      <section className="bg-vibrant-orange py-5 overflow-hidden relative shadow-2xl z-20">
        <div className="flex whitespace-nowrap">
          <motion.div
            initial={{ x: "0%" }}
            animate={{ x: "-50%" }}
            transition={{ repeat: Infinity, ease: "linear", duration: 15 }}
            className="flex whitespace-nowrap"
          >
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="flex items-center mx-6">
                <span className="text-3xl md:text-4xl font-bebas text-deep-charcoal uppercase tracking-widest">
                  {cmsContent.marquee_text || 'Welcome to BOW-BOW • Freshness in every bite'}
                </span>
                <span className="mx-6 text-warm-white text-2xl">🔥</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-vibrant-orange py-5 overflow-hidden relative shadow-2xl z-20">
      <div className="flex whitespace-nowrap">
        <motion.div
          initial={{ x: "0%" }}
          animate={{ x: "-50%" }}
          transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
          className="flex whitespace-nowrap"
        >
          {[...activeOffers, ...activeOffers, ...activeOffers, ...activeOffers].map((offer, i) => (
            <div key={i} className="flex items-center mx-6">
              <span className="text-3xl md:text-4xl font-bebas text-deep-charcoal uppercase tracking-widest">
                {offer.title}: {offer.discountInfo}
              </span>
              <span className="mx-6 text-warm-white text-2xl">🔥</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
