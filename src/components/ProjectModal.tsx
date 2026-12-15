import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, MessageCircle, Sparkles, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';

interface ProjectModalProps {
  isOpen: boolean;
  initialPreset?: string;
  onClose: () => void;
}

const WHATSAPP_NUMBER = '917666601251';

export function ProjectModal({ isOpen, initialPreset, onClose }: ProjectModalProps) {
  const [brandName, setBrandName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [service, setService] = useState(initialPreset || 'Free Sample Concept');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialPreset) {
      setService(initialPreset);
    }
    setSubmitted(false);
  }, [initialPreset, isOpen]);

  const buildWhatsAppUrl = () => {
    const lines = [
      '*New Inquiry — ASCENDRA AI STUDIO*',
      `*Brand / Company:* ${brandName.trim() || 'Not specified'}`,
      `*Contact:* ${contactInfo.trim() || 'Not specified'}`,
      `*Interested In:* ${service}`,
      `*Creative Vision:* ${notes.trim() || 'Not specified'}`,
    ];
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const url = buildWhatsAppUrl();
    window.open(url, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 16 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-3xl glass-panel border-white/15 p-6 sm:p-8 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/8 hover:bg-white/15 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {submitted ? (
              <div className="py-8 text-center">
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="w-16 h-16 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 flex items-center justify-center text-[#D4AF37] mx-auto mb-5"
                >
                  <CheckCircle2 className="w-8 h-8" />
                </motion.div>
                <h3 className="font-[var(--font-display)] text-2xl font-bold text-white mb-2">
                  Ready in WhatsApp!
                </h3>
                <p className="text-sm text-zinc-400 max-w-sm mx-auto leading-relaxed mb-6">
                  Your message for{' '}
                  <span className="text-white font-medium">{brandName || 'your brand'}</span> has
                  been prepared for <span className="text-[#D4AF37]">+91 76666 01251</span>. Just hit
                  send in WhatsApp!
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-amber-600 to-[#D4AF37] text-white text-sm font-semibold inline-flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Open WhatsApp Again
                  </a>
                  <button
                    type="button"
                    onClick={onClose}
                    className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-zinc-200 text-sm font-semibold cursor-pointer"
                  >
                    Back to Portfolio
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-6">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4AF37] mb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    ASCENDRA AI STUDIO
                  </span>
                  <h3 className="font-[var(--font-display)] text-2xl font-bold text-white">
                    Bring Your Brand Vision to Life
                  </h3>
                  <p className="text-sm text-zinc-400 mt-1">
                    Fill in your details and send directly to our studio on WhatsApp.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                      Brand / Company Name
                    </label>
                    <input
                      type="text"
                      required
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      placeholder="e.g., Lumina Skincare"
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 focus:border-[#D4AF37] focus:outline-none text-sm text-white placeholder:text-zinc-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                      Email or WhatsApp Number
                    </label>
                    <input
                      type="text"
                      required
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      placeholder="you@brand.com or +91 98..."
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 focus:border-[#D4AF37] focus:outline-none text-sm text-white placeholder:text-zinc-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                      Interested In
                    </label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#0e1118] border border-white/10 focus:border-[#D4AF37] focus:outline-none text-sm text-white"
                    >
                      <option value="Free Sample Concept">Free Sample Concept</option>
                      <option value="STARTER PLAN">STARTER PLAN (₹5,999 / MONTH)</option>
                      <option value="GROWTH PLAN">GROWTH PLAN (₹14,999 / MONTH)</option>
                      <option value="ELITE PLAN">ELITE PLAN (₹23,999 / MONTH)</option>
                      <option value="AI Cinematic Commercials">AI Cinematic Commercials</option>
                      <option value="AI Product Shoots">AI Product Shoots</option>
                      <option value="General Inquiry">General Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-300 mb-1.5">
                      Product / Creative Vision
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Tell us about your product, target vibe, or reference links..."
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 focus:border-[#D4AF37] focus:outline-none text-sm text-white placeholder:text-zinc-500 resize-none"
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-600 to-[#D4AF37] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#D4AF37]/25 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send Directly on WhatsApp (+91 76666 01251)
                  </motion.button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
