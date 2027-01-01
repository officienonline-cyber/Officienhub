import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { aboutContent } from '../../content';
import { BrighteningText } from '../motion/BrighteningText';
import { Container, Section } from '../ui';

export function About() {
  const prefersReducedMotion = useReducedMotion();
  const pillarsRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: pillarsRef,
    offset: ['start 0.8', 'end 0.65'],
  });
  const trunk = useTransform(scrollYProgress, [0, 0.35], [0, 1]);
  const spine = useTransform(scrollYProgress, [0.35, 0.75], [0, 1]);
  const firstBranch = useTransform(scrollYProgress, [0.35, 0.6], [0, 1]);
  const secondBranch = useTransform(scrollYProgress, [0.75, 1], [0, 1]);

  // Strategy leads; what it decides feeds the other two.
  const [lead, ...followers] = aboutContent.pillars;
  const branches = [firstBranch, secondBranch];

  return (
    <Section id="about" tone="peach" after="charcoal">
      <Container>
        <h2 className="max-w-4xl text-balance text-4xl font-bold leading-[1.04] text-charcoal sm:text-5xl lg:text-7xl">
          {aboutContent.title}
        </h2>
        <BrighteningText
          text={aboutContent.description}
          className="mt-8 max-w-5xl font-display text-2xl font-medium leading-snug tracking-tight text-charcoal sm:text-3xl lg:mt-12 lg:text-[2.6rem] lg:leading-[1.25]"
        />

        <div
          ref={pillarsRef}
          className="mt-16 grid grid-cols-1 gap-10 lg:mt-28 lg:grid-cols-12 lg:gap-0"
        >
          <div className="relative border-t-2 border-charcoal/15 pt-7 lg:col-span-7 lg:pr-20">
            <motion.div
              aria-hidden="true"
              style={{ scaleX: prefersReducedMotion ? 1 : trunk }}
              className="absolute inset-x-0 -top-0.5 h-0.5 origin-left bg-[#0B62D6]"
            />
            <h3 className="text-5xl font-bold text-charcoal sm:text-6xl lg:text-8xl">
              {lead.title}
            </h3>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-[#4A4540] lg:text-xl">
              {lead.description}
            </p>
          </div>

          <div className="relative grid gap-10 lg:col-span-5 lg:gap-0">
            {/* Spine from the first branch down to the second */}
            <motion.div
              aria-hidden="true"
              style={{ scaleY: prefersReducedMotion ? 1 : spine }}
              className="absolute left-0 top-0 hidden h-[calc(50%+2px)] w-0.5 origin-top bg-[#0B62D6] lg:block"
            />
            {followers.map((pillar, index) => (
              <div
                key={pillar.title}
                className="relative border-t-2 border-charcoal/15 pt-6 lg:min-h-56 lg:pb-12 lg:pl-10"
              >
                <motion.div
                  aria-hidden="true"
                  style={{ scaleX: prefersReducedMotion ? 1 : branches[index] }}
                  className="absolute inset-x-0 -top-0.5 h-0.5 origin-left bg-[#0B62D6]"
                />
                <h3 className="text-3xl font-bold text-charcoal lg:text-4xl">
                  {pillar.title}
                </h3>
                <p className="mt-3 max-w-md text-base leading-relaxed text-[#4A4540]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

export default About;
