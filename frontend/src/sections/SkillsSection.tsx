import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { StackLayers3D } from '../components/StackLayers3D';
import { SKILL_GROUPS } from '../data/portfolio';

export function SkillsSection() {
  const [selectedId, setSelectedId] = useState<string>(SKILL_GROUPS[0].id);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative border-t border-white/[0.06] bg-[#07070c] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div id="skills-heading">
          <SectionHeading
            index="04"
            eyebrow="Technical Stack"
            title="Full-stack layers engineered in"
            accentWord="harmony."
            description="Hover or select any layer to elevate it inside the interactive 3D stack visualizer."
          />
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Interactive selector rows */}
          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08] lg:col-span-7">
            {SKILL_GROUPS.map((group) => {
              const isSelected = selectedId === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setSelectedId(group.id)}
                  onMouseEnter={() => setSelectedId(group.id)}
                  aria-pressed={isSelected}
                  className={`group flex w-full items-center justify-between gap-4 py-6 text-left transition-all duration-300 sm:px-3 ${
                    isSelected
                      ? 'bg-gradient-to-r from-violet-500/[0.09] to-transparent'
                      : 'hover:bg-white/[0.02]'
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className={`font-mono text-xs transition-colors ${
                        isSelected ? 'text-violet-300' : 'text-zinc-600'
                      }`}
                    >
                      {group.index}
                    </span>
                    <div>
                      <h3
                        className={`font-display text-2xl font-semibold transition-colors sm:text-3xl ${
                          isSelected ? 'text-white' : 'text-zinc-400 group-hover:text-zinc-200'
                        }`}
                      >
                        {group.title}
                      </h3>
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                        {group.accentNote} · {group.skills.length} tools
                      </p>
                    </div>
                  </div>

                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-all ${
                      isSelected
                        ? 'translate-x-0 text-violet-300 opacity-100'
                        : '-translate-x-2 text-zinc-600 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Sticky 3D isometric architecture stack */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <StackLayers3D
              groups={SKILL_GROUPS}
              selectedId={selectedId}
              onSelect={setSelectedId}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
