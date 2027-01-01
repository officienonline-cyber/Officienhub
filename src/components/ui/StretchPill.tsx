import { useLayoutEffect, useRef, useState } from 'react';
import { cn } from '../../lib/cn';

export interface StretchPillProps {
  /** data-pill value of the sibling to sit behind; null hides the pill. */
  target: string | null;
  className?: string;
}

interface Edges {
  left: number;
  right: number;
  forward: boolean;
}

/**
 * Background that slides between sibling buttons like elastic: the front edge
 * leaves first, the back edge follows, so the pill stretches across the gap.
 * The parent must be positioned and its buttons carry data-pill.
 */
export function StretchPill({ target, className }: StretchPillProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [edges, setEdges] = useState<Edges | null>(null);
  const previous = useRef<{ target: string; left: number } | null>(null);

  useLayoutEffect(() => {
    const pill = ref.current;
    const parent = pill?.parentElement;
    if (!pill || !parent || target === null) return;

    const measure = () => {
      const item = parent.querySelector<HTMLElement>(`[data-pill="${target}"]`);
      if (!item || !parent.clientWidth) return;
      const left = item.offsetLeft;
      const before = previous.current;
      setEdges({
        left,
        right: parent.clientWidth - left - item.offsetWidth,
        forward: !before || left >= before.left,
      });
      if (
        before &&
        before.target !== target &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        // Thinner while it is long, like something being pulled.
        pill.animate(
          [{ scale: '1 1' }, { scale: '1 0.72', offset: 0.4 }, { scale: '1 1.06', offset: 0.8 }, { scale: '1 1' }],
          { duration: 520, easing: 'ease-out' }
        );
      }
      previous.current = { target, left };
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(parent);
    return () => observer.disconnect();
  }, [target]);

  const front = '240ms cubic-bezier(0.22,1,0.36,1)';
  const back = '380ms cubic-bezier(0.5,0,0.15,1) 110ms';

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-y-0 rounded-full motion-reduce:!transition-none',
        className
      )}
      style={{
        left: edges?.left ?? 0,
        right: edges?.right ?? 0,
        opacity: edges && target !== null ? 1 : 0,
        transition: edges
          ? `left ${edges.forward ? back : front}, right ${edges.forward ? front : back}, opacity 200ms`
          : 'none',
      }}
    />
  );
}
