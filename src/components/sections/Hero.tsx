import { motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  Bot,
  CheckCircle2,
  Clapperboard,
  MessageSquare,
  Play,
  Sparkles,
  Zap,
} from 'lucide-react';
import { heroContent } from '../../content';
import { Badge, Button, Container } from '../ui';

const WORKFLOW_NODES = [
  { id: 'trigger', label: 'Lead Trigger', icon: Zap },
  { id: 'qualify', label: 'AI Qualify', icon: Bot },
  { id: 'crm', label: 'WhatsApp + CRM', icon: MessageSquare },
] as const;

const TELEMETRY_BARS = [38, 54, 48, 72, 66, 88, 94] as const;

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const headlineParts = heroContent.headline.split('. ');
  const headlinePrimary =
    headlineParts.length > 1 ? `${headlineParts[0]}.` : heroContent.headline;
  const headlineAccent =
    headlineParts.length > 1 ? headlineParts.slice(1).join('. ') : null;

  const containerMotion = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
      };

  const visualMotion = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-charcoal pt-14 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28 scroll-mt-20"
    >
      {/* Subtle architectural grid & radial depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 pattern-grid-dark opacity-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[480px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(163,230,53,0.12)_0%,rgba(21,24,21,0)_70%)] blur-2xl"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Editorial copy & CTAs */}
          <motion.div
            {...containerMotion}
            className="flex flex-col items-start lg:col-span-7"
          >
            <Badge
              variant="outline"
              className="mb-6 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em]"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-lime"
              />
              <span>{heroContent.eyebrow}</span>
            </Badge>

            <h1 className="font-display text-[clamp(2.35rem,4.8vw+0.75rem,4.15rem)] font-bold leading-[1.06] tracking-tight text-offwhite">
              {headlinePrimary}
              {headlineAccent && (
                <>
                  {' '}
                  <span className="text-lime">{headlineAccent}</span>
                </>
              )}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {heroContent.subheadline}
            </p>

            <div className="mt-8 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row sm:items-center">
              <Button
                href="#contact"
                variant="primary"
                size="lg"
                showArrow
                className="w-full sm:w-auto"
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
            </div>

            {/* Trust indicators */}
            <ul className="mt-10 flex w-full flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-white/10 pt-6 text-xs font-medium text-muted sm:text-sm">
              {heroContent.trustIndicators.map((indicator) => (
                <li key={indicator} className="flex items-center gap-2">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-lime"
                    aria-hidden="true"
                  />
                  <span className="text-offwhite/90">{indicator}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right column: Bespoke CSS / SVG / Motion system composition */}
          <motion.div
            {...visualMotion}
            aria-hidden="true"
            className="relative lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md rounded-3xl border border-white/10 bg-charcoal-light/90 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:p-5">
              {/* Subtle inner glow */}
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-lime/10 blur-3xl" />

              {/* Top row: 9:16 Reel Preview + Square Creative Card */}
              <div className="grid grid-cols-12 gap-3.5">
                {/* 9:16 Reel Mockup Card */}
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { y: [0, -4, 0] }
                  }
                  transition={
                    prefersReducedMotion
                      ? undefined
                      : { duration: 5, repeat: Infinity, ease: 'easeInOut' }
                  }
                  className="col-span-6 flex flex-col justify-between rounded-2xl border border-white/12 bg-[linear-gradient(155deg,#1C201C_0%,#2A331E_55%,#121512_100%)] p-3.5"
                >
                  <div className="flex items-center justify-between text-[10px] font-medium text-offwhite/80">
                    <span className="rounded-full border border-lime/35 bg-lime/15 px-2 py-0.5 text-lime">
                      9:16 Reel
                    </span>
                    <Clapperboard className="h-3.5 w-3.5 text-muted" />
                  </div>

                  <div className="my-4 flex aspect-[9/11] w-full flex-col items-center justify-center rounded-xl border border-white/10 bg-charcoal-deep/55 p-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-lime/50 bg-lime text-charcoal shadow-[0_0_24px_rgba(163,230,53,0.35)]">
                      <Play className="ml-0.5 h-4 w-4 fill-current" />
                    </div>
                    <div className="mt-3 flex items-end gap-1">
                      {[10, 18, 12, 22, 14, 16, 9].map((height, idx) => (
                        <span
                          key={idx}
                          style={{ height: `${height}px` }}
                          className="w-1 rounded-full bg-lime/70"
                        />
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="h-2 w-4/5 rounded-full bg-offwhite/80" />
                    <div className="h-1.5 w-3/5 rounded-full bg-muted/45" />
                  </div>
                </motion.div>

                {/* Right stack: Square Creative Card + Telemetry */}
                <div className="col-span-6 flex flex-col gap-3.5">
                  {/* Square Creative Card Preview */}
                  <div className="rounded-2xl border border-white/12 bg-charcoal-card p-3.5">
                    <div className="flex items-center justify-between text-[10px] font-medium text-muted">
                      <span>1:1 Creative</span>
                      <Sparkles className="h-3.5 w-3.5 text-lime" />
                    </div>
                    <div className="mt-2.5 flex aspect-square max-h-24 w-full items-center justify-center rounded-xl border border-white/8 bg-[linear-gradient(135deg,#212621_0%,#2E3A23_100%)] p-2.5">
                      <svg
                        viewBox="0 0 120 80"
                        className="h-full w-full"
                        fill="none"
                      >
                        <rect
                          x="8"
                          y="10"
                          width="52"
                          height="60"
                          rx="8"
                          stroke="rgba(245,245,240,0.22)"
                          strokeWidth="1.5"
                        />
                        <rect
                          x="16"
                          y="20"
                          width="36"
                          height="8"
                          rx="4"
                          fill="#A3E635"
                          fillOpacity="0.85"
                        />
                        <rect
                          x="16"
                          y="34"
                          width="28"
                          height="5"
                          rx="2.5"
                          fill="rgba(245,245,240,0.45)"
                        />
                        <rect
                          x="16"
                          y="44"
                          width="34"
                          height="5"
                          rx="2.5"
                          fill="rgba(245,245,240,0.25)"
                        />
                        <circle
                          cx="88"
                          cy="40"
                          r="20"
                          stroke="#A3E635"
                          strokeOpacity="0.45"
                          strokeWidth="1.5"
                          strokeDasharray="4 3"
                        />
                        <circle cx="88" cy="40" r="8" fill="#A3E635" fillOpacity="0.25" />
                      </svg>
                    </div>
                  </div>

                  {/* Mini Telemetry Card */}
                  <div className="flex flex-1 flex-col justify-between rounded-2xl border border-white/12 bg-charcoal-card p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold tracking-tight text-offwhite">
                        Workflow Telemetry
                      </span>
                      <Activity className="h-3.5 w-3.5 text-lime" />
                    </div>

                    <div className="my-2.5 flex items-end justify-between gap-1.5 h-12">
                      {TELEMETRY_BARS.map((val, idx) => (
                        <div
                          key={idx}
                          className="flex-1 rounded-t-sm bg-lime/25"
                          style={{ height: `${val}%` }}
                        >
                          <div
                            className="w-full rounded-t-sm bg-lime"
                            style={{ height: idx >= 4 ? '100%' : '55%' }}
                          />
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center gap-1.5 text-[10px] font-medium text-muted">
                      <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                      <span>System Status: Active</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom: Connected Automation Workflow Mini-Diagram */}
              <div className="mt-3.5 rounded-2xl border border-white/12 bg-charcoal-deep/90 p-3.5 sm:p-4">
                <div className="mb-3 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                  <span>Automation Pipeline</span>
                  <span className="text-lime">Live Sync</span>
                </div>

                <div className="relative grid grid-cols-3 items-center gap-2">
                  {/* Animated SVG connector behind nodes */}
                  <svg
                    viewBox="0 0 300 24"
                    className="pointer-events-none absolute left-0 right-0 top-5 h-6 w-full"
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    <line
                      x1="48"
                      y1="12"
                      x2="252"
                      y2="12"
                      stroke="rgba(163,230,53,0.28)"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                    />
                    {!prefersReducedMotion && (
                      <motion.circle
                        r="3"
                        cy="12"
                        fill="#A3E635"
                        initial={{ cx: 48, opacity: 0.4 }}
                        animate={{ cx: [48, 150, 252], opacity: [0.5, 1, 0.5] }}
                        transition={{
                          duration: 2.8,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      />
                    )}
                  </svg>

                  {WORKFLOW_NODES.map((node) => {
                    const Icon = node.icon;
                    return (
                      <div
                        key={node.id}
                        className="relative z-10 flex flex-col items-center text-center"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-lime/30 bg-charcoal-card text-lime shadow-[0_0_20px_rgba(163,230,53,0.12)]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <span className="mt-2 text-[11px] font-medium leading-tight text-offwhite/90">
                          {node.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default Hero;
