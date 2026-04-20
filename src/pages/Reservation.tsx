import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, Users, ChevronRight, CheckCircle, ArrowLeft, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';

type Step = 1 | 2 | 3 | 4;

interface FormData {
  date: string;
  time: string;
  guests: number;
  name: string;
  email: string;
  phone: string;
  requests: string;
}

const TIME_SLOTS = ['12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM'];

const stepVariants = {
  enter: { opacity: 0, x: 40 },
  center: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -40 },
};

export default function Reservation() {
  const [step, setStep] = useState<Step>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState<FormData>({
    date: '', time: '', guests: 2, name: '', email: '', phone: '', requests: ''
  });

  const updateForm = (field: keyof FormData, value: string | number) =>
    setForm(prev => ({ ...prev, [field]: value }));

  const today = new Date().toISOString().split('T')[0];

  const steps = [
    { label: 'Date & Time', icon: Calendar },
    { label: 'Party Size', icon: Users },
    { label: 'Your Info', icon: Clock },
    { label: 'Confirm', icon: CheckCircle },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-deep-charcoal pb-32"
    >
      {/* Hero */}
      <div className="pt-20 pb-16 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=80')] bg-cover bg-center opacity-10"></div>
        <div className="relative z-10">
          <h1 className="text-7xl md:text-9xl font-bebas text-warm-white tracking-widest drop-shadow-xl">
            Reserve <span className="text-vibrant-orange">a Table</span>
          </h1>
          <p className="mt-4 text-warm-white/70 font-inter text-lg max-w-xl mx-auto">
            Book your messy, unforgettable dining experience. We can't wait to serve you.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-3xl">
        {/* Step Progress Indicator */}
        <div className="flex justify-between items-center mb-16 relative">
          <div className="absolute top-5 left-0 right-0 h-px bg-warm-white/10 z-0"></div>
          <div
            className="absolute top-5 left-0 h-px bg-vibrant-orange z-0 transition-all duration-700"
            style={{ width: `${((step - 1) / 3) * 100}%` }}
          ></div>
          {steps.map((s, i) => {
            const num = (i + 1) as Step;
            const isDone = step > num;
            const isActive = step === num;
            return (
              <div key={s.label} className="flex flex-col items-center gap-3 relative z-10">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-poppins font-bold text-sm transition-all duration-300 ${
                  isDone ? 'bg-vibrant-orange text-white' :
                  isActive ? 'bg-golden-yellow text-deep-charcoal ring-4 ring-golden-yellow/30' :
                  'bg-[#1a1a1a] text-warm-white/40 border border-warm-white/10'
                }`}>
                  {isDone ? <CheckCircle size={18} /> : num}
                </div>
                <span className={`text-xs font-inter font-semibold uppercase tracking-wider hidden sm:block ${isActive ? 'text-golden-yellow' : isDone ? 'text-vibrant-orange' : 'text-warm-white/40'}`}>
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Step Content */}
        <div className="bg-[#1a1a1a] rounded-3xl border border-warm-white/10 p-8 md:p-12 shadow-2xl min-h-[360px] overflow-hidden">
          <AnimatePresence mode="wait">
            {/* Step 1: Date & Time */}
            {step === 1 && (
              <motion.div key="step1" variants={stepVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }}>
                <h2 className="text-4xl font-bebas text-warm-white tracking-widest mb-8">Pick a Date & Time</h2>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-warm-white/60 font-inter text-sm font-semibold uppercase tracking-wider mb-3">Date</label>
                    <input
                      type="date"
                      min={today}
                      value={form.date}
                      onChange={e => updateForm('date', e.target.value)}
                      className="w-full bg-deep-charcoal border border-warm-white/20 rounded-xl px-5 py-4 text-warm-white font-inter focus:outline-none focus:border-vibrant-orange transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-warm-white/60 font-inter text-sm font-semibold uppercase tracking-wider mb-3">Time</label>
                    <div className="grid grid-cols-2 gap-2 max-h-52 overflow-y-auto pr-1">
                      {TIME_SLOTS.map(t => (
                        <button
                          key={t}
                          onClick={() => updateForm('time', t)}
                          className={`py-3 rounded-xl font-inter text-sm font-semibold transition-all ${
                            form.time === t ? 'bg-vibrant-orange text-white' : 'bg-deep-charcoal text-warm-white/70 hover:bg-warm-white/10'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 2: Party Size */}
            {step === 2 && (
              <motion.div key="step2" variants={stepVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }}>
                <h2 className="text-4xl font-bebas text-warm-white tracking-widest mb-8">How Many Guests?</h2>
                <div className="flex flex-col items-center gap-10">
                  <div className="flex items-center gap-8">
                    <button
                      onClick={() => updateForm('guests', Math.max(1, form.guests - 1))}
                      className="w-16 h-16 rounded-full bg-deep-charcoal border border-warm-white/20 text-warm-white text-3xl font-bold hover:border-vibrant-orange hover:text-vibrant-orange transition-all"
                    >-</button>
                    <span className="text-8xl font-bebas text-golden-yellow w-24 text-center">{form.guests}</span>
                    <button
                      onClick={() => updateForm('guests', Math.min(20, form.guests + 1))}
                      className="w-16 h-16 rounded-full bg-deep-charcoal border border-warm-white/20 text-warm-white text-3xl font-bold hover:border-vibrant-orange hover:text-vibrant-orange transition-all"
                    >+</button>
                  </div>
                  <p className="text-warm-white/50 font-inter text-center">
                    {form.guests > 10 ? '⚡ Large group — we\'ll prepare something special!' : `Perfect table for ${form.guests} ${form.guests === 1 ? 'guest' : 'guests'}`}
                  </p>
                  <div className="flex flex-wrap gap-3 justify-center">
                    {[1,2,3,4,5,6,8,10].map(n => (
                      <button key={n} onClick={() => updateForm('guests', n)}
                        className={`px-5 py-2.5 rounded-full font-inter text-sm font-bold transition-all ${form.guests === n ? 'bg-golden-yellow text-deep-charcoal' : 'bg-deep-charcoal text-warm-white/60 border border-warm-white/10 hover:border-golden-yellow/50'}`}>
                        {n}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 3: Contact Info */}
            {step === 3 && (
              <motion.div key="step3" variants={stepVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }}>
                <h2 className="text-4xl font-bebas text-warm-white tracking-widest mb-8">Your Details</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {[
                    { label: 'Full Name', field: 'name', type: 'text', placeholder: 'John Doe' },
                    { label: 'Email Address', field: 'email', type: 'email', placeholder: 'john@example.com' },
                    { label: 'Phone Number', field: 'phone', type: 'tel', placeholder: '+91 98765 43210' },
                  ].map(({ label, field, type, placeholder }) => (
                    <div key={field}>
                      <label className="block text-warm-white/60 font-inter text-sm font-semibold uppercase tracking-wider mb-3">{label}</label>
                      <input
                        type={type}
                        placeholder={placeholder}
                        value={form[field as keyof FormData] as string}
                        onChange={e => updateForm(field as keyof FormData, e.target.value)}
                        className="w-full bg-deep-charcoal border border-warm-white/20 rounded-xl px-5 py-4 text-warm-white font-inter placeholder:text-warm-white/30 focus:outline-none focus:border-vibrant-orange transition-all"
                      />
                    </div>
                  ))}
                  <div className="md:col-span-2">
                    <label className="block text-warm-white/60 font-inter text-sm font-semibold uppercase tracking-wider mb-3">Special Requests</label>
                    <textarea
                      placeholder="Allergies, dietary needs, occasion details..."
                      value={form.requests}
                      onChange={e => updateForm('requests', e.target.value)}
                      rows={3}
                      className="w-full bg-deep-charcoal border border-warm-white/20 rounded-xl px-5 py-4 text-warm-white font-inter placeholder:text-warm-white/30 focus:outline-none focus:border-vibrant-orange transition-all resize-none"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 4: Confirmation */}
            {step === 4 && (
              <motion.div key="step4" variants={stepVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }} className="text-center">
                <div className="w-20 h-20 rounded-full bg-vibrant-orange/20 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-vibrant-orange" />
                </div>
                <h2 className="text-5xl font-bebas text-warm-white tracking-widest mb-3">Booking Confirmed!</h2>
                <p className="text-warm-white/60 font-inter mb-10">A confirmation email has been sent. We look forward to serving you!</p>
                <div className="bg-deep-charcoal/80 rounded-2xl p-8 text-left max-w-sm mx-auto border border-warm-white/10 mb-10">
                  {[
                    { label: 'Date', value: form.date },
                    { label: 'Time', value: form.time },
                    { label: 'Guests', value: `${form.guests} ${form.guests === 1 ? 'Guest' : 'Guests'}` },
                    { label: 'Name', value: form.name },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between items-center py-3 border-b border-warm-white/10 last:border-0">
                      <span className="text-warm-white/50 font-inter text-sm">{label}</span>
                      <span className="text-warm-white font-poppins font-semibold text-sm">{value}</span>
                    </div>
                  ))}
                </div>
                <Link to="/" className="inline-block bg-golden-yellow text-deep-charcoal px-10 py-4 rounded-full font-poppins font-bold uppercase tracking-wider hover:bg-warm-white transition-all shadow-lg">
                  Back to Home
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Navigation Buttons */}
        {step < 4 && (
          <div className="flex justify-between mt-8">
            <button
              onClick={() => setStep(s => Math.max(1, s - 1) as Step)}
              className={`flex items-center gap-2 text-warm-white/60 font-inter font-semibold uppercase tracking-wider text-sm hover:text-warm-white transition-all ${step === 1 ? 'invisible' : ''}`}
            >
              <ArrowLeft size={16} /> Back
            </button>
            <button
              onClick={async () => {
                if (step === 1 && (!form.date || !form.time)) return;
                
                if (step === 3) {
                  if (!form.name || !form.email) return;
                  setIsSubmitting(true);
                  try {
                    await axios.post('http://localhost:5000/api/reservations', form);
                    setStep(4);
                  } catch (error) {
                    console.error('Failed to submit reservation', error);
                    alert('Failed to submit reservation. Please try again.');
                  } finally {
                    setIsSubmitting(false);
                  }
                  return;
                }
                
                setStep(s => Math.min(4, s + 1) as Step);
              }}
              disabled={(step === 1 && (!form.date || !form.time)) || (step === 3 && (!form.name || !form.email)) || isSubmitting}
              className="flex items-center gap-2 bg-vibrant-orange text-white px-8 py-4 rounded-full font-poppins font-bold uppercase tracking-wider hover:bg-golden-yellow hover:text-deep-charcoal transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-lg"
            >
              {isSubmitting ? <Loader2 className="animate-spin" size={18} /> : 
               step === 3 ? 'Confirm Booking' : 'Continue'} 
              {!isSubmitting && <ChevronRight size={18} />}
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
