'use client';

import { motion } from 'framer-motion';
import { FileText, ExternalLink } from 'lucide-react';
import { PersonalData } from '@/data/personalData';
import SectionHeading from '@/components/SectionHeading';

interface ScrollRevealSectionProps {
  data: PersonalData;
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const viewport = { once: true, amount: 0.25 } as const;

/* Two exports, not one: Education sits above Projects, and Sports
   sits below it so it reads as background rather than as the lead (owner's call, 2026-12). */
export function EducationSection({ data }: ScrollRevealSectionProps) {
  return (
      <section
        id="education"
        className="snap-section relative flex min-h-screen items-center px-6 py-20 sm:px-8 lg:px-10"
      >
        <div className="mx-auto w-full max-w-5xl">
          <SectionHeading title="Education" />

          <div className="space-y-4">
            {data.education.map((edu, index) => (
              <motion.article
                key={index}
                className="card card-glass p-6 sm:p-7"
                initial="hidden"
                whileInView="visible"
                viewport={viewport}
                variants={fadeUp}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="t-h3 text-neutral-100">{edu.school}</h3>
                  <span className="t-data text-accent">{edu.period}</span>
                </div>
                <p className="body-text mt-1.5 text-neutral-100">{edu.degree}</p>
                {(edu.stream || edu.location) && (
                  <p className="t-meta mt-0.5">
                    {[edu.stream, edu.location].filter(Boolean).join(' · ')}
                  </p>
                )}
                <p className="body-text mt-4">{edu.description}</p>
                {edu.resultsPdf && (
                  <a
                    href={edu.resultsPdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline group mt-5"
                  >
                    <FileText size={16} strokeWidth={2.5} />
                    Academic results
                    <ExternalLink
                      size={14}
                      strokeWidth={2.5}
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </a>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </section>
  );
}

export function SportsSection({ data }: ScrollRevealSectionProps) {
  return (
    <>
      {/* Sports */}
      <section
        id="sports"
        className="snap-section relative flex min-h-screen items-center px-6 py-20 sm:px-8 lg:px-10"
      >
        <div className="mx-auto w-full max-w-5xl">
          <SectionHeading title="On the field" />

          <div className="grid gap-4 sm:grid-cols-2">
            {data.sports.map((sport, index) => (
              <motion.article
                key={index}
                className="card card-glass p-6 sm:p-7"
                initial="hidden"
                whileInView="visible"
                viewport={viewport}
                variants={fadeUp}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <span className="t-data text-accent">{sport.years ?? sport.duration}</span>
                <h3 className="t-h3 mt-2 text-neutral-100">{sport.name}</h3>
                <p className="t-meta mt-1">{sport.duration} of training</p>
                <p className="body-text mt-3">{sport.achievements}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
