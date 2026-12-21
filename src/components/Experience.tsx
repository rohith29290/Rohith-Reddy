import { motion } from 'framer-motion';
import type { TimelineEntry } from '../types/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface ExperienceProps {
  timeline: TimelineEntry[];
}

export function Experience({ timeline }: ExperienceProps) {
  const reduced = useReducedMotion();

  return (
    <section
      id="experience"
      className="border-b border-white/[0.08] bg-[#111111] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-xl">
          <p className="text-xs font-medium text-[#3B82F6]">04. Experience &amp; Activities</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#F5F5F5] md:text-4xl">
            Academic path and verified activities.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
            Only verified education and project milestones appear as confirmed entries. No
            company names, employment dates, or internships have been fabricated.
          </p>
        </div>

        <ol className="mt-14 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {timeline.map((entry, idx) => (
            <motion.li
              key={entry.id}
              initial={reduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-3">
                <p className="font-mono text-xs text-[#A1A1AA] tabular-nums">{entry.period}</p>
                <p className="mt-1.5 text-xs text-[#A1A1AA]/75">
                  {entry.type} · {entry.verified ? 'Verified' : 'Pending confirmation'}
                </p>
              </div>

              <div className="md:col-span-9">
                <h3 className="font-display text-lg font-semibold text-[#F5F5F5]">
                  {entry.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#A1A1AA]">{entry.organization}</p>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A1A1AA]/90">
                  {entry.description}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
