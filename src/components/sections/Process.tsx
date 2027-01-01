import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { processHeading, processSteps, type ProcessStep } from '../../content';
import { ProcessStage, ProcessStill } from '../motion/ProcessVisual';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { Container, Section, SectionHeading } from '../ui';

const STEP_COUNT = processSteps.length;
/** Steps that are not current stay above 4.5:1 on charcoal. */
const RESTING = 0.55;
const FADE = 0.05;

function PinnedStep({
  step,
  index,
  progress,
}: {
  step: ProcessStep;
  index: number;
  progress: MotionValue<number>;
}) {
  const start = index / STEP_COUNT;
  const end = (index + 1) / STEP_COUNT;
  const opacity = useTransform(progress, (value) => {
    const arriving = index === 0 ? 1 : (value - start + FADE) / FADE;
    const leaving = index === STEP_COUNT - 1 ? 1 : (end - value) / FADE;
    const amount = Math.min(1, Math.max(0, Math.min(arriving, leaving)));
    return RESTING + (1 - RESTING) * amount;
  });
  const nodeScale = useTransform(
    progress,
    [start - 0.02, start + 0.02],
    index === 0 ? [1, 1] : [0, 1]
  );

  return (
    <li className="relative flex-1 pl-12">
      <span aria-hidden="true" className="absolute -left-[7px] top-2 h-4 w-4 bg-[#33496B]">
        <motion.span style={{ scale: nodeScale }} className="block h-full w-full bg-lime" />
      </span>
      <motion.div style={{ opacity }}>
        <h3 className="text-3xl font-bold text-offwhite [@media(max-height:720px)]:text-2xl">{step.title}</h3>
        <p className="mt-2 max-w-md text-base leading-relaxed text-offwhite [@media(max-height:720px)]:mt-1 [@media(max-height:720px)]:max-w-lg [@media(max-height:720px)]:text-sm">
          {step.description}
        </p>
      </motion.div>
    </li>
  );
}

function PinnedProcess() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });

  return (
    <div ref={ref} className="relative h-[280vh]">
      <div className="sticky top-0 flex h-screen items-center">
        <Container className="grid grid-cols-12 items-center gap-12">
          <div className="relative col-span-6 h-[min(74vh,40rem)] [@media(max-height:720px)]:h-[80vh]">
            <div aria-hidden="true" className="absolute left-0 top-2 h-full w-0.5 bg-white/15">
              <motion.div
                style={{ scaleY: scrollYProgress }}
                className="h-full w-full origin-top bg-lime"
              />
            </div>
            <ol className="flex h-full flex-col">
              {processSteps.map((step, index) => (
                <PinnedStep
                  key={step.title}
                  step={step}
                  index={index}
                  progress={scrollYProgress}
                />
              ))}
            </ol>
          </div>
          <div className="col-span-6 flex justify-end">
            <div className="aspect-square w-full max-w-[min(68vh,36rem)]">
              <ProcessStage progress={scrollYProgress} />
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}

function ListedProcess() {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.7', 'end 0.7'],
  });

  return (
    <Container className="mt-14">
      <div ref={ref} className="relative">
        <div aria-hidden="true" className="absolute left-0 top-0 h-full w-0.5 bg-white/15">
          <motion.div
            style={{ scaleY: prefersReducedMotion ? 1 : scrollYProgress }}
            className="h-full w-full origin-top bg-lime"
          />
        </div>
        <ol className="space-y-14">
          {processSteps.map((step, index) => (
            <li
              key={step.title}
              className="grid gap-6 pl-7 sm:grid-cols-[9rem_1fr] sm:items-center sm:gap-10 sm:pl-10"
            >
              <ProcessStill step={index} className="h-28 w-28 sm:h-36 sm:w-36" />
              <div>
                <h3 className="text-2xl font-bold text-offwhite sm:text-3xl">{step.title}</h3>
                <p className="mt-2 max-w-xl text-base leading-relaxed text-[#B4C3DA]">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Container>
  );
}

export function Process() {
  const prefersReducedMotion = useReducedMotion();
  const hasRoom = useMediaQuery('(min-width: 1024px) and (min-height: 540px)');
  const pinned = hasRoom && !prefersReducedMotion;

  return (
    <Section id="process" tone="navy" after="peach" className={pinned ? 'lg:pb-0' : undefined}>
      <Container>
        <SectionHeading
          title={processHeading.title}
          description={processHeading.description}
        />
      </Container>
      {pinned ? <PinnedProcess /> : <ListedProcess />}
    </Section>
  );
}

export default Process;
