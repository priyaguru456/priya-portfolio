import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';

const SESSION_KEY = 'pg_intro_seen_v1';

export function IntroCurtain() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
    try {
      return window.sessionStorage.getItem(SESSION_KEY) !== '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!visible || reducedMotion) return;
    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage errors
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 700);

    return () => window.clearTimeout(timer);
  }, [visible, reducedMotion]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050508]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-400/35 bg-violet-500/10 font-display text-2xl font-bold tracking-tight text-white shadow-[0_0_50px_rgba(139,92,246,0.28)]">
              {PROFILE.shortName}
            </div>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-400">
              {PROFILE.name}
            </p>
            <div className="mt-5 h-[2px] w-28 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-violet-500 via-indigo-400 to-fuchsia-400"
              />
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
