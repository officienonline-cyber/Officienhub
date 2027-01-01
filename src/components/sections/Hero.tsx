import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { heroContent } from '../../content';
import { HeroScene } from '../motion/HeroScene';
import { Button, Container } from '../ui';

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const textY = useTransform(scrollYProgress, [0, 1], [0, 90]);

  const [primaryLine, ...rest] = heroContent.headline.split('. ');
  const accentLine = rest.join('. ');

  // Movement only: the copy is readable from the first painted frame.
  const rise = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { y: 28 },
          animate: { y: 0 },
          transition: { duration: 0.8, delay, ease: EASE },
        };

  return (
    <section
      id="hero"
      data-surface="light"
      ref={sectionRef}
      className="relative flex min-h-[max(44rem,calc(100svh-4.5rem))] touch-pan-y scroll-mt-20 overflow-hidden bg-[linear-gradient(155deg,#BFDCFF_0%,#E3F0FF_48%,#FFE6DA_100%)] lg:min-h-[max(34rem,calc(100svh-4.5rem))] lg:items-center"
    >
      <HeroScene areaRef={sectionRef} textRef={textRef} progress={scrollYProgress} />

      <Container className="relative z-10 pt-8 sm:pt-14 lg:pt-0 lg:pb-10">
        <motion.div style={prefersReducedMotion ? undefined : { y: textY }}>
          <div ref={textRef} className="max-w-[39rem] lg:max-w-[35rem] xl:max-w-[40rem]">
            <motion.h1
              {...rise(0)}
              className="font-display text-balance text-[clamp(2.5rem,1.6rem+3.6vw,5rem)] font-bold leading-[1.02] text-charcoal"
            >
              {accentLine ? `${primaryLine}.` : primaryLine}
              {accentLine && <span className="text-[#0B5FD0]"> {accentLine}</span>}
            </motion.h1>

            <motion.p
              {...rise(0.06)}
              className="mt-5 max-w-[34rem] text-base leading-relaxed text-charcoal/80 sm:text-lg lg:mt-7"
            >
              {heroContent.subheadline}
            </motion.p>

            <motion.div
              {...rise(0.12)}
              className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center lg:mt-9"
            >
              <Button
                href="#contact"
                size="lg"
                showArrow
                className="w-full shadow-none hover:shadow-none sm:w-auto"
              >
                {heroContent.primaryCta}
              </Button>
              <Button
                href="#work"
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
              >
                {heroContent.secondaryCta}
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

export default Hero;
