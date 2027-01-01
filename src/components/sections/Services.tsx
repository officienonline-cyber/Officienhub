import { servicesHeading } from '../../content';
import { ServiceExplorer } from '../services/ServiceExplorer';
import { ServiceStack } from '../services/ServiceStack';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { Container, Reveal, Section, SectionHeading } from '../ui';

export interface ServicesProps {
  onSelectService?: (service: string) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  const canPin = useMediaQuery('(min-width: 1024px) and (min-height: 540px)');

  const handleSelect = (inquiryServiceValue: string) => {
    if (onSelectService) {
      onSelectService(inquiryServiceValue);
      return;
    }
    document.getElementById('contact')?.scrollIntoView({ block: 'start' });
  };

  if (canPin) return <ServiceExplorer onSelect={handleSelect} />;

  return (
    <Section id="services" variant="dark" className="bg-[#181C18]">
      <Container>
        <Reveal>
          <SectionHeading
            title={servicesHeading.title}
            description={servicesHeading.description}
          />
        </Reveal>
        <div className="mt-10">
          <ServiceStack onSelect={handleSelect} />
        </div>
      </Container>
    </Section>
  );
}

export default Services;
