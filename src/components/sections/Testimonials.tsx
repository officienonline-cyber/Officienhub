import { Quote } from "lucide-react";
import { testimonials, testimonialsHeading } from "../../content";
import { Badge, Card, Container, Reveal, Section, SectionHeading } from "../ui";

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function Testimonials() {
  if (testimonials.length === 0) {
    return null;
  }

  return (
    <Section id="testimonials" variant="dark" className="border-b border-white/5">
      <Container>
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow={testimonialsHeading.eyebrow}
            title={testimonialsHeading.title}
            description={testimonialsHeading.description}
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.06} className="flex">
              <Card
                variant="dark"
                hoverable
                className="flex w-full flex-col justify-between"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-lime/25 bg-lime/10 text-lime">
                      <Quote className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <Badge variant="outline">{item.service}</Badge>
                  </div>

                  <blockquote className="text-sm leading-relaxed text-offwhite/90 sm:text-base">
                    &ldquo;{item.review}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-6 flex items-center gap-3.5 border-t border-white/10 pt-5">
                  {item.avatarUrl ? (
                    <img
                      src={item.avatarUrl}
                      alt={`${item.name}, ${item.business}`}
                      width={44}
                      height={44}
                      loading="lazy"
                      className="h-11 w-11 shrink-0 rounded-full border border-white/15 object-cover"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-lime/30 bg-lime/10 font-display text-xs font-bold text-lime"
                    >
                      {getInitials(item.name)}
                    </div>
                  )}

                  <div className="min-w-0">
                    <div className="truncate font-display text-sm font-bold text-offwhite">
                      {item.name}
                    </div>
                    <div className="truncate text-xs text-muted">
                      {item.role ? `${item.role} · ` : ""}
                      <span className="text-offwhite/80">{item.business}</span>
                    </div>
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export default Testimonials;
