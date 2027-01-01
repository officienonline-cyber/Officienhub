import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';

/** A pause this long between wheel events means a new scroll gesture. */
const GESTURE_GAP_MS = 140;
/** Least time a step stays on screen. */
const MIN_STEP_MS = 260;
/** A mouse wheel kept turning moves on at this pace. */
const HELD_STEP_MS = 520;
/** Mouse wheels send large, even deltas; trackpad glide fades below this. */
const NOTCH_DELTA = 80;

/**
 * Drives a tall track with a sticky stage inside. One wheel or trackpad gesture
 * moves one step. Touch, keyboard and the scrollbar scroll the track natively
 * and the step follows the position, so nothing can trap the visitor.
 */
export function useStepScroll(trackRef: RefObject<HTMLElement>, count: number) {
  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);

  const goTo = useCallback(
    (next: number, behavior: ScrollBehavior = 'instant') => {
      const track = trackRef.current;
      if (!track) return;
      const top = track.getBoundingClientRect().top + window.scrollY;
      const step = (track.offsetHeight - window.innerHeight) / (count - 1);
      indexRef.current = next;
      setIndex(next);
      window.scrollTo({ top: Math.round(top + next * step), behavior });
    },
    [trackRef, count]
  );

  useEffect(() => {
    let lastWheel = 0;
    let lastStep = 0;
    let lastDelta = 0;

    const handleScroll = () => {
      const track = trackRef.current;
      if (!track) return;
      const range = track.offsetHeight - window.innerHeight;
      const progress = -track.getBoundingClientRect().top / range;
      const next = Math.min(count - 1, Math.max(0, Math.round(progress * (count - 1))));
      if (next !== indexRef.current) {
        indexRef.current = next;
        setIndex(next);
      }
    };

    const handleWheel = (event: WheelEvent) => {
      const track = trackRef.current;
      if (!track || event.ctrlKey || event.defaultPrevented) return;
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      // An open dialog locks the page; leave its scrolling alone.
      if (document.querySelector('[aria-modal="true"]')) return;

      const unit = event.deltaMode === 1 ? 33 : event.deltaMode === 2 ? window.innerHeight : 1;
      const delta = event.deltaY * unit;
      const size = Math.abs(delta);
      const now = performance.now();
      const newGesture = now - lastWheel > GESTURE_GAP_MS;
      const held = size >= NOTCH_DELTA && size >= lastDelta;
      lastWheel = now;
      lastDelta = size;

      const { top, bottom } = track.getBoundingClientRect();
      const overshoot = bottom - window.innerHeight;
      const down = delta > 0;
      const pinned = top <= 1 && overshoot >= -1;

      if (!pinned) {
        // Stop a fast scroll at the first (or last) step instead of flying past.
        if (down && top > 1 && top <= size) {
          event.preventDefault();
          lastStep = now;
          goTo(0);
        } else if (!down && overshoot < -1 && -overshoot <= size) {
          event.preventDefault();
          lastStep = now;
          goTo(count - 1);
        }
        return;
      }

      const sinceStep = now - lastStep;
      const ready = (newGesture && sinceStep > MIN_STEP_MS) || (held && sinceStep > HELD_STEP_MS);
      const next = indexRef.current + (down ? 1 : -1);

      if (!ready) {
        event.preventDefault();
        return;
      }
      // Past either end the page scrolls on as normal.
      if (next < 0 || next >= count) return;
      event.preventDefault();
      lastStep = now;
      goTo(next);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      window.removeEventListener('wheel', handleWheel);
    };
  }, [trackRef, count, goTo]);

  return { index, goTo };
}
