import { motion } from 'framer-motion';
import { Award, Download, GraduationCap, Sparkles } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { ACHIEVEMENTS, EDUCATION, PROFILE, TRAINING } from '../data/portfolio';

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative border-t border-white/[0.06] bg-[#050508] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div id="education-heading">
          <SectionHeading
            index="05"
            eyebrow="Education & Recognition"
            title="Academic foundation, training, and"
            accentWord="milestones."
          />
        </div>

        <div className="mt-16 grid gap-16 lg:grid-cols-12">
          {/* Education Timeline */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-violet-300">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>Education</span>
            </div>

            {EDUCATION.map((edu) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.55 }}
                className="relative border-l border-violet-400/35 pl-7"
              >
                <span
                  className="absolute top-1.5 -left-[5px] h-2.5 w-2.5 rounded-full bg-violet-400"
                  aria-hidden="true"
                />
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-400">
                  {edu.period}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
                  {edu.degree}
                </h3>
                <p className="mt-2 text-base text-zinc-300">{edu.institution}</p>
                <p className="mt-3 inline-flex rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 font-mono text-xs text-violet-200">
                  {edu.detail}
                </p>
              </motion.div>
            ))}

            {/* Training */}
            <div className="mt-14">
              <div className="mb-5 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-zinc-400">
                <Sparkles className="h-4 w-4 text-violet-300" aria-hidden="true" />
                <span>Training</span>
              </div>
              <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {TRAINING.map((item) => (
                  <motion.div
                    key={item.provider}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.45 }}
                    className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center"
                  >
                    <span className="font-display text-lg font-medium text-white">
                      {item.provider}
                    </span>
                    <span className="text-sm text-zinc-400">{item.program}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Achievements */}
          <div className="lg:col-span-5">
            <div className="mb-6 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-violet-300">
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>Achievements</span>
            </div>

            <div className="space-y-8 border-t border-white/[0.08] pt-7">
              {ACHIEVEMENTS.map((achievement, idx) => (
                <motion.div
                  key={achievement.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                >
                  <p className="font-mono text-xs text-zinc-500">
                    {String(idx + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-white">
                    {achievement.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {achievement.description}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="mt-10 border-t border-white/[0.08] pt-7">
              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 text-sm font-medium text-white transition-colors hover:border-violet-400/50 hover:bg-violet-500/10"
              >
                <Download className="h-4 w-4 text-violet-300" aria-hidden="true" />
                Download Full Resume (PDF)
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
