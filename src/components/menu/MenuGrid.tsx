import { motion, AnimatePresence } from 'framer-motion';
import FoodCard from '../ui/FoodCard';

interface MenuGridProps {
  items: any[];
}

export default function MenuGrid({ items }: MenuGridProps) {
  return (
    <div className="min-h-[50vh]">
      <AnimatePresence mode="popLayout">
        {items.length === 0 ? (
          <motion.div 
            key="empty"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex flex-col items-center justify-center h-64 text-center"
          >
            <p className="text-6xl mb-4">🍽️</p>
            <h3 className="text-3xl font-bebas text-warm-white tracking-widest mb-2">No items found</h3>
            <p className="text-warm-white/60 font-inter">Try adjusting your search or category filter.</p>
          </motion.div>
        ) : (
          <motion.div 
            key="grid"
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 lg:gap-6"
          >
            {items.map((item) => {
              // Support both MongoDB _id and static id
              const itemId = item._id || item.id;
              // Resolve image URL: bare relative path → prepend backend host
              const resolvedImage = item.image
                ? item.image.startsWith('/')
                  ? `http://localhost:5000${item.image}`
                  : item.image
                : '';
              return (
                <motion.div
                  layout
                  key={itemId}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                >
                  <FoodCard
                    id={itemId}
                    name={item.name}
                    price={`$${item.price}`}
                    image={resolvedImage}
                    description={item.description}
                  />
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
