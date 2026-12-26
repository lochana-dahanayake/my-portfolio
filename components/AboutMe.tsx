'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { PersonalData } from '@/data/personalData';
import type { GitHubStats } from '@/lib/github';
import { GITHUB_USER } from '@/lib/github';
import SectionHeading from '@/components/SectionHeading';

interface AboutMeProps {
  data: PersonalData;
  github: GitHubStats;
}

export default function AboutMe({ data, github }: AboutMeProps) {
  const topLanguage = Math.max(...github.languages.map((l) => l.percent), 1);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section
      id="about"
      className="snap-section relative flex min-h-screen items-center px-6 py-20 sm:px-8 lg:px-10"
    >
      <div className="mx-auto w-full max-w-6xl" ref={ref}>
        <SectionHeading title="About" />

        {/* The paragraph alone left most of the screen empty (owner's report), so
            it runs one step larger (.t-lead-hero, 20px — no new size) beside a
            short fact column. A "Working with" chip list used to sit here, built
            from every project's tags; it surfaced tools the owner hasn't
            actually used and was removed at his request. Don't regenerate it
            from project tags. */}
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <motion.p
            className="t-lead-hero"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            {data.introduction}
          </motion.p>

          <motion.dl
            className="border-t border-line"
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.25, duration: 0.6 }}
          >
            {data.aboutFacts.map((fact) => (
              <div
                key={fact.label}
                className="grid grid-cols-[10rem_1fr] gap-4 border-b border-line py-3.5"
              >
                <dt className="kicker whitespace-nowrap pt-0.5">{fact.label}</dt>
                <dd className="body-text text-neutral-100">{fact.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* GitHub strip. Every figure is read live from the owner's GitHub
            profile cards (lib/github.ts) and refreshed by ISR, so nothing here
            is typed in by hand. Two stat tiles plus a wider languages tile;
            below lg the languages tile drops to its own full-width row. The
            hairlines are per-cell borders so they hold in both layouts. */}
        <motion.div
          className="card card-glass mt-12 grid grid-cols-2 overflow-hidden lg:grid-cols-[1fr_1fr_2fr]"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <div className="p-5 sm:p-6">
            <p className="t-stat text-neutral-100">{github.publicRepos}</p>
            <p className="body-text mt-3 font-semibold text-neutral-100">Public repositories</p>
            <a
              href={`https://github.com/${GITHUB_USER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="t-meta mt-1 inline-block underline-offset-4 transition-colors hover:text-accent hover:underline"
            >
              On GitHub
            </a>
          </div>

          <div className="border-l border-line p-5 sm:p-6">
            <p className="t-stat text-neutral-100">
              {github.contributions.toLocaleString('en-US')}
            </p>
            {/* All-time total, deliberately labelled without a time period (owner's call). */}
            <p className="body-text mt-3 font-semibold text-neutral-100">Contributions</p>
          </div>

          <div className="col-span-2 border-t border-line p-5 sm:p-6 lg:col-span-1 lg:border-l lg:border-t-0">
            <p className="t-meta">Languages across all repositories</p>
            <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {github.languages.map((lang) => (
                <li key={lang.name} className="grid grid-cols-[6.5rem_1fr_3.25rem] items-center gap-3">
                  <span className="t-meta truncate text-neutral-100">{lang.name}</span>
                  {/* Bars are relative to the top language, as on the profile card. */}
                  <span className="h-1.5 overflow-hidden rounded-full bg-neutral-800" aria-hidden>
                    <span
                      className="block h-full min-w-[3px] rounded-full bg-accent"
                      style={{ width: `${(lang.percent / topLanguage) * 100}%` }}
                    />
                  </span>
                  <span className="t-data text-right tabular-nums">{lang.percent.toFixed(1)}%</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
