import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Copy,
  Download,
  FolderGit2,
  Mail,
  MessageCircle,
  Monitor,
  Moon,
  Phone,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useTheme } from '../context/ThemeContext';
import { NAV_ITEMS, PROFILE, PROJECTS } from '../data/portfolio';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

interface CommandAction {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: ReactNode;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const { preference, setPreference } = useTheme();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [toast, setToast] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo<CommandAction[]>(() => {
    const jump = (id: string) => {
      onClose();
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const navActions: CommandAction[] = NAV_ITEMS.map((item) => ({
      id: `nav-${item.id}`,
      group: 'Navigation',
      label: `Go to ${item.label}`,
      hint: `#${item.id}`,
      icon: <ArrowRight className="h-4 w-4 text-zinc-400" aria-hidden="true" />,
      run: () => jump(item.id),
    }));

    const projectActions: CommandAction[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects',
      label: p.name,
      hint: p.category,
      icon: <FolderGit2 className="h-4 w-4 text-violet-300" aria-hidden="true" />,
      run: () => {
        onClose();
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.dispatchEvent(new CustomEvent('open-project-case-study', { detail: p.id }));
      },
    }));

    const quickActions: CommandAction[] = [
      {
        id: 'act-resume',
        group: 'Quick Actions',
        label: 'Download Resume (PDF)',
        hint: PROFILE.resumeFilename,
        icon: <Download className="h-4 w-4 text-violet-300" aria-hidden="true" />,
        run: () => {
          const link = document.createElement('a');
          link.href = PROFILE.resumePath;
          link.download = PROFILE.resumeFilename;
          link.click();
          onClose();
        },
      },
      {
        id: 'act-copy-email',
        group: 'Quick Actions',
        label: 'Copy Email Address',
        hint: PROFILE.email,
        icon: <Copy className="h-4 w-4 text-violet-300" aria-hidden="true" />,
        run: () => {
          navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
          setToast('Email copied!');
          window.setTimeout(() => {
            setToast('');
            onClose();
          }, 600);
        },
      },
      {
        id: 'act-call',
        group: 'Quick Actions',
        label: 'Call Priya Guru',
        hint: PROFILE.phoneDisplay,
        icon: <Phone className="h-4 w-4 text-zinc-300" aria-hidden="true" />,
        run: () => {
          window.location.href = PROFILE.phoneHref;
          onClose();
        },
      },
      {
        id: 'act-whatsapp',
        group: 'Quick Actions',
        label: 'Open WhatsApp Chat',
        hint: 'wa.me/919692343743',
        icon: <MessageCircle className="h-4 w-4 text-emerald-300" aria-hidden="true" />,
        run: () => {
          window.open(PROFILE.whatsappHref, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-mail',
        group: 'Quick Actions',
        label: 'Send Direct Email',
        hint: PROFILE.email,
        icon: <Mail className="h-4 w-4 text-zinc-300" aria-hidden="true" />,
        run: () => {
          window.location.href = `mailto:${PROFILE.email}`;
          onClose();
        },
      },
      {
        id: 'act-theme-system',
        group: 'Theme',
        label: 'Use System Default Theme',
        hint: preference === 'system' ? 'Active' : 'Auto',
        icon: <Monitor className="h-4 w-4 text-violet-300" aria-hidden="true" />,
        run: () => {
          setPreference('system');
          onClose();
        },
      },
      {
        id: 'act-theme-light',
        group: 'Theme',
        label: 'Switch to Light Mode',
        hint: preference === 'light' ? 'Active' : 'Light',
        icon: <Sun className="h-4 w-4 text-amber-300" aria-hidden="true" />,
        run: () => {
          setPreference('light');
          onClose();
        },
      },
      {
        id: 'act-theme-dark',
        group: 'Theme',
        label: 'Switch to Dark Mode',
        hint: preference === 'dark' ? 'Active' : 'Dark',
        icon: <Moon className="h-4 w-4 text-violet-300" aria-hidden="true" />,
        run: () => {
          setPreference('dark');
          onClose();
        },
      },
      {
        id: 'act-github',
        group: 'Social',
        label: 'Open GitHub Profile',
        hint: 'github.com/priyaguru456',
        icon: <GithubIcon className="h-4 w-4 text-zinc-300" />,
        run: () => {
          window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-linkedin',
        group: 'Social',
        label: 'Open LinkedIn Profile',
        hint: 'LinkedIn',
        icon: <LinkedinIcon className="h-4 w-4 text-zinc-300" />,
        run: () => {
          window.open(PROFILE.linkedinUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    return [...quickActions, ...navActions, ...projectActions];
  }, [onClose, preference, setPreference]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        (a.hint?.toLowerCase().includes(q) ?? false),
    );
  }, [actions, query]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 40);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(focusTimer);
    };
  }, [open]);

  const safeActiveIndex = filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  const handleClose = () => {
    setQuery('');
    setActiveIndex(0);
    setToast('');
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      handleClose();
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filtered.length > 0) setActiveIndex((i) => (i + 1) % filtered.length);
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filtered.length > 0) setActiveIndex((i) => (i - 1 + filtered.length) % filtered.length);
      return;
    }
    if (e.key === 'Enter' && filtered[safeActiveIndex]) {
      e.preventDefault();
      filtered[safeActiveIndex].run();
    }
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={handleClose}
          onKeyDown={handleKeyDown}
          className="fixed inset-0 z-[80] flex items-start justify-center bg-black/75 px-4 pt-[12vh] backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/14 bg-[#0b0b12] shadow-2xl shadow-black/70"
          >
            {/* Search input */}
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-violet-300" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Jump to section, open a project, or quick action..."
                className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none"
              />
              {toast ? (
                <span className="shrink-0 font-mono text-[11px] text-emerald-300">{toast}</span>
              ) : (
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close command palette"
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-white/10 text-zinc-400 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Results */}
            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="px-4 py-8 text-center text-sm text-zinc-500">
                  No matching commands for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                filtered.map((action, idx) => {
                  const selected = idx === safeActiveIndex;
                  return (
                    <button
                      key={action.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => action.run()}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors ${
                        selected ? 'bg-violet-500/18 text-white' : 'text-zinc-300 hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="shrink-0">{action.icon}</span>
                        <span className="truncate font-medium">{action.label}</span>
                      </div>
                      <span className="shrink-0 font-mono text-[11px] text-zinc-500">
                        {action.hint ?? action.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.07] px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              <span>↑↓ Navigate · Enter Select</span>
              <span>Esc Close</span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
