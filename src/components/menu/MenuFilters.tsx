import { Search } from 'lucide-react';

interface MenuFiltersProps {
  categories: string[];
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function MenuFilters({ categories, activeCategory, setActiveCategory, searchQuery, setSearchQuery }: MenuFiltersProps) {
  return (
    <div className="sticky top-20 z-40 bg-deep-charcoal/95 backdrop-blur-xl py-6 mb-12 border-b border-warm-white/10 flex flex-col md:flex-row justify-between items-center gap-6 shadow-2xl">
      <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 px-2">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`whitespace-nowrap px-6 py-2.5 rounded-full font-poppins font-semibold text-sm uppercase tracking-wider transition-all duration-300 ${
              activeCategory === category 
                ? 'bg-golden-yellow text-deep-charcoal shadow-[0_0_15px_rgba(255,210,63,0.3)]' 
                : 'bg-[#1a1a1a] text-warm-white/80 hover:bg-warm-white/10 hover:text-warm-white'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="relative w-full md:w-72 group px-2 md:px-0">
        <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none text-warm-white/50 group-focus-within:text-vibrant-orange transition-colors">
          <Search size={20} />
        </div>
        <input
          type="text"
          placeholder="Search menu..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-[#1a1a1a] border border-warm-white/20 rounded-full pl-14 pr-6 py-3 font-inter text-warm-white placeholder:text-warm-white/40 focus:outline-none focus:border-vibrant-orange focus:ring-1 focus:ring-vibrant-orange transition-all"
        />
      </div>
    </div>
  );
}
