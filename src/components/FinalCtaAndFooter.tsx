import { motion } from 'framer-motion';
import { ArrowRight, Instagram, Linkedin, Mail, MessageCircle, Sparkles } from 'lucide-react';

interface FinalCtaAndFooterProps {
  onOpenModal: (preset?: string) => void;
}

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Our Process', href: '#process' },
  { label: 'Plans', href: '#plans' },
  { label: 'FAQ', href: '#faq' },
];

const SOCIAL_LINKS = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/ascendracreative?cnvx=cm5sY3g0amI4MnZh',
    icon: Instagram,
    external: true,
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/917666601251?text=Hi%20ASCENDRA%20AI%20STUDIO%2C%20I%27d%20like%20to%20discuss%20a%20project!',
    icon: MessageCircle,
    external: true,
  },
  {
    label: 'Email',
    href: 'mailto:heyascendracreative@gmail.com',
    icon: Mail,
    external: false,
  },
  {
    label: 'LinkedIn',
    href: '#contact',
    icon: Linkedin,
    external: false,
  },
];

export function FinalCtaAndFooter({ onOpenModal }: FinalCtaAndFooterProps) {
  return (
    <>
      {/* Final CTA Section */}
      <section id="contact" className="relative py-24 sm:py-32 px-4 sm:px-6 z-10">
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="relative rounded-[2.25rem] overflow-hidden border border-[#D4AF37]/35 bg-gradient-to-b from-[#1f1606]/75 via-[#070a12]/90 to-[#040404] p-8 sm:p-16 text-center shadow-2xl"
          >
            {/* Ambient breathing radial glow + sweeping light beam inside CTA card */}
            <motion.div
              animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.85, 0.5] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-32 left-1/2 -translate-x-1/2 w-[540px] h-[280px] rounded-full bg-[#D4AF37]/20 blur-[110px] pointer-events-none"
            />
            <motion.div
              animate={{ x: ['-120%', '220%'] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', repeatDelay: 2 }}
              className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent skew-x-12 pointer-events-none"
            />

            <div className="relative z-10 max-w-2xl mx-auto">
              <p className="text-xs font-semibold tracking-[0.26em] uppercase text-[#D4AF37] mb-4">
                ELEVATE YOUR BRAND
              </p>
              <h2 className="font-[var(--font-display)] text-3xl sm:text-5xl font-bold text-gradient-platinum tracking-tight mb-5">
                Ready to Make Your Brand Stand Out?
              </h2>
              <p className="text-base sm:text-lg text-zinc-300 leading-relaxed mb-9">
                Your next big creative idea starts with a conversation. Let&apos;s transform your
                vision into powerful visuals that capture attention and elevate your brand.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={() => onOpenModal('Campaign & Reels Pack')}
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-amber-600 via-[#D4AF37] to-yellow-400 text-white font-semibold text-sm tracking-wide uppercase shadow-xl shadow-[#D4AF37]/30 hover:shadow-[#D4AF37]/50 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>START YOUR PROJECT</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={() => onOpenModal('Free Sample Concept')}
                  className="w-full sm:w-auto px-8 py-4 rounded-xl glass-panel glass-panel-hover text-white font-semibold text-sm tracking-wide uppercase flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                  <span>GET A FREE SAMPLE</span>
                </motion.button>
              </div>

              <p className="text-xs sm:text-sm text-zinc-400">
                Have an idea? We&apos;d love to bring it to life.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-white/8 bg-[#030303] pt-16 pb-10 px-4 sm:px-6 z-10">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/8">
            {/* Left: Brand Identity */}
            <div className="md:col-span-5">
              <div className="mb-4">
                <img
                  src="./media/logo.png"
                  alt="ASCENDRA AI STUDIO"
                  className="h-16 sm:h-20 w-auto object-contain mb-2"
                />
                <p className="text-xs text-[#D4AF37] font-medium tracking-wide">
                  Elevating Brands.
                </p>
              </div>
              <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
                AI-powered creativity. Cinematic storytelling. Extraordinary brand experiences.
              </p>
            </div>

            {/* Middle: Quick Links */}
            <div className="md:col-span-3">
              <h4 className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-300 mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2.5">
                {QUICK_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-zinc-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Connect With Us */}
            <div className="md:col-span-4">
              <h4 className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-300 mb-4">
                Connect With Us
              </h4>
              <div className="grid grid-cols-2 gap-3">
                {SOCIAL_LINKS.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target={social.external ? '_blank' : undefined}
                      rel={social.external ? 'noopener noreferrer' : undefined}
                      onClick={(e) => {
                        if (social.href === '#contact') {
                          e.preventDefault();
                          onOpenModal('General Inquiry');
                        }
                      }}
                      className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/8 hover:border-[#D4AF37]/45 text-sm text-zinc-300 hover:text-white transition-all"
                    >
                      <Icon className="w-4 h-4 text-[#D4AF37]" />
                      <span>{social.label}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
            <p>&copy; 2026 ASCENDRA AI STUDIO. All Rights Reserved.</p>
            <p className="tracking-wide text-zinc-400">
              Designed to Elevate. Created to Stand Out.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
