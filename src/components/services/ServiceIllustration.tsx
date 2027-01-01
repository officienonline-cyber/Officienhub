import { useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { useInView } from 'framer-motion';
import { cn } from '../../lib/cn';
import './illustrations.css';

const LIME = '#A3E635';
const WHITE = '#F5F5F0';
const INK = '#151815';
const SHAPE = '#2B322B';
const EDGE = '#465046';
const SOFT = '#7F897F';

type Motion =
  | 'fade'
  | 'pop'
  | 'rise'
  | 'grow'
  | 'talk'
  | 'move'
  | 'arrive'
  | 'trip'
  | 'drop';

interface PartProps {
  m: Motion;
  /** Delay, in seconds. */
  t: number;
  /** Duration, in seconds. */
  d?: number;
  x?: number;
  y?: number;
  className?: string;
  children: ReactNode;
}

/** One animated part of a drawing. */
function Part({ m, t, d = 0.5, x = 0, y = 0, className, children }: PartProps) {
  const style = {
    '--n': `sv-${m}`,
    '--t': `${t}s`,
    '--d': `${d}s`,
    '--x': `${x}px`,
    '--y': `${y}px`,
  } as CSSProperties;

  return (
    <g
      className={cn(
        'sv-a',
        m === 'grow' && 'sv-origin-left',
        (m === 'trip' || m === 'drop') && 'sv-transient',
        className
      )}
      style={style}
    >
      {children}
    </g>
  );
}

function Bar({ x, y, w, h = 7, fill = SOFT }: { x: number; y: number; w: number; h?: number; fill?: string }) {
  return <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} />;
}

