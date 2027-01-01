import { clients, industriesServed, trustedByContent } from '../../content';
import { IndustryBand } from '../motion/IndustryBand';
import { Container, Reveal, Section } from '../ui';

export function TrustedBy() {
  const hasClients = clients.length > 0;

  return (
    <Section
      id="trusted-by"
      tone="lime"
      className="py-14 sm:py-16 lg:py-20"
    >
      <Container>
        <h2 className="max-w-3xl text-balance font-display text-2xl font-semibold text-charcoal sm:text-3xl">
          {hasClients ? trustedByContent.headline : trustedByContent.emptyHeadline}
        </h2>
        {!hasClients && (
          <p className="mt-2 text-base text-charcoal/80">{trustedByContent.industriesLabel}</p>
        )}
      </Container>

      {hasClients ? (
        <Container className="mt-10">
          <Reveal>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
              {clients.map((client) => (
                <li key={client.id} className="flex flex-col justify-center">
                  {client.logoUrl ? (
                    <img
                      src={client.logoUrl}
                      alt={client.name}
                      loading="lazy"
                      width={140}
                      height={40}
                      className="h-9 w-auto object-contain object-left"
                    />
                  ) : (
                    <span className="font-display text-xl font-semibold text-charcoal">
                      {client.name}
                    </span>
                  )}
                  <span className="mt-2 text-sm text-charcoal/80">{client.category}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      ) : (
        <div className="mt-8 sm:mt-10">
          <IndustryBand items={industriesServed} />
        </div>
      )}
    </Section>
  );
}

export default TrustedBy;
