import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import MenuFilters from '../components/menu/MenuFilters';
import MenuGrid from '../components/menu/MenuGrid';
import { useAppStore } from '../store/useAppStore';

export default function Menu() {
  const { menuItems, categories } = useAppStore();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    return menuItems.filter(item => {
      const catName = item.category?.name || 'Uncategorized';
      const matchesCategory = activeCategory === 'All' || catName === activeCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery, menuItems]);

  const categoryNames = ['All', ...categories.map(c => c.name)];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-deep-charcoal pb-32"
    >
      <div className="pt-20 pb-12 px-4 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-64 bg-vibrant-orange/10 blur-[120px] rounded-full pointer-events-none"></div>
        <h1 className="text-7xl md:text-9xl font-bebas text-warm-white tracking-widest uppercase relative z-10 drop-shadow-xl">
          Our Menu
        </h1>
        <p className="mt-4 text-warm-white/70 font-inter max-w-2xl mx-auto relative z-10 text-lg">
          Dive into our selection of messy, tasty, unforgettable dishes built with premium ingredients and bold flavors.
        </p>
      </div>

      <div className="container mx-auto px-4">
        <MenuFilters 
          categories={categoryNames}
          activeCategory={activeCategory} 
          setActiveCategory={setActiveCategory}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />
        <MenuGrid items={filteredItems} />
      </div>
    </motion.div>
  );
}
