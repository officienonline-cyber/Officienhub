import { Fragment, useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';

interface BrighteningTextProps {
  text: string;
  className?: string;
}

/** Charcoal on peach and off-white on charcoal both stay above 4.5:1 here. */
const DIM = 0.66;

interface WordProps {
  progress: MotionValue<number>;
  range: [number, number];
  children: string;
}

function Word({ progress, range, children }: WordProps) {
  const opacity = useTransform(progress, range, [DIM, 1]);
  return <motion.span style={{ opacity }}>{children}</motion.span>;
}

/** A paragraph whose words reach full brightness in reading order on scroll. */
export function BrighteningText({ text, className }: BrighteningTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'end 0.5'],
  });
  const words = text.split(' ');

  return (
    <p ref={ref} className={className}>
      {prefersReducedMotion
        ? text
        : words.map((word, index) => (
            <Fragment key={index}>
              <Word
                progress={scrollYProgress}
                range={[index / (words.length + 3), (index + 4) / (words.length + 3)]}
              >
                {word}
              </Word>{' '}
            </Fragment>
          ))}
    </p>
  );
}
