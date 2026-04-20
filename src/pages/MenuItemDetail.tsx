import { useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Plus } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';

export default function MenuItemDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { menuItems } = useAppStore();

  const item = useMemo(() => menuItems.find((m: any) => m._id === id), [id, menuItems]);

  // Resolve image URL: if stored as bare relative path, prepend backend host
  const resolvedImage = item?.image
    ? item.image.startsWith('/')
      ? `http://localhost:5000${item.image}`
      : item.image
    : '';

  if (!item) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center">
        <h1 className="text-6xl font-bebas text-vibrant-orange mb-4">Item Not Found</h1>
        <p className="text-warm-white/70 mb-8 font-inter">
          We couldn't find the messy goodness you were looking for.
        </p>
        <Link
          to="/menu"
          className="bg-golden-yellow text-deep-charcoal px-8 py-3 rounded-full font-bold uppercase tracking-widest text-sm"
        >
          Back to Menu
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-deep-charcoal pb-32"
    >
      {/* Back button */}
      <div className="container mx-auto px-4 py-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-warm-white/60 hover:text-vibrant-orange transition-colors font-inter uppercase tracking-widest text-sm font-semibold"
        >
          <ArrowLeft size={18} /> Back
        </button>
      </div>

      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">

          {/* Image Side */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="absolute inset-0 bg-vibrant-orange/20 blur-[100px] rounded-full"></div>
            {resolvedImage ? (
              <img
                src={resolvedImage}
                alt={item.name}
                className="w-full aspect-square object-cover rounded-3xl shadow-2xl relative z-10 border border-warm-white/10"
              />
            ) : (
              <div className="w-full aspect-square rounded-3xl bg-white/5 flex items-center justify-center text-7xl relative z-10 border border-warm-white/10">
                🍽️
              </div>
            )}
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="w-full lg:w-1/2"
          >
            <div className="inline-block border border-golden-yellow/30 bg-golden-yellow/10 text-golden-yellow px-4 py-1.5 rounded-full font-inter text-xs uppercase tracking-widest font-bold mb-6">
              {item.category?.name || 'Menu Item'}
            </div>

            <h1 className="text-5xl md:text-7xl font-bebas text-warm-white tracking-widest leading-none mb-4">
              {item.name}
            </h1>

            <p className="text-3xl font-bebas text-vibrant-orange mb-8 tracking-wider">
              ${item.price}
            </p>

            <p className="font-inter text-warm-white/80 text-lg leading-relaxed mb-10 max-w-xl">
              {item.description}
            </p>

            {item.tags && item.tags.length > 0 && (
              <div className="mb-10">
                <h4 className="font-poppins text-warm-white font-semibold mb-3 uppercase tracking-wider text-sm">
                  Tags
                </h4>
                <div className="flex gap-3 flex-wrap">
                  {item.tags.map((tag: string) => (
                    <span
                      key={tag}
                      className="bg-[#1a1a1a] border border-warm-white/10 px-4 py-2 rounded-lg text-sm text-warm-white/70 font-inter"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex-1 bg-vibrant-orange text-warm-white py-5 rounded-full font-poppins font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-golden-yellow hover:text-deep-charcoal transition-all shadow-lg hover:shadow-[0_0_20px_rgba(255,210,63,0.3)]">
                <Plus size={20} /> Add to Order
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
