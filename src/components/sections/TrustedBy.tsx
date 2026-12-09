import { clients, industriesServed, trustedByContent } from '../../content';
import { Container, Reveal, Section } from '../ui';

export function TrustedBy() {
  const hasClients = clients.length > 0;

  return (
    <Section
      id="trusted-by"
      variant="dark"
      className="border-y border-white/8 bg-charcoal-deep/75 py-12 sm:py-16 lg:py-16"
    >
      <Container>
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-md">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-lime">
                {hasClients ? trustedByContent.headline : trustedByContent.emptyEyebrow}
              </p>
              {!hasClients && (
                <h2 className="mt-2 font-display text-xl font-semibold tracking-tight text-offwhite sm:text-2xl">
                  {trustedByContent.emptyHeadline}
                </h2>
              )}
            </div>

            {hasClients ? (
              <div className="grid w-full flex-1 grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {clients.map((client) => (
                  <div
                    key={client.id}
                    className="flex flex-col justify-center rounded-xl border border-white/10 bg-charcoal-card px-4 py-3"
                  >
                    {client.logoUrl ? (
                      <img
                        src={client.logoUrl}
                        alt={client.name}
                        loading="lazy"
                        width={120}
                        height={32}
                        className="h-7 w-auto object-contain object-left"
                      />
                    ) : (
                      <span className="font-display text-sm font-semibold text-offwhite">
                        {client.name}
                      </span>
                    )}
                    <span className="mt-1 text-xs text-muted">
                      {client.category}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="w-full flex-1 lg:max-w-3xl">
                <p className="mb-3 text-xs font-medium uppercase tracking-[0.12em] text-muted">
                  {trustedByContent.industriesLabel}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {industriesServed.map((industry) => (
                    <li
                      key={industry}
                      className="rounded-full border border-white/10 bg-charcoal-card/70 px-3.5 py-1.5 text-xs font-medium text-offwhite/90 sm:text-sm"
                    >
                      {industry}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

export default TrustedBy;