function Tick({ x, y, stroke = INK }: { x: number; y: number; stroke?: string }) {
  return (
    <path
      d={`M${x - 6} ${y}l4.5 4.5 8-9`}
      fill="none"
      stroke={stroke}
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

/** A message comes in, becomes a record, and a reply goes out. */
function AutomationArt() {
  const rows = [0, 1, 2, 3];
  return (
    <>
      <path d="M252 88H322M252 196H322" stroke={EDGE} strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" />

      <rect x="330" y="40" width="210" height="200" rx="14" fill={SHAPE} />
      <path d="M330 78H540" stroke={EDGE} strokeWidth="2" />
      <Bar x={348} y={56} w={54} />
      <Bar x={440} y={56} w={34} />
      {rows.map((r) => (
        <g key={r}>
          <circle cx="356" cy={98 + r * 37} r="7" fill={EDGE} />
          <Bar x={374} y={94 + r * 37} w={[62, 48, 70, 54][r]} fill={EDGE} />
          <Bar x={462} y={94 + r * 37} w={[44, 56, 36, 50][r]} fill={EDGE} />
        </g>
      ))}

      <Part m="rise" t={0.1}>
        <path d="M118 56H238a14 14 0 0 1 14 14v38a14 14 0 0 1-14 14H128l-20 15V70a14 14 0 0 1 10-14z" fill={WHITE} />
        <Bar x={128} y={76} w={96} fill={INK} />
        <Bar x={128} y={95} w={62} fill={SOFT} />
      </Part>

      <Part m="trip" t={0.7} d={0.8} x={78}>
        <circle cx="252" cy="88" r="8" fill={LIME} />
      </Part>

      <Part m="grow" t={1.4} d={0.55}>
        <rect x="338" y="118" width="194" height="33" rx="8" fill={LIME} />
      </Part>
      <Part m="fade" t={1.75}>
        <circle cx="356" cy="135" r="7" fill={INK} />
        <Bar x={374} y={131} w={48} fill={INK} />
        <Bar x={462} y={131} w={56} fill={INK} />
      </Part>

      <Part m="trip" t={2.1} d={0.8} x={-78}>
        <circle cx="330" cy="196" r="8" fill={LIME} />
      </Part>
      <Part m="rise" t={2.8}>
        <path d="M122 166H238a14 14 0 0 1 14 14v51l-20-15H122a14 14 0 0 1-14-14v-22a14 14 0 0 1 14-14z" fill={LIME} />
        <Bar x={126} y={187} w={76} fill={INK} />
        <Tick x={228} y={191} />
      </Part>
    </>
  );
}

/** A question is answered by the agent, the next one goes to a person. */
function AgentsArt() {
  return (
    <>
      <path d="M456 112V172" stroke={EDGE} strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" />

      <rect x="414" y="32" width="84" height="76" rx="22" fill={SHAPE} />
      <path d="M456 32V20" stroke={SHAPE} strokeWidth="5" strokeLinecap="round" />
      <circle cx="456" cy="17" r="6" fill={LIME} />
      <rect x="434" y="58" width="12" height="18" rx="6" fill={LIME} />
      <rect x="466" y="58" width="12" height="18" rx="6" fill={LIME} />

      <circle cx="456" cy="216" r="42" fill={SHAPE} />
      <circle cx="456" cy="204" r="14" fill={WHITE} />
      <path d="M430 241a26 22 0 0 1 52 0z" fill={WHITE} />
      <Part m="pop" t={3.1}>
        <circle cx="456" cy="216" r="46" fill="none" stroke={LIME} strokeWidth="4" />
      </Part>

      <Part m="rise" t={0.1}>
        <rect x="104" y="30" width="190" height="48" rx="14" fill={WHITE} />
        <Bar x={122} y={50} w={116} fill={INK} />
        <text x="262" y="63" fontSize="24" fontWeight="700" fill={INK} fontFamily="Space Grotesk, sans-serif">?</text>
      </Part>
      <Part m="arrive" t={0.9} d={0.6} x={90} y={-20}>
        <rect x="160" y="90" width="210" height="48" rx="14" fill={LIME} />
        <Bar x={178} y={110} w={134} fill={INK} />
        <Tick x={345} y={114} />
      </Part>

      <Part m="rise" t={1.8}>
        <rect x="104" y="150" width="216" height="62" rx="14" fill={WHITE} />
        <Bar x={122} y={167} w={150} fill={INK} />
        <Bar x={122} y={186} w={96} fill={SOFT} />
        <text x="288" y="190" fontSize="24" fontWeight="700" fill={INK} fontFamily="Space Grotesk, sans-serif">?</text>
      </Part>
      <Part m="trip" t={2.4} d={0.8} y={66}>
        <rect x="442" y="106" width="28" height="20" rx="7" fill={WHITE} />
      </Part>
      <Part m="arrive" t={3.3} x={50}>
        <rect x="300" y="222" width="92" height="36" rx="14" fill={SHAPE} />
        {[326, 346, 366].map((cx) => (
          <circle key={cx} cx={cx} cy="240" r="4.5" fill={WHITE} />
        ))}
      </Part>
    </>
  );
}

/** Lines of a script turn into a captioned vertical video. */
function ContentArt() {
  return (
    <>
      <rect x="108" y="34" width="176" height="212" rx="12" fill={WHITE} />
      <Bar x={128} y={56} w={84} h={10} fill={INK} />
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <Part m="grow" t={0.3 + r * 0.9} d={0.5}>
            <rect x="120" y={84 + r * 52} width="152" height="42" rx="8" fill={LIME} />
          </Part>
          <Bar x={130} y={94 + r * 52} w={126} fill={INK} />
          <Bar x={130} y={109 + r * 52} w={[84, 104, 70][r]} fill="#5B645B" />
          <Part m="trip" t={0.6 + r * 0.9} d={0.6} x={98}>
            <circle cx="284" cy={105 + r * 52} r="7" fill={LIME} />
          </Part>
        </g>
      ))}
      <path d="M298 140H372" stroke={EDGE} strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" />

      <rect x="388" y="16" width="140" height="248" rx="22" fill={SHAPE} />
      <rect x="396" y="24" width="124" height="232" rx="15" fill="#3A443A" />
      <Part m="pop" t={1}>
        <circle cx="458" cy="92" r="27" fill={WHITE} />
      </Part>
      <Part m="rise" t={1.9}>
        <path d="M414 186a44 54 0 0 1 88 0z" fill={WHITE} />
      </Part>
      <Part m="pop" t={2.8}>
        <rect x="410" y="194" width="96" height="26" rx="6" fill={LIME} />
        <Bar x={420} y={203} w={42} fill={INK} />
        <Bar x={468} y={203} w={28} fill={INK} />
      </Part>
      <rect x="410" y="236" width="96" height="5" rx="2.5" fill={SOFT} />
      <Part m="grow" t={0.9} d={2.6}>
        <rect x="410" y="236" width="96" height="5" rx="2.5" fill={WHITE} />
      </Part>
    </>
  );
}

