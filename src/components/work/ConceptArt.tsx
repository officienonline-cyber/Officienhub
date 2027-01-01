import { useRef, type JSX, type PointerEvent } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import type { WorkItem } from '../../content';

const INK = '#F5F5F0';

function Gem() {
  // A faceted stone: the jewellery reel opens on a macro of one piece.
  return (
    <g strokeLinejoin="round" strokeWidth="1.5" stroke={INK}>
      <path d="M200 70 310 70 360 140 255 320 150 140Z" fill="#2B331F" />
      <path d="M200 70 225 140 255 70 285 140 310 70" fill="#A3E635" fillOpacity=".9" />
      <path d="M150 140 225 140 255 320Z" fill="#56702B" />
      <path d="M225 140 285 140 255 320Z" fill="#A3E635" />
      <path d="M285 140 360 140 255 320Z" fill="#7FB22D" />
      <path d="M150 140 200 70 225 140Z" fill="#F5F5F0" />
      <path d="M360 140 310 70 285 140Z" fill="#3E5124" />
    </g>
  );
}

function Interview() {
  // One recorded interview cut into three clips.
  return (
    <g>
      <rect x="60" y="70" width="390" height="90" rx="8" fill="#2A322A" />
      <path
        d={Array.from({ length: 36 }, (_, i) => {
          const h = 12 + Math.abs(Math.sin(i * 1.7) * 26);
          return `M${78 + i * 10} ${115 - h}V${115 + h}`;
        }).join('')}
        stroke={INK}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M185 52V178M325 52V178" stroke="#A3E635" strokeWidth="2" />
      {[60, 200, 340].map((x, i) => (
        <g key={x}>
          <rect x={x} y={205 + i * 14} width="110" height="150" rx="8" fill={i === 1 ? '#A3E635' : INK} />
          <circle cx={x + 55} cy={258 + i * 14} r="20" fill="#151815" />
          <path
            d={`M${x + 20} ${318 + i * 14}a35 30 0 0 1 70 0Z`}
            fill="#151815"
          />
        </g>
      ))}
    </g>
  );
}

function Slides() {
  // A carousel, fanned out so each slide shows its job.
  return (
    <g>
      {[3, 2, 1, 0].map((i) => (
        <g key={i} transform={`translate(${90 + i * 62} ${150 - i * 26})`}>
          <rect width="170" height="200" rx="8" fill={['#F5F5F0', '#A3E635', '#56702B', '#2A322A'][i]} stroke="#151815" strokeWidth="2" />
          {i === 0 && (
            <g fill="#151815">
              <rect x="20" y="24" width="120" height="16" />
              <rect x="20" y="48" width="84" height="16" />
              <circle cx="46" cy="140" r="26" />
              <rect x="86" y="122" width="62" height="7" />
              <rect x="86" y="138" width="46" height="7" />
            </g>
          )}
        </g>
      ))}
    </g>
  );
}

function Hooks() {
  // Three openings feeding one product demonstration.
  return (
    <g>
      {[70, 165, 260].map((y, i) => (
        <g key={y}>
          <path d={`M150 ${y + 35}C230 ${y + 35} 230 200 300 200`} fill="none" stroke={i === 1 ? '#A3E635' : '#777F77'} strokeWidth="2.5" />
          <rect x="60" y={y} width="95" height="70" rx="8" fill={i === 1 ? '#A3E635' : INK} />
          <path d={`M98 ${y + 22}l22 13-22 13Z`} fill="#151815" />
        </g>
      ))}
      <rect x="290" y="80" width="150" height="240" rx="12" fill={INK} />
      <path d="M330 170h62v72a12 12 0 0 1-12 12h-38a12 12 0 0 1-12-12Z" fill="#151815" />
      <path d="M392 184h10a14 14 0 0 1 0 38h-10" fill="none" stroke="#151815" strokeWidth="7" />
      <path d="M348 152c-8-12 8-16 0-30M372 152c-8-12 8-16 0-30" fill="none" stroke="#56702B" strokeWidth="5" strokeLinecap="round" />
    </g>
  );
}

const ART: Record<string, () => JSX.Element> = {
  'work-jewellery-reel': Gem,
  'work-founder-reel': Interview,
  'work-d2c-carousel': Slides,
  'work-ugc-product-ad': Hooks,
};

export function ConceptArt({ item }: { item: WorkItem }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [36, -36]);
  const Art = ART[item.id] ?? Slides;

  // The picture leans towards the mouse and a light follows across it.
  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || reduced) return;
    const box = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - box.left) / box.width;
    const py = (event.clientY - box.top) / box.height;
    const { style } = event.currentTarget;
    style.setProperty('--ry', `${(px - 0.5) * 14}deg`);
    style.setProperty('--rx', `${(0.5 - py) * 12}deg`);
    style.setProperty('--sx', `${(0.5 - px) * 26}px`);
    style.setProperty('--sy', `${(0.5 - py) * 20}px`);
    style.setProperty('--mx', `${px * 100}%`);
    style.setProperty('--my', `${py * 100}%`);
  };
  const handleLeave = (event: PointerEvent<HTMLDivElement>) => {
    for (const name of ['--rx', '--ry', '--sx', '--sy']) {
      event.currentTarget.style.removeProperty(name);
    }
  };

  return (
    <div
      ref={ref}
      aria-hidden="true"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="[perspective:900px]"
    >
      <motion.div
        initial={reduced ? false : { clipPath: 'inset(22% 14% 22% 14% round 48px)' }}
        whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 20px)' }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className="relative aspect-[5/4] overflow-hidden rounded-[20px] transition-transform duration-300 ease-out [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] group-active:scale-[0.98]"
          style={{ background: item.posterGradient }}
        >
          <motion.svg
            viewBox="0 0 510 400"
            style={reduced ? undefined : { y }}
            className="absolute inset-0 h-full w-full"
          >
            <g className="origin-center transition-transform duration-500 ease-out [transform:translate(var(--sx,0px),var(--sy,0px))] group-hover:scale-[1.08] motion-reduce:transition-none motion-reduce:group-hover:scale-100">
              <Art />
            </g>
          </motion.svg>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_var(--mx,50%)_var(--my,50%),rgb(255_255_255/0.38),transparent_45%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>
      </motion.div>
    </div>
  );
}
