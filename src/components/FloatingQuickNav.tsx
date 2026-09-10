import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, PartyPopper, ArrowUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface FloatingQuickNavProps {
  onOpenBooking: () => void;
}

export const FloatingQuickNav: React.FC<FloatingQuickNavProps> = ({ onOpenBooking }) => {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="fixed bottom-6 right-6 z-40 flex items-center space-x-2 bg-black/80 border border-white/20 backdrop-blur-2xl p-2 rounded-full shadow-[0_10px_35px_rgba(0,0,0,0.8)]"
        >
          {/* Booking CTA Button */}
          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            onClick={onOpenBooking}
            className="px-3.5 py-2 rounded-full bg-[#2200EE] text-white text-xs font-extrabold flex items-center space-x-1.5 shadow-[0_0_15px_#2200EE]"
          >
            <Zap className="w-3.5 h-3.5 text-yellow-300 fill-yellow-300" />
            <span className="hidden sm:inline">{t('Book Consultation', 'Beratung Buchen')}</span>
            <span className="sm:hidden">{t('Book', 'Buchen')}</span>
          </motion.button>

          {/* Quick Nav Anchors */}
          <a
            href="#invitations"
            className="p-2 rounded-full text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
            title={t('Digital Invitations', 'Digitale Einladungen')}
          >
            <PartyPopper className="w-4 h-4 text-pink-400" />
          </a>

          {/* Scroll to top */}
          <button
            onClick={scrollToTop}
            className="p-2 rounded-full text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
            title={t('Scroll to Top', 'Nach Oben')}
          >
            <ArrowUp className="w-4 h-4 text-gray-400" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
