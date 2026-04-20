import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Instagram, Twitter, Facebook } from 'lucide-react';

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6 },
};

const HOURS = [
  { day: 'Monday – Thursday', time: '12:00 PM – 10:00 PM' },
  { day: 'Friday – Saturday', time: '11:00 AM – 11:30 PM' },
  { day: 'Sunday', time: '12:00 PM – 9:00 PM' },
];

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="bg-deep-charcoal pb-32">
      {/* Header */}
      <div className="pt-20 pb-16 px-4 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-96 bg-golden-yellow/5 blur-[150px] rounded-full pointer-events-none"></div>
        <h1 className="text-7xl md:text-9xl font-bebas text-warm-white tracking-widest relative z-10">
          Get in <span className="text-vibrant-orange">Touch</span>
        </h1>
        <p className="mt-4 text-warm-white/70 font-inter text-lg max-w-xl mx-auto relative z-10">
          Questions, feedback, or just want to say hey? We'd love to hear from you.
        </p>
      </div>

      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left: Info */}
          <div className="space-y-10">
            {/* Contact Cards */}
            <motion.div {...fadeUp}>
              <h2 className="text-3xl font-bebas text-warm-white tracking-widest mb-6">Find Us</h2>
              <div className="space-y-4">
                {[
                  { icon: MapPin, label: '42 Flavor Street, Foodie District, Chennai – 600001', color: 'text-vibrant-orange' },
                  { icon: Phone, label: '+91 98765 43210', color: 'text-golden-yellow' },
                  { icon: Mail, label: 'hello@bowbow.in', color: 'text-vibrant-orange' },
                ].map(({ icon: Icon, label, color }) => (
                  <div key={label} className="flex items-start gap-5 p-5 bg-[#1a1a1a] rounded-2xl border border-warm-white/10 hover:border-vibrant-orange/30 transition-all group">
                    <div className={`${color} mt-0.5 flex-shrink-0`}><Icon size={22} /></div>
                    <span className="font-inter text-warm-white/80 group-hover:text-warm-white transition-colors">{label}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Hours */}
            <motion.div {...fadeUp} transition={{ delay: 0.15, duration: 0.6 }}>
              <h2 className="text-3xl font-bebas text-warm-white tracking-widest mb-6">
                <Clock size={22} className="inline mr-2 text-golden-yellow" />Opening Hours
              </h2>
              <div className="bg-[#1a1a1a] rounded-2xl border border-warm-white/10 overflow-hidden divide-y divide-warm-white/10">
                {HOURS.map(({ day, time }) => (
                  <div key={day} className="flex justify-between items-center px-6 py-4">
                    <span className="font-inter text-warm-white/70 text-sm">{day}</span>
                    <span className="font-poppins font-bold text-golden-yellow text-sm">{time}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Social */}
            <motion.div {...fadeUp} transition={{ delay: 0.25 }}>
              <h2 className="text-3xl font-bebas text-warm-white tracking-widest mb-6">Follow the Mess</h2>
              <div className="flex gap-4">
                {[
                  { icon: Instagram, label: 'Instagram' },
                  { icon: Twitter, label: 'Twitter' },
                  { icon: Facebook, label: 'Facebook' },
                ].map(({ icon: Icon, label }) => (
                  <a key={label} href="#" className="flex items-center gap-3 bg-[#1a1a1a] border border-warm-white/10 rounded-2xl px-5 py-3 text-warm-white/70 hover:text-vibrant-orange hover:border-vibrant-orange/40 transition-all font-inter text-sm font-semibold">
                    <Icon size={18} /> {label}
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: Contact Form */}
          <motion.div {...fadeUp} transition={{ delay: 0.1 }}>
            <h2 className="text-3xl font-bebas text-warm-white tracking-widest mb-8">Send Us a Message</h2>
            {submitted ? (
              <div className="bg-[#1a1a1a] rounded-3xl border border-vibrant-orange/30 p-12 text-center">
                <div className="text-6xl mb-4">🎉</div>
                <h3 className="text-3xl font-bebas text-warm-white tracking-widest mb-3">Message Sent!</h3>
                <p className="text-warm-white/60 font-inter">We'll get back to you within 24 hours. Stay messy!</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-[#1a1a1a] rounded-3xl border border-warm-white/10 p-8 space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {[
                    { label: 'Your Name', field: 'name', type: 'text', placeholder: 'John Doe' },
                    { label: 'Email Address', field: 'email', type: 'email', placeholder: 'john@example.com' },
                  ].map(({ label, field, type, placeholder }) => (
                    <div key={field}>
                      <label className="block text-warm-white/60 font-inter text-xs font-bold uppercase tracking-widest mb-2">{label}</label>
                      <input
                        type={type}
                        placeholder={placeholder}
                        value={formState[field as keyof typeof formState]}
                        onChange={e => setFormState(p => ({ ...p, [field]: e.target.value }))}
                        required
                        className="w-full bg-deep-charcoal border border-warm-white/20 rounded-xl px-5 py-3.5 text-warm-white font-inter placeholder:text-warm-white/30 focus:outline-none focus:border-vibrant-orange transition-all text-sm"
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <label className="block text-warm-white/60 font-inter text-xs font-bold uppercase tracking-widest mb-2">Subject</label>
                  <input
                    type="text"
                    placeholder="Reservation inquiry, feedback..."
                    value={formState.subject}
                    onChange={e => setFormState(p => ({ ...p, subject: e.target.value }))}
                    className="w-full bg-deep-charcoal border border-warm-white/20 rounded-xl px-5 py-3.5 text-warm-white font-inter placeholder:text-warm-white/30 focus:outline-none focus:border-vibrant-orange transition-all text-sm"
                  />
                </div>
                <div>
                  <label className="block text-warm-white/60 font-inter text-xs font-bold uppercase tracking-widest mb-2">Message</label>
                  <textarea
                    rows={5}
                    placeholder="What's on your mind?"
                    value={formState.message}
                    onChange={e => setFormState(p => ({ ...p, message: e.target.value }))}
                    required
                    className="w-full bg-deep-charcoal border border-warm-white/20 rounded-xl px-5 py-3.5 text-warm-white font-inter placeholder:text-warm-white/30 focus:outline-none focus:border-vibrant-orange transition-all text-sm resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-vibrant-orange text-white py-5 rounded-xl font-poppins font-bold uppercase tracking-widest hover:bg-golden-yellow hover:text-deep-charcoal transition-all shadow-lg hover:shadow-[0_0_20px_rgba(255,107,53,0.3)]"
                >
                  Send Message
                </button>
              </form>
            )}
          </motion.div>
        </div>

        {/* Map embed */}
        <motion.div {...fadeUp} className="mt-20 rounded-3xl overflow-hidden border border-warm-white/10 shadow-2xl">
          <iframe
            title="BOW-BOW Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d248849.84916296526!2d80.07508837187496!3d13.047381928684!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265ea4f7d3361%3A0x6e61a70b6863d433!2sChennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
            width="100%"
            height="400"
            style={{ border: 0, filter: 'grayscale(0.5) invert(0.9) hue-rotate(180deg)' }}
            allowFullScreen
            loading="lazy"
          ></iframe>
        </motion.div>
      </div>
    </motion.div>
  );
}
