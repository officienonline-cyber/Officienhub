import { useEffect, useRef, useState, type RefObject } from 'react';
import { useReducedMotion, type MotionValue } from 'framer-motion';
import { LOGO_PATHS, LOGO_VIEWBOX } from '../ui/logoShape';

interface HeroSceneProps {
  /** Element that receives pointer movement (the whole hero). */
  areaRef: RefObject<HTMLElement>;
  textRef: RefObject<HTMLElement>;
  progress: MotionValue<number>;
}

export function HeroScene({ areaRef, textRef, progress }: HeroSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const area = areaRef.current;
    if (!canvas || !area) return;

    let cancelled = false;
    let cleanUp = () => {};

    // The 3D library loads after the copy, so it never delays the first paint.
    import('./logoScene')
      .then(({ createLogoScene }) => {
        if (cancelled) return;
        const scene = createLogoScene(canvas, {
          getProgress: () => progress.get(),
          getTextElement: () => textRef.current,
          still: Boolean(prefersReducedMotion),
        });
        if (!scene) {
          setFailed(true);
          return;
        }

        let onScreen = true;
        const updateRunning = () => scene.setRunning(onScreen && !document.hidden);
        const intersection = new IntersectionObserver(([entry]) => {
          onScreen = entry.isIntersecting;
          updateRunning();
        });
        intersection.observe(canvas);

        // Fonts loading can change the copy's size, so watch both boxes.
        const resizeObserver = new ResizeObserver(() => scene.resize());
        resizeObserver.observe(canvas);
        if (textRef.current) resizeObserver.observe(textRef.current);

        const controller = new AbortController();
        const { signal } = controller;
        const at = (event: PointerEvent) => {
          const bounds = canvas.getBoundingClientRect();
          return [event.clientX - bounds.left, event.clientY - bounds.top] as const;
        };
        const release = () => {
          scene.pointerUp();
          area.style.cursor = '';
        };
        area.addEventListener('pointermove', (event) => scene.pointerMove(...at(event)), {
          passive: true,
          signal,
        });
        area.addEventListener(
          'pointerdown',
          (event) => {
            if (event.button !== 0 || (event.target as Element).closest('a, button')) return;
            if (!scene.pointerDown(...at(event))) return;
            // Keep a drag from selecting the headline.
            if (event.pointerType === 'mouse') event.preventDefault();
            area.style.cursor = 'grabbing';
          },
          { signal }
        );
        window.addEventListener(
          'pointerup',
          (event) => {
            release();
            if (event.pointerType !== 'mouse') scene.pointerLeave();
          },
          { signal }
        );
        area.addEventListener('pointerleave', () => { scene.pointerLeave(); release(); }, { signal });
        area.addEventListener('pointercancel', () => { scene.pointerLeave(); release(); }, { signal });
        document.addEventListener('visibilitychange', updateRunning, { signal });
        updateRunning();

        cleanUp = () => {
          controller.abort();
          intersection.disconnect();
          resizeObserver.disconnect();
          scene.destroy();
        };
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
      cleanUp();
    };
  }, [areaRef, textRef, progress, prefersReducedMotion]);

  // Without WebGL the flat mark stands in the same place.
  if (failed) {
    return (
      <svg
        viewBox={`0 0 ${LOGO_VIEWBOX.width} ${LOGO_VIEWBOX.height}`}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-1/2 w-[60%] max-w-[16rem] -translate-x-1/2 lg:bottom-auto lg:left-auto lg:right-[6%] lg:top-1/2 lg:w-[38%] lg:max-w-[32rem] lg:-translate-y-1/2 lg:translate-x-0"
      >
        <path d={LOGO_PATHS.o} fill="#0B2A55" />
        <path d={LOGO_PATHS.door} fill="#1083F0" />
        <path d={LOGO_PATHS.h} fill="#0B2A55" />
      </svg>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