/** Three ads start with an equal budget, then it moves to the one that works. */
function MarketingArt() {
  const cards = [104, 256, 408];
  const moved = [
    { cx: 274, cy: 226, fromX: -152, fromY: -28 },
    { cx: 306, cy: 226, fromX: -152, fromY: -28 },
    { cx: 334, cy: 226, fromX: 118, fromY: -28 },
    { cx: 366, cy: 226, fromX: 118, fromY: -28 },
  ];
  return (
    <>
      {cards.map((x, i) => (
        <rect key={x} x={x} y="30" width="128" height="128" rx="14" fill={i === 1 ? WHITE : SHAPE} />
      ))}
      <circle cx="168" cy="78" r="24" fill={SOFT} />
      <Bar x={128} y={122} w={80} fill={SOFT} />
      <Bar x={128} y={137} w={50} fill={EDGE} />

      <path d="M276 104l28-44 24 32 14-16 24 28z" fill={INK} />
      <Bar x={280} y={122} w={80} fill={INK} />
      <Bar x={280} y={137} w={50} fill={SOFT} />

      <rect x="436" y="54" width="32" height="48" rx="6" fill={SOFT} />
      <rect x="476" y="54" width="32" height="48" rx="6" fill={EDGE} />
      <Bar x={432} y={122} w={80} fill={SOFT} />
      <Bar x={432} y={137} w={50} fill={EDGE} />

      <Part m="pop" t={1.1}>
        <rect x="250" y="24" width="140" height="140" rx="19" fill="none" stroke={LIME} strokeWidth="5" />
      </Part>

      {[168, 288, 320, 352, 472].map((cx) => (
        <circle key={cx} cx={cx} cy="198" r="12" fill={LIME} />
      ))}
      {moved.map((c, i) => (
        <Part key={c.cx} m="move" t={1.6 + i * 0.18} d={0.9} x={c.fromX} y={c.fromY}>
          <circle cx={c.cx} cy={c.cy} r="12" fill={LIME} />
        </Part>
      ))}
    </>
  );
}

