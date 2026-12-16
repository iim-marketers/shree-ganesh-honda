import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { ADDRESS, DIRECTIONS_URL, MAP_EMBED_URL, PHONES } from "@/lib/site";

function InfoHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-1 font-heading text-2xl font-bold uppercase">
      {children}
    </h3>
  );
}

export function VisitSection() {
  return (
    <section id="visit" className="scroll-mt-20 py-13 sm:py-18">
      <Container>
        <Reveal className="mb-7">
          <SectionHeading
            eyebrow="Visit the showroom"
            title="Shree Ganesh Honda, Domjur"
          />
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <Reveal className="rounded-lg border p-6">
            <InfoHeading>Address</InfoHeading>
            <address className="mb-4.5 text-foreground/80 not-italic">
              {ADDRESS.street},
              <br />
              {ADDRESS.locality}
              <br />
              <span className="text-muted-foreground">
                ({ADDRESS.landmark})
              </span>
            </address>

            <InfoHeading>Phone</InfoHeading>
            <p className="mb-4.5 text-foreground/80">
              <a href={PHONES.landline.href}>{PHONES.landline.display}</a>
              <br />
              <a href={PHONES.mobile.href}>{PHONES.mobile.display}</a>
            </p>

            <div className="flex flex-wrap gap-2.5">
              <Button asChild size="pill">
                <a href={DIRECTIONS_URL} target="_blank" rel="noopener">
                  Get Directions
                </a>
              </Button>
              <Button asChild variant="ink" size="pill">
                <a href={PHONES.mobile.href}>Call Now</a>
              </Button>
            </div>
          </Reveal>

          <Reveal className="min-h-85 overflow-hidden rounded-lg bg-muted">
            <iframe
              title="Map to Shree Ganesh Honda, Domjur"
              src={MAP_EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block size-full min-h-85 border-0"
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
