import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';

interface FoodCardProps {
  id?: string;
  name: string;
  price: string;
  image: string;
  description: string;
}

export default function FoodCard({ id, name, price, image, description }: FoodCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const cardContent = (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateY, rotateX, transformStyle: "preserve-3d" }}
      className="relative w-full aspect-[4/5] rounded-3xl cursor-pointer group"
    >
      <div 
        className="absolute inset-0 rounded-3xl bg-cover bg-center shadow-2xl transition-all duration-300 group-hover:shadow-[0_20px_40px_rgba(255,107,53,0.4)]"
        style={{ 
          backgroundImage: image ? `url('${image.startsWith('/') ? 'http://localhost:5000' + image : image}')` : 'none',
          backgroundColor: '#2d2d2d',
          transform: "translateZ(0px)" 
        }}
      >
        {!image && (
          <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-30">
            🍽️
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal via-deep-charcoal/40 to-transparent rounded-3xl"></div>
      </div>
      
      <div 
        className="absolute inset-0 p-8 flex flex-col justify-end pointer-events-none"
        style={{ transform: "translateZ(60px)" }}
      >
        <div className="flex justify-between items-end">
          <div className="flex-1 pr-4">
            <h3 className="text-4xl font-bebas text-warm-white tracking-wider leading-none mb-3">{name}</h3>
            <p className="text-sm font-inter text-warm-white/80 line-clamp-2">{description}</p>
          </div>
          <span className="text-2xl font-bebas text-golden-yellow bg-deep-charcoal/90 px-4 py-2 rounded-xl backdrop-blur-sm self-start">
            {price}
          </span>
        </div>
        
        <div className="mt-8 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 pointer-events-auto">
          <button 
            onClick={(e) => e.preventDefault()}
            className="w-full bg-vibrant-orange text-warm-white font-poppins font-bold py-4 rounded-xl hover:bg-golden-yellow hover:text-deep-charcoal transition-colors uppercase tracking-widest text-sm shadow-xl"
          >
            Add to Order
          </button>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div style={{ perspective: "1000px" }} className="w-full max-w-sm mx-auto">
      {id ? (
        <Link to={`/menu/${id}`} className="block w-full">
          {cardContent}
        </Link>
      ) : (
        <div className="block w-full">
          {cardContent}
        </div>
      )}
    </div>
  );
}