/** The slow parts are cut, the edit closes up, and one moment becomes a Short. */
function YouTubeArt() {
  const clip = (x: number, w: number, fill: string, key: string) => (
    <g key={key}>
      <rect x={x + 2} y="186" width={w - 4} height="56" rx="8" fill={fill} />
      {Array.from({ length: Math.floor((w - 20) / 12) }, (_, i) => (
        <rect
          key={i}
          x={x + 14 + i * 12}
          y={214 - [7, 13, 9, 17, 11][i % 5]}
          width="4"
          height={[14, 26, 18, 34, 22][i % 5]}
          rx="2"
          fill={INK}
          opacity="0.55"
        />
      ))}
    </g>
  );
  return (
    <>
      <rect x="104" y="24" width="236" height="134" rx="12" fill={SHAPE} />
      <circle cx="222" cy="91" r="26" fill={WHITE} />
      <path d="M215 79v24l20-12z" fill={INK} />
      <rect x="120" y="140" width="204" height="5" rx="2.5" fill={EDGE} />
      <Part m="grow" t={0.2} d={2.4}>
        <rect x="120" y="140" width="204" height="5" rx="2.5" fill={LIME} />
      </Part>

      <rect x="98" y="178" width="444" height="72" rx="12" fill="#1C201C" />
      {clip(104, 104, WHITE, 'a')}
      <Part m="drop" t={0.8} d={0.45}>
        {clip(208, 50, SOFT, 'cut-a')}
      </Part>
      <Part m="move" t={1.15} d={0.6} x={50}>
        {clip(208, 124, LIME, 'b')}
      </Part>
      <Part m="drop" t={1.7} d={0.45}>
        {clip(382, 44, SOFT, 'cut-b')}
      </Part>
      {/* Base position is fully closed up; it opens by both cuts and closes once. */}
      <Part m="move" t={2.05} d={0.6} x={94}>
        {clip(332, 116, WHITE, 'c')}
      </Part>

      <Part m="move" t={0.2} d={2.4} x={-330}>
        <rect x="446" y="172" width="4" height="84" rx="2" fill={WHITE} />
        <path d="M438 168h20v8l-10 9-10-9z" fill={WHITE} />
      </Part>

      <Part m="arrive" t={2.8} d={0.7} x={-180} y={120}>
        <rect x="420" y="20" width="80" height="142" rx="13" fill={LIME} />
        <circle cx="460" cy="84" r="17" fill={INK} />
        <path d="M455.5 76v16l13-8z" fill={LIME} />
        <Bar x={434} y={132} w={52} fill={INK} />
      </Part>
    </>
  );
}

/** One recorded interview becomes a written post, a video and a carousel. */
function FounderArt() {
  const wave = [18, 34, 54, 30, 62, 42, 24, 48, 20];
  return (
    <>
      <circle cx="166" cy="140" r="62" fill={SHAPE} />
      <circle cx="166" cy="120" r="23" fill={WHITE} />
      <path d="M125 183a41 36 0 0 1 82 0a62 62 0 0 1-82 0z" fill={WHITE} />

      {wave.map((h, i) => (
        <Part key={i} m="talk" t={0.1 + i * 0.07} d={1.5}>
          <rect x={242 + i * 11} y={140 - h / 2} width="5" height={h} rx="2.5" fill={LIME} />
        </Part>
      ))}

      <Part m="arrive" t={1.3} d={0.75} x={-130} y={70}>
        <rect x="362" y="22" width="178" height="84" rx="12" fill={WHITE} />
        <circle cx="384" cy="44" r="9" fill={INK} />
        <Bar x={400} y={40} w={58} fill={INK} />
        <Bar x={376} y={65} w={146} fill={SOFT} />
        <Bar x={376} y={82} w={104} fill={SOFT} />
      </Part>
      <Part m="arrive" t={1.65} d={0.75} x={-120} y={-40}>
        <rect x="362" y="118" width="76" height="138" rx="12" fill={LIME} />
        <circle cx="400" cy="172" r="15" fill={INK} />
        <path d="M377 222a23 24 0 0 1 46 0z" fill={INK} />
        <Bar x={376} y={234} w={48} fill={INK} />
      </Part>
      <Part m="arrive" t={2} d={0.75} x={-190} y={-40}>
        <rect x="466" y="118" width="74" height="92" rx="10" fill={EDGE} />
        <rect x="450" y="126" width="78" height="96" rx="10" fill={WHITE} />
        <Bar x={462} y={144} w={54} h={10} fill={INK} />
        <Bar x={462} y={164} w={38} h={10} fill={INK} />
        <path d="M462 200h42m-8-7l8 7-8 7" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </Part>
      {[472, 488, 504].map((cx, i) => (
        <circle key={cx} cx={cx} cy="242" r="4" fill={i === 0 ? LIME : EDGE} />
      ))}
    </>
  );
}

