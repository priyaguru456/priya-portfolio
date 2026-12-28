import { AnimatePresence, motion } from 'framer-motion';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolio';

export function MobileContactDock() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.72);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          aria-label="Quick contact actions"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-4 z-40 flex justify-center px-4 md:hidden"
        >
          <div className="flex items-center gap-1 rounded-full border border-white/14 bg-[#090910]/90 p-1.5 shadow-[0_12px_36px_rgba(0,0,0,0.6)] backdrop-blur-xl">
            <a
              href={PROFILE.phoneHref}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#050508]"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              Call
            </a>
            <a
              href={PROFILE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-4 py-2 text-xs font-medium text-emerald-200 ring-1 ring-emerald-400/30"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              WhatsApp
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-zinc-200"
            >
              <Mail className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
              Email
            </a>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
