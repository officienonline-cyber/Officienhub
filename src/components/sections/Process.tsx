import { motion, useReducedMotion } from 'framer-motion';
import { processHeading, processSteps } from '../../content';
import { Card, Container, Reveal, Section, SectionHeading } from '../ui';

export function Process() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section id="process" variant="dark">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={processHeading.eyebrow}
            title={processHeading.title}
            description={processHeading.description}
          />
        </Reveal>

        <div className="relative mt-14">
          <ol className="grid grid-cols-1 gap-6 lg:grid-cols-4 lg:gap-6">
            {processSteps.map((step, index) => {
              const isLast = index === processSteps.length - 1;

              return (
                <li key={step.number} className="relative pl-16 lg:pl-0">
                  {/* Mobile/Tablet vertical connector between step circles (< lg) */}
                  {!isLast && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-[23px] top-12 -bottom-6 w-px bg-gradient-to-b from-lime/60 via-white/20 to-lime/35 lg:hidden"
                    />
                  )}

                  <Reveal delay={index * 0.08} className="flex h-full flex-col">
                    {/* Node row: circle + desktop connector to next step */}
                    <div className="absolute left-0 top-0 lg:relative lg:mb-6 lg:flex lg:items-center">
                      <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-lime/50 bg-charcoal-deep font-display text-sm font-bold tracking-wider text-lime shadow-[0_0_24px_rgba(163,230,53,0.18)]">
                        {step.number}
                      </div>

                      {!isLast && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none hidden h-px flex-1 lg:block lg:w-[calc(100%-3rem+1.5rem)] lg:-mr-6 bg-white/15"
                        >
                          {prefersReducedMotion ? (
                            <div className="h-full w-full bg-gradient-to-r from-lime/70 to-lime/35" />
                          ) : (
                            <motion.div
                              initial={{ scaleX: 0 }}
                              whileInView={{ scaleX: 1 }}
                              viewport={{ once: true, amount: 0.3 }}
                              transition={{
                                duration: 0.55,
                                delay: index * 0.14,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              style={{ transformOrigin: 'left center' }}
                              className="h-full w-full bg-gradient-to-r from-lime/80 via-lime/50 to-lime/70"
                            />
                          )}
                        </div>
                      )}
                    </div>

                    <Card
                      variant="dark"
                      hoverable
                      className="flex h-full flex-1 flex-col justify-between border-white/10"
                    >
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-lime">
                          Step {step.number}
                        </span>
                        <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-offwhite">
                          {step.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-muted">
                          {step.description}
                        </p>
                      </div>
                    </Card>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </Section>
  );
}

export default Process;
