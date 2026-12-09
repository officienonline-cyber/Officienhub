import { Check } from "lucide-react";
import { siteConfig } from "../../config/site";
import { addonPrices, pricingHeading, pricingTiers } from "../../content";
import { cn } from "../../lib/cn";
import { Badge, Button, Container, Reveal, Section, SectionHeading } from "../ui";

export interface PricingProps {
  selectedPackage?: string;
  onSelectPackage: (tier: {
    id: string;
    name: string;
    preselectService: string;
  }) => void;
}

export function Pricing({ selectedPackage, onSelectPackage }: PricingProps) {
  return (
    <Section
      id="pricing"
      variant="light"
      className="pattern-grid-light border-y border-charcoal/10"
    >
      <Container>
        <Reveal>
          <SectionHeading
            variant="light"
            align="center"
            eyebrow={pricingHeading.eyebrow}
            title={pricingHeading.title}
            description={pricingHeading.description}
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3 lg:gap-7">
          {pricingTiers.map((tier, index) => {
            const isFeatured = Boolean(tier.badge);
            const isSelected = selectedPackage === tier.name;

            return (
              <Reveal key={tier.id} delay={index * 0.06} className="flex">
                <article
                  className={cn(
                    "relative flex w-full flex-col justify-between rounded-2xl border p-7 transition-all duration-300 sm:p-8",
                    isFeatured
                      ? "border-charcoal bg-charcoal text-offwhite shadow-[0_24px_60px_rgba(21,24,21,0.22)] lg:-translate-y-2"
                      : "border-charcoal/12 bg-white text-charcoal shadow-[0_10px_34px_rgba(21,24,21,0.06)] hover:-translate-y-1 hover:border-charcoal/30",
                    isSelected && "ring-2 ring-lime ring-offset-2 ring-offset-offwhite"
                  )}
                >
                  <div>
                    <div className="flex min-h-[30px] items-center justify-between gap-3">
                      <h3
                        className={cn(
                          "font-display text-2xl font-bold tracking-tight",
                          isFeatured ? "text-offwhite" : "text-charcoal"
                        )}
                      >
                        {tier.name}
                      </h3>
                      {tier.badge && (
                        <Badge variant="lime">{tier.badge}</Badge>
                      )}
                      {!tier.badge && isSelected && (
                        <Badge variant="light">Selected</Badge>
                      )}
                    </div>

                    <p
                      className={cn(
                        "mt-3 text-sm leading-relaxed",
                        isFeatured ? "text-muted" : "text-[#424A42]"
                      )}
                    >
                      {tier.description}
                    </p>

                    <div
                      className={cn(
                        "mt-6 border-b pb-6",
                        isFeatured ? "border-white/10" : "border-charcoal/10"
                      )}
                    >
                      <div className="flex items-baseline gap-2">
                        <span
                          className={cn(
                            "font-display text-3xl font-bold tracking-tight sm:text-4xl",
                            isFeatured ? "text-lime" : "text-charcoal"
                          )}
                        >
                          {tier.price}
                        </span>
                        {tier.cadence && (
                          <span
                            className={cn(
                              "text-sm font-medium",
                              isFeatured ? "text-muted" : "text-[#424A42]"
                            )}
                          >
                            {tier.cadence}
                          </span>
                        )}
                      </div>
                    </div>

                    <ul className="mt-6 space-y-3.5">
                      {tier.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-sm leading-snug"
                        >
                          <span
                            aria-hidden="true"
                            className={cn(
                              "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                              isFeatured
                                ? "bg-lime/15 text-lime"
                                : "bg-lime/45 text-charcoal"
                            )}
                          >
                            <Check className="h-3.5 w-3.5" />
                          </span>
                          <span
                            className={
                              isFeatured ? "text-offwhite/90" : "text-charcoal/90"
                            }
                          >
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-2">
                    <Button
                      variant={isFeatured ? "primary" : "secondary"}
                      size="md"
                      showArrow
                      className="w-full"
                      onClick={() =>
                        onSelectPackage({
                          id: tier.id,
                          name: tier.name,
                          preselectService: tier.preselectService,
                        })
                      }
                    >
                      {tier.ctaLabel}
                    </Button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Additional Services Starting Prices */}
        <Reveal delay={0.12}>
          <div className="mt-14 overflow-hidden rounded-2xl border border-charcoal/12 bg-white shadow-[0_10px_34px_rgba(21,24,21,0.06)]">
            <div className="flex flex-col justify-between gap-2 border-b border-charcoal/10 bg-charcoal/[0.03] px-6 py-5 sm:flex-row sm:items-center sm:px-8">
              <div>
                <h3 className="font-display text-lg font-bold tracking-tight text-charcoal sm:text-xl">
                  Additional Services &amp; Standalone Deliverables
                </h3>
                <p className="mt-0.5 text-xs text-[#424A42] sm:text-sm">
                  Modular add-ons and starting rates when you need targeted creative or campaign support.
                </p>
              </div>
              <Badge variant="light" className="self-start sm:self-center">
                Starting Prices
              </Badge>
            </div>

            {/* Desktop & tablet semantic table */}
            <div className="hidden sm:block">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-charcoal/10 text-xs font-semibold uppercase tracking-[0.12em] text-[#424A42]">
                    <th scope="col" className="px-6 py-3.5 sm:px-8">
                      Service
                    </th>
                    <th scope="col" className="px-6 py-3.5">
                      Scope
                    </th>
                    <th scope="col" className="px-6 py-3.5 text-right sm:px-8">
                      Starting Price
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-charcoal/10 text-sm">
                  {addonPrices.map((item) => (
                    <tr
                      key={item.service}
                      className="transition-colors hover:bg-charcoal/[0.02]"
                    >
                      <td className="px-6 py-4 font-display font-semibold text-charcoal sm:px-8">
                        {item.service}
                      </td>
                      <td className="px-6 py-4 text-[#424A42]">
                        {item.note ?? "—"}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-right font-display font-bold text-charcoal sm:px-8">
                        {item.startingPrice}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile stacked list */}
            <ul className="divide-y divide-charcoal/10 sm:hidden">
              {addonPrices.map((item) => (
                <li key={item.service} className="px-5 py-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-display text-sm font-semibold text-charcoal">
                      {item.service}
                    </span>
                    <span className="shrink-0 font-display text-sm font-bold text-charcoal">
                      {item.startingPrice}
                    </span>
                  </div>
                  {item.note && (
                    <p className="mt-1 text-xs leading-relaxed text-[#424A42]">
                      {item.note}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <p className="mt-6 text-center text-xs leading-relaxed text-[#424A42] sm:text-sm">
          {siteConfig.pricingNote}
        </p>
      </Container>
    </Section>
  );
}

export default Pricing;