/** A month fills with planned posts in a steady rhythm. */
function SocialArt() {
  const cols = [0, 1, 2, 3, 4, 5, 6];
  const rows = [0, 1, 2, 3];
  const kinds = ['image', 'video', 'text'] as const;
  const posts = rows.flatMap((r) => [0, 2, 4].map((c) => ({ r, c })));
  const px = (c: number) => 102 + c * 63;
  const py = (r: number) => 42 + r * 55;

  return (
    <>
      {cols.map((c) => (
        <Bar key={c} x={px(c) + 16} y={24} w={26} h={6} fill={SOFT} />
      ))}
      {rows.flatMap((r) =>
        cols.map((c) => (
          <rect key={`${r}-${c}`} x={px(c)} y={py(r)} width="58" height="50" rx="9" fill={SHAPE} />
        ))
      )}
      {posts.map(({ r, c }, i) => {
        const kind = kinds[i % 3];
        const x = px(c);
        const y = py(r);
        return (
          <Part key={`${r}-${c}`} m="arrive" t={0.2 + i * 0.2} d={0.55} y={-30}>
            <rect x={x} y={y} width="58" height="50" rx="9" fill={kind === 'video' ? LIME : WHITE} />
            {kind === 'image' && (
              <path d={`M${x + 11} ${y + 38}l12-18 9 11 6-7 10 14z`} fill={INK} />
            )}
            {kind === 'video' && <path d={`M${x + 22} ${y + 14}v22l18-11z`} fill={INK} />}
            {kind === 'text' && (
              <>
                <Bar x={x + 11} y={y + 14} w={36} h={6} fill={INK} />
                <Bar x={x + 11} y={y + 25} w={28} h={6} fill={SOFT} />
              </>
            )}
          </Part>
        );
      })}
    </>
  );
}

const ART: Record<string, () => ReactNode> = {
  'ai-automation': AutomationArt,
  'ai-agents': AgentsArt,
  'content-creation': ContentArt,
  'digital-marketing': MarketingArt,
  youtube: YouTubeArt,
  'founder-branding': FounderArt,
  'social-media': SocialArt,
};

/** Longest drawing, after which hovering may replay it. */
const PLAY_MS = 4000;

export interface ServiceIllustrationProps {
  serviceId: string;
  active: boolean;
  /** Show the whole drawing instead of filling the box. */
  contain?: boolean;
  /** Background colour. */
  tint: string;
  className?: string;
}

/**
 * Plays once when its service is chosen and on screen, then rests on the
 * finished picture. Decorative: the text beside it carries the meaning.
 * Artwork sits in the middle 440 units so narrow screens crop only margin.
 */
export function ServiceIllustration({ serviceId, active, contain = false, tint, className }: ServiceIllustrationProps) {
  const ref = useRef<HTMLDivElement>(null);
  const lastPlayed = useRef(0);
  const [run, setRun] = useState(0);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const Art = ART[serviceId];

  const replay = () => {
    const now = Date.now();
    if (now - lastPlayed.current > PLAY_MS) {
      lastPlayed.current = now;
      setRun((n) => n + 1);
    }
  };

  if (!Art) return null;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn('sv-art overflow-hidden', className)}
      style={{ backgroundColor: tint }}
      data-state={active ? (inView ? 'playing' : 'waiting') : 'idle'}
      onAnimationStart={() => {
        lastPlayed.current = Date.now();
      }}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') replay();
      }}
    >
      <svg
        key={run}
        viewBox="0 0 640 280"
        preserveAspectRatio={contain ? 'xMidYMid meet' : 'xMidYMid slice'}
        className="block h-full w-full transition-[scale] duration-700 ease-out [@media(hover:hover)]:hover:scale-[1.05] motion-reduce:transition-none"
        focusable="false"
      >
        <Art />
      </svg>
    </div>
  );
}
