import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Cpu, Layout, Server, Wrench } from 'lucide-react';
import type { SkillCategory, SkillItem } from '../types/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface SkillsProps {
  skills: SkillCategory[];
}

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  ai: Cpu,
  tools: Wrench,
};

const STATUS_CYCLE: SkillItem['status'][] = ['Verified', 'Learning', 'Editable'];

export function Skills({ skills }: SkillsProps) {
  const [editMode, setEditMode] = useState(false);
  const [localCategories, setLocalCategories] = useState<SkillCategory[]>(skills);
  const reduced = useReducedMotion();

  // Keep local state in sync when backend payload arrives
  const displayedCategories =
    localCategories.length > 0 ? localCategories : skills;

  const cycleSkillStatus = (categoryId: string, skillName: string) => {
    setLocalCategories((prev) => {
      const source = prev.length > 0 ? prev : skills;
      return source.map((cat) => {
        if (cat.id !== categoryId) {
          return cat;
        }
        return {
          ...cat,
          items: cat.items.map((item) => {
            if (item.name !== skillName) {
              return item;
            }
            const nextIdx = (STATUS_CYCLE.indexOf(item.status) + 1) % STATUS_CYCLE.length;
            return { ...item, status: STATUS_CYCLE[nextIdx] };
          }),
        };
      });
    });
  };

  return (
    <section
      id="skills"
      className="border-b border-white/[0.08] bg-[#111111] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#3B82F6]">02. Technical Skills</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#F5F5F5] md:text-4xl">
              Tools across AI and full-stack engineering.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
              No arbitrary proficiency percentages. Review or update each skill status directly
              before publishing.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              if (localCategories.length === 0) {
                setLocalCategories(skills);
              }
              setEditMode((prev) => !prev);
            }}
            className={`inline-flex items-center rounded-lg border px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
              editMode
                ? 'border-[#2563EB] bg-[#2563EB]/15 text-[#F5F5F5]'
                : 'border-white/[0.12] bg-[#171717] text-[#A1A1AA] hover:border-white/[0.24] hover:text-[#F5F5F5]'
            }`}
          >
            {editMode ? 'Done Reviewing Skills' : 'Edit Skill Statuses'}
          </button>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {displayedCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            return (
              <motion.article
                key={category.id}
                initial={reduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col rounded-2xl border border-white/[0.08] bg-[#171717] p-6 transition-colors duration-200 hover:border-white/[0.16]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-[#111111] text-[#3B82F6]">
                    <Icon className="h-5 w-5" strokeWidth={1.6} />
                  </div>
                  <span className="font-mono text-xs text-[#A1A1AA]/60 tabular-nums">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold text-[#F5F5F5]">
                  {category.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                  {category.description}
                </p>

                <ul className="mt-6 divide-y divide-white/[0.06] border-t border-white/[0.06]">
                  {category.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-center justify-between gap-3 py-3 text-sm"
                    >
                      <div className="min-w-0">
                        <p className="font-medium text-[#F5F5F5]">{item.name}</p>
                        {item.note && (
                          <p className="truncate text-xs text-[#A1A1AA]/80">{item.note}</p>
                        )}
                      </div>

                      {editMode ? (
                        <button
                          type="button"
                          onClick={() => cycleSkillStatus(category.id, item.name)}
                          className="shrink-0 rounded-md border border-white/[0.14] bg-[#111111] px-2.5 py-1 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-[#3B82F6]"
                        >
                          {item.status}
                        </button>
                      ) : (
                        <span className="shrink-0 text-xs text-[#A1A1AA]">{item.status}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
