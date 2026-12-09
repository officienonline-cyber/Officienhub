import { Compass, Cpu, Sparkles } from 'lucide-react';
import { aboutContent } from '../../content';
import { Card, Container, Reveal, Section, SectionHeading } from '../ui';

const PILLAR_ICONS = [Compass, Sparkles, Cpu] as const;

export function About() {
  return (
    <Section id="about" variant="dark">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={aboutContent.eyebrow}
            title={aboutContent.title}
            description={aboutContent.description}
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {aboutContent.pillars.map((pillar, index) => {
            const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
            const stepLabel = String(index + 1).padStart(2, '0');

            return (
              <Reveal key={pillar.title} delay={index * 0.08}>
                <Card
                  variant="dark"
                  hoverable
                  className="group flex h-full flex-col justify-between border-white/10"
                >
                  <div>
                    <div className="mb-6 flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-lime/30 bg-lime/10 text-lime">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-display text-xs font-semibold tracking-[0.16em] text-muted">
                        {stepLabel}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold tracking-tight text-offwhite">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                      {pillar.description}
                    </p>
                  </div>

                  <div
                    aria-hidden="true"
                    className="mt-6 h-0.5 w-10 rounded-full bg-lime/60 transition-all duration-300 ease-out group-hover:w-full group-hover:bg-lime"
                  />
                </Card>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

export default About;
