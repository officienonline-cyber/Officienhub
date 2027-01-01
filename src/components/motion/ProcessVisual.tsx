import { motion, useTransform, type MotionValue } from 'framer-motion';
import {
  LIME_TILES,
  POSES,
  ROUTE_PATH,
  STAGE_SIZE,
  STEP_POSES,
  TILE_COUNT,
  TILE_SIZE,
  type TilePose,
} from './processShapes';

const TILES = Array.from({ length: TILE_COUNT }, (_, index) => index);
const VIEW_BOX = `0 0 ${STAGE_SIZE} ${STAGE_SIZE}`;
const tileClass = (index: number) =>
  LIME_TILES.has(index) ? 'fill-lime' : 'fill-offwhite';

/** Hold each arrangement, then move to the next as its step begins. */
const TIMES = [0.16, 0.29, 0.41, 0.54, 0.66, 0.79, 0.84, 0.97];
const POSE_AT = [0, 1, 1, 2, 2, 3, 3, 4];

function MovingTile({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const track = (key: keyof TilePose) => POSE_AT.map((pose) => POSES[pose][index][key]);
  const x = useTransform(progress, TIMES, track('x'));
  const y = useTransform(progress, TIMES, track('y'));
  const scaleX = useTransform(progress, TIMES, track('scaleX'));
  const scaleY = useTransform(progress, TIMES, track('scaleY'));
  const rotate = useTransform(progress, TIMES, track('rotate'));

  return (
    <motion.rect
      width={TILE_SIZE}
      height={TILE_SIZE}
      style={{ x, y, scaleX, scaleY, rotate }}
      className={tileClass(index)}
    />
  );
}

export function ProcessStage({ progress }: { progress: MotionValue<number> }) {
  const lensX = useTransform(progress, [0, 0.16], [0, 130]);
  const lensY = useTransform(progress, [0, 0.16], [0, 110]);
  const lensOpacity = useTransform(progress, [0.16, 0.22], [1, 0]);
  const routeOpacity = useTransform(progress, [0.26, 0.3, 0.41, 0.45], [0, 1, 1, 0]);

  return (
    <svg viewBox={VIEW_BOX} aria-hidden="true" className="h-full w-full overflow-visible">
      <motion.path
        d={ROUTE_PATH}
        fill="none"
        strokeWidth={4}
        style={{ opacity: routeOpacity }}
        className="stroke-lime"
      />
      {TILES.map((index) => (
        <MovingTile key={index} index={index} progress={progress} />
      ))}
      <motion.circle
        cx={130}
        cy={135}
        r={92}
        fill="none"
        strokeWidth={4}
        style={{ x: lensX, y: lensY, opacity: lensOpacity }}
        className="stroke-lime"
      />
    </svg>
  );
}

/** Still version of one step, used in the vertical list. */
export function ProcessStill({ step, className }: { step: number; className?: string }) {
  return (
    <svg viewBox={VIEW_BOX} aria-hidden="true" className={className}>
      {step === 1 && (
        <path d={ROUTE_PATH} fill="none" strokeWidth={6} className="stroke-lime" />
      )}
      {STEP_POSES[step]?.map((pose, index) => {
        const half = TILE_SIZE / 2;
        return (
          <rect
            key={index}
            x={-half}
            y={-half}
            width={TILE_SIZE}
            height={TILE_SIZE}
            transform={`translate(${pose.x + half} ${pose.y + half}) rotate(${pose.rotate}) scale(${pose.scaleX} ${pose.scaleY})`}
            className={tileClass(index)}
          />
        );
      })}
      {step === 0 && (
        <circle cx={250} cy={240} r={92} fill="none" strokeWidth={6} className="stroke-lime" />
      )}
    </svg>
  );
}
