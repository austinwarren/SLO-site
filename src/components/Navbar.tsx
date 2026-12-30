import { Link } from 'react-router-dom';
import { Calendar, Disc3, ExternalLink, Home, Image as ImageIcon, Menu, MicVocal, Music, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import posthog from 'posthog-js';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Playlist', path: '/playlist/', icon: Music },
    { name: 'Album', path: '/album/', icon: Disc3 },
    { name: 'Booking', path: '/booking/', icon: Calendar },
    { name: 'Gallery', path: '/gallery/', icon: ImageIcon },
    { name: 'About', path: '/about/', icon: MicVocal },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <a
        href="https://satinlove2026.eventbrite.com/"
        onClick={() => posthog.capture('ticket_link_clicked', { source: 'announcement_bar' })}
        target="_blank"
        rel="noreferrer"
        aria-label="Celebrate 30 Years of SLO This NYE · Get Tickets"
        className="nye-promo-bar block h-7 overflow-hidden font-sans text-[11px] font-black leading-none transition-[filter] hover:brightness-110 sm:text-xs"
      >
        <span aria-hidden="true" className="nye-promo-track h-full">
          {[0, 1].map((group) => (
            <span key={group} className="nye-promo-group">
              {[0, 1, 2].map((message) => (
                <span key={message} className="nye-promo-message">
                  <span>Celebrating 30 Years of SLO</span>
                  <span className="nye-promo-separator">·</span>
                  <span>New Year&apos;s Eve 2026</span>
                  <span className="nye-promo-separator">·</span>
                  <span>Get Tickets</span>
                  <ExternalLink className="shrink-0" size={11} />
                  <span className="nye-promo-sparkle">✦</span>
                </span>
              ))}
            </span>
          ))}
        </span>
      </a>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center space-x-2">
            <span className="font-display text-2xl sm:text-3xl text-white tracking-tighter font-black">
              SATIN LOVE<span className="text-neutral-500"> ORCHESTRA</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex gap-5 xl:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="font-sans font-bold text-sm uppercase tracking-widest text-white/70 hover:text-white transition-colors duration-200 flex items-center gap-2"
              >
                <link.icon size={16} />
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              onClick={() => setIsOpen(!isOpen)}
              className="text-white p-2 focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close mobile menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.12, ease: 'linear' }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-x-0 bottom-0 top-[108px] z-40 bg-black/50 lg:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-full z-50 border-b border-white/10 bg-black/95 shadow-2xl lg:hidden"
            >
              <div className="max-w-7xl mx-auto px-4 pt-2 pb-6 sm:px-6 lg:px-8">
                <div className="space-y-2 rounded-b-2xl">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      to={link.path}
                      onClick={() => setIsOpen(false)}
                      className="block px-3 py-4 rounded-xl font-sans font-bold text-white/70 hover:text-white hover:bg-white/5 flex items-center gap-3 uppercase tracking-widest text-sm"
                    >
                      <link.icon size={20} />
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
