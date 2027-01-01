import { useEffect, useRef, useState } from 'react';
import { useAnimate, useInView, useReducedMotion } from 'framer-motion';
import { Container } from '../ui';

interface IndustryBandProps {
  items: string[];
}

const SECONDS_PER_ITEM = 7;

/** A slow continuous line of names, joined by short lengths of the lime signal. */
export function IndustryBand({ items }: IndustryBandProps) {
  const prefersReducedMotion = useReducedMotion();
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const viewportRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<ReturnType<typeof animate> | null>(null);
  const inView = useInView(viewportRef, { margin: '100px' });
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const controls = animate(
      scope.current,
      { x: ['0%', '-50%'] },
      { duration: items.length * SECONDS_PER_ITEM, ease: 'linear', repeat: Infinity }
    );
    controlsRef.current = controls;
    return () => controls.stop();
  }, [animate, scope, items.length, prefersReducedMotion]);

  const playing = inView && !hovered;
  useEffect(() => {
    if (playing) controlsRef.current?.play();
    else controlsRef.current?.pause();
  }, [playing, prefersReducedMotion]);

  if (prefersReducedMotion) {
    return (
      <Container>
        <ul className="flex flex-wrap gap-x-8 gap-y-3 font-display text-2xl font-semibold text-charcoal sm:text-4xl">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Container>
    );
  }

  const renderList = (copy: boolean) => (
    <ul aria-hidden={copy || undefined} className="flex shrink-0 items-center">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-center whitespace-nowrap font-display text-4xl font-semibold tracking-tight text-charcoal sm:text-6xl lg:text-7xl"
        >
          {item}
          <span aria-hidden="true" className="mx-6 h-1 w-12 bg-charcoal sm:mx-9 sm:w-20" />
        </li>
      ))}
    </ul>
  );

  return (
    <div>
      <div
        ref={viewportRef}
        onPointerEnter={(event) => event.pointerType === 'mouse' && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        className="overflow-hidden py-2"
      >
        <div ref={scope} className="flex w-max">
          {renderList(false)}
          {renderList(true)}
        </div>
      </div>
    </div>
  );
}
