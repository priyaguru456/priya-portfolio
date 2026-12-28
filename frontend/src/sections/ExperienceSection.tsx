import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, MapPin } from 'lucide-react';
import { useRef } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { EXPERIENCE } from '../data/portfolio';

export function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 45%'],
  });
  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative border-t border-white/[0.06] bg-[#060609] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div id="experience-heading">
          <SectionHeading
            index="02"
            eyebrow="Experience"
            title="Real-world product engineering across CRM and Fintech."
            description="Verified industry experience building modern full-stack applications in production environments."
          />
        </div>

        <div ref={timelineRef} className="relative mt-16 pl-7 sm:pl-10">
          {/* Animated scroll-linked timeline spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 w-px bg-white/[0.09] sm:left-3"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: spineScaleY }}
            className="absolute top-2 bottom-2 left-2 w-[2px] origin-top -translate-x-[0.5px] bg-gradient-to-b from-violet-400 via-indigo-400 to-violet-600/30 sm:left-3"
          />

          {EXPERIENCE.map((item) => (
            <motion.article
              key={item.company}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="relative border-t border-white/[0.1] pt-10"
            >
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className="absolute top-12 -left-[25px] flex h-3.5 w-3.5 items-center justify-center rounded-full border border-violet-300 bg-[#060609] sm:-left-[34px]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
              </span>

              <div className="grid gap-10 lg:grid-cols-12">
                {/* Left timeline metadata */}
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-2.5 text-violet-300">
                    <Briefcase className="h-4 w-4" aria-hidden="true" />
                    <span className="font-mono text-xs uppercase tracking-[0.18em]">
                      {item.statusLabel}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-3xl font-semibold text-white sm:text-4xl">
                    {item.company}
                  </h3>
                  <p className="mt-1.5 text-base font-medium text-zinc-200">{item.role}</p>

                  <p className="mt-4 inline-flex items-center gap-2 text-sm text-zinc-400">
                    <MapPin className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                    {item.location}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.industries.map((industry) => (
                      <span
                        key={industry}
                        className="rounded-full border border-violet-400/25 bg-violet-500/[0.08] px-3 py-1 font-mono text-[11px] text-violet-200"
                      >
                        {industry}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right responsibilities & stack */}
                <div className="lg:col-span-8">
                  <p className="text-base leading-relaxed text-zinc-300 sm:text-lg">
                    {item.summary}
                  </p>

                  <div className="mt-10">
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">
                      Key Experience Areas
                    </p>
                    <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                      {item.responsibilities.map((area) => (
                        <li
                          key={area}
                          className="flex items-center gap-3 border-b border-white/[0.06] pb-3 text-sm text-zinc-200 transition-colors hover:border-violet-400/30"
                        >
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" aria-hidden="true" />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-9">
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">
                      Core Technologies
                    </p>
                    <div className="mt-3.5 flex flex-wrap gap-2.5">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-zinc-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
