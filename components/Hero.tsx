'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PersonalData } from '@/data/personalData';
import CharacterReveal from '@/components/CharacterReveal';

interface HeroProps {
  data: PersonalData;
}

const traits = ['Student', 'Developer', 'Tinkerer'];

export default function Hero({ data }: HeroProps) {
  const shouldReduceMotion = useReducedMotion();
  const [firstName, ...restName] = data.name.split(' ');
  const fadeIn = (delay: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { delay, duration: 0.7, ease: [0.16, 1, 0.3, 1] },
        };

  return (
    <section
      id="home"
      className="snap-section relative flex min-h-screen items-center overflow-hidden pb-16 pt-28"
    >
      {/* Static warm ground under the shared WebGL field. Covers the flash
          before the canvas paints, the no-WebGL case, and mobile — where the
          canvas is hidden below the md breakpoint and this is the only thing
          keeping the hero from being flat black. */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 50% at 50% 42%, color-mix(in srgb, var(--color-accent) 12%, transparent), transparent 70%)',
        }}
        aria-hidden
      />

      {/* Frame register mark — corner chrome, not a caption for the name below. */}
      <div className="absolute inset-x-6 top-24 z-10 sm:inset-x-8 lg:inset-x-10">
        <span className="kicker">Colombo, Sri Lanka</span>
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10">
        <h1 className="t-display flex flex-col text-neutral-100">
          <CharacterReveal text={firstName} delay={0.1} />
          {restName.length > 0 && <CharacterReveal text={restName.join(' ')} delay={0.28} />}
        </h1>

        <motion.div {...fadeIn(0.7)} className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5">
          {traits.map((trait, i) => (
            <span key={trait} className="flex items-center gap-3">
              <span className="kicker">{trait}</span>
              {i < traits.length - 1 && (
                <span className="h-1 w-1 rounded-full bg-neutral-500" aria-hidden />
              )}
            </span>
          ))}
        </motion.div>

        {/* No intro line under the name: several versions were tried and the
            owner preferred none (2026-12). The traits say who, About says the
            rest. */}
        {/* From lg up the buttons step down to the right edge (owner's call,
            2026-12): name and traits hold the left, the CTAs answer them
            diagonally, and their right edge shares the Menu button's overhang
            and the scroll cue's, so the right side reads as one column. */}
        <motion.div
          {...fadeIn(0.82)}
          className="mt-10 flex flex-wrap items-center gap-3 lg:-mr-10 lg:mt-20 lg:justify-end xl:-mr-16"
        >
          <a href="#projects" className="btn btn-primary btn-lg btn-arrow">
            See the work
            <span className="btn-disc" aria-hidden>
              <span className="btn-disc-icon">
                <ArrowDown size={17} strokeWidth={2.25} />
                <ArrowDown size={17} strokeWidth={2.25} />
              </span>
            </span>
          </a>
          <a
            href={data.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline btn-lg"
          >
            Download CV
            <ArrowUpRight size={17} strokeWidth={2.25} className="btn-trail" aria-hidden />
          </a>
        </motion.div>
      </div>

      {/* Scroll cue, bottom right. It once sat in a rail with a status line
          and a Colombo clock; the owner kept only the cue (2026-12). Same
          container and overhang as the nav's Menu button, so its right edge
          lines up under it at every width. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-8 hidden md:block">
        <div className="mx-auto flex max-w-6xl justify-end px-6 sm:px-8 lg:px-10">
          <motion.a
            {...fadeIn(1.05)}
            href="#about"
            aria-label="Scroll to About"
            className="pointer-events-auto flex px-3 py-1 lg:-mr-10 xl:-mr-16"
          >
            <span className="scroll-cue-line" aria-hidden />
          </motion.a>
        </div>
      </div>
    </section>
  );
}
