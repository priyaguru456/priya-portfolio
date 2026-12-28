import { motion } from 'framer-motion';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  accentWord?: string;
  description?: string;
  className?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  accentWord,
  description,
  className = '',
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-3xl ${className}`}
    >
      <div className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-violet-300/90">
        <span className="text-zinc-500">{index}</span>
        <span className="h-px w-8 bg-violet-400/40" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
        {accentWord ? (
          <>
            {' '}
            <span className="font-editorial text-gradient-violet text-[1.12em] font-normal">
              {accentWord}
            </span>
          </>
        ) : null}
      </h2>
      {description ? (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
