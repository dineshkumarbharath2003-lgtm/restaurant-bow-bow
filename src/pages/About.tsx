import { motion } from 'framer-motion';

const TEAM = [
  { name: 'Chef Marcus Lin', role: 'Executive Chef & Co-Founder', image: 'https://images.unsplash.com/photo-1622021142947-da7dedc7c39a?w=400&q=80', bio: 'With 15 years of culinary mastery across 3 continents, Marcus brings bold global flavors to every plate.' },
  { name: 'Priya Sharma', role: 'Co-Founder & Creative Director', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80', bio: 'Priya\'s vision for immersive dining experiences transformed BOW-BOW from a dream into a destination.' },
  { name: 'James O\'Brien', role: 'Head of Operations', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80', bio: 'James ensures every guest leaves with a smile. His hospitality philosophy is simply: make it unforgettable.' },
];

const MILESTONES = [
  { year: '2019', event: 'BOW-BOW Founded' },
  { year: '2020', event: 'Survived the pandemic — emerged stronger' },
  { year: '2021', event: 'Best New Restaurant Award' },
  { year: '2022', event: 'Expanded to second location' },
  { year: '2024', event: '100,000 happy guests served' },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6 },
};

export default function About() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="bg-deep-charcoal pb-32">

      {/* Hero */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-20 bg-[url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80')]"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-deep-charcoal"></div>
        <div className="relative z-10 text-center px-4">
          <motion.p {...fadeUp} className="text-vibrant-orange font-inter font-bold uppercase tracking-widest text-sm mb-4">Our Story</motion.p>
          <motion.h1 {...fadeUp} className="text-6xl md:text-9xl font-bebas text-warm-white tracking-widest leading-none">
            Born from <span className="text-golden-yellow">Passion</span>
          </motion.h1>
        </div>
      </section>

      {/* Mission */}
      <section className="container mx-auto px-4 max-w-4xl py-20">
        <motion.div {...fadeUp} className="text-center">
          <h2 className="text-5xl font-bebas text-warm-white tracking-widest mb-8">Our Mission</h2>
          <p className="font-inter text-warm-white/80 text-xl leading-relaxed">
            At BOW-BOW, we believe food should be an <span className="text-vibrant-orange font-bold">experience</span>, not just a meal.
            We craft every burger, every wing, every bite with reckless love and obsessive attention to flavor.
            We're messy by design, tasty by nature, and unforgettable by choice.
          </p>
        </motion.div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          {[
            { emoji: '🔥', title: 'Bold Flavors', desc: 'We never shy away from intensity. Every dish is tuned to 11.' },
            { emoji: '🌿', title: 'Fresh Ingredients', desc: 'Locally sourced, premium quality. No compromises on our supply chain.' },
            { emoji: '❤️', title: 'Community First', desc: 'Our restaurant is a space for everyone. Inclusive, vibrant, and alive.' },
          ].map((v, i) => (
            <motion.div key={v.title} {...fadeUp} transition={{ delay: i * 0.15, duration: 0.6 }}
              className="bg-[#1a1a1a] border border-warm-white/10 rounded-3xl p-8 text-center hover:border-golden-yellow/30 transition-all">
              <div className="text-5xl mb-4">{v.emoji}</div>
              <h3 className="text-2xl font-bebas text-warm-white tracking-widest mb-3">{v.title}</h3>
              <p className="font-inter text-warm-white/60 text-sm leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Marquee divider */}
      <div className="bg-golden-yellow py-4 overflow-hidden my-8">
        <motion.div animate={{ x: [0, '-50%'] }} transition={{ repeat: Infinity, ease: 'linear', duration: 20 }} className="flex whitespace-nowrap">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="text-3xl font-bebas text-deep-charcoal tracking-widest mx-8">THE BOW-BOW STORY ★</span>
          ))}
        </motion.div>
      </div>

      {/* Team */}
      <section className="container mx-auto px-4 py-20">
        <motion.div {...fadeUp} className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-bebas text-warm-white tracking-widest">Meet the Team</h2>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-10 max-w-5xl mx-auto">
          {TEAM.map((member, i) => (
            <motion.div key={member.name} {...fadeUp} transition={{ delay: i * 0.2, duration: 0.6 }} className="group text-center">
              <div className="relative overflow-hidden rounded-3xl aspect-square mb-6 shadow-2xl">
                <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal/80 via-transparent to-transparent"></div>
              </div>
              <h3 className="text-2xl font-bebas text-warm-white tracking-wider mb-1">{member.name}</h3>
              <p className="text-vibrant-orange font-inter text-sm font-semibold uppercase tracking-widest mb-3">{member.role}</p>
              <p className="text-warm-white/60 font-inter text-sm leading-relaxed">{member.bio}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="container mx-auto px-4 max-w-3xl py-10">
        <motion.h2 {...fadeUp} className="text-5xl font-bebas text-warm-white tracking-widest text-center mb-16">Our Journey</motion.h2>
        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-px bg-warm-white/10"></div>
          {MILESTONES.map((m, i) => (
            <motion.div key={m.year} {...fadeUp} transition={{ delay: i * 0.1 }} className="flex gap-8 mb-10 items-start pl-20 relative">
              <div className="absolute left-4 top-1 w-8 h-8 rounded-full bg-vibrant-orange flex items-center justify-center text-white text-xs font-bebas font-bold shadow-lg shadow-vibrant-orange/30">●</div>
              <div>
                <span className="text-golden-yellow font-bebas text-2xl tracking-widest">{m.year}</span>
                <p className="text-warm-white/80 font-inter mt-1">{m.event}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
