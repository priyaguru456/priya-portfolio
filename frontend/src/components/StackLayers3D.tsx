import { AnimatePresence, motion } from 'framer-motion';
import type { SkillGroup } from '../data/portfolio';

interface StackLayers3DProps {
  groups: SkillGroup[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export function StackLayers3D({ groups, selectedId, onSelect }: StackLayers3DProps) {
  const activeGroup = groups.find((g) => g.id === selectedId) ?? groups[0];

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/[0.1] bg-[#0a0a12] p-6 sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-14 -bottom-14 h-56 w-56 rounded-full bg-violet-600/20 blur-[80px]"
      />

      {/* Interactive isometric 3D floating architecture slabs */}
      <div className="iso-stage relative flex h-[220px] items-center justify-center sm:h-[250px]">
        <div className="iso-plane relative h-44 w-56 sm:h-48 sm:w-64">
          {groups.map((group, idx) => {
            const isSelected = group.id === selectedId;
            const reversedIndex = groups.length - 1 - idx;
            const baseZ = reversedIndex * 22;
            const liftZ = isSelected ? baseZ + 22 : baseZ;

            return (
              <button
                key={group.id}
                type="button"
                onClick={() => onSelect(group.id)}
                onMouseEnter={() => onSelect(group.id)}
                aria-label={`Highlight ${group.title} layer`}
                style={{
                  transform: `translateZ(${liftZ}px)`,
                }}
                className={`absolute inset-0 flex flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-500 ease-out ${
                  isSelected
                    ? 'border-violet-300/70 bg-gradient-to-br from-violet-600/35 via-indigo-900/55 to-[#121024]/92 shadow-[0_18px_45px_rgba(124,58,237,0.42)]'
                    : 'border-white/12 bg-[#12121f]/82 hover:border-violet-400/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-[10px] uppercase tracking-[0.18em] ${
                      isSelected ? 'text-violet-100' : 'text-zinc-400'
                    }`}
                  >
                    {group.index} · {group.title}
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isSelected ? 'bg-violet-300 shadow-[0_0_10px_#a78bfa]' : 'bg-white/20'
                    }`}
                  />
                </div>
                <div className="flex flex-wrap gap-1">
                  {group.skills.slice(0, 3).map((s) => (
                    <span
                      key={s}
                      className={`h-1.5 rounded-full ${
                        isSelected ? 'w-10 bg-violet-200/70' : 'w-8 bg-white/15'
                      }`}
                    />
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active layer readout */}
      <div className="relative mt-4 border-t border-white/[0.08] pt-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeGroup.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
          >
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em]">
              <span className="text-violet-300">
                {activeGroup.index} · {activeGroup.accentNote}
              </span>
              <span className="text-zinc-500">{activeGroup.skills.length} tools</span>
            </div>

            <h3 className="mt-3 font-display text-2xl font-semibold text-white">
              {activeGroup.title}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              {activeGroup.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {activeGroup.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-zinc-100"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
