import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { EditorialSplitSection } from "@/components/sections/editorial/EditorialSplitSection";

type AnchorSectionProps = {
  id: string;
  title: string;
  description: string;
};

function AnchorSection({ id, title, description }: AnchorSectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="scroll-mt-24 border-t border-white/[0.06] bg-surface/20 py-16 md:py-24"
    >
      <Container>
        <h2
          id={headingId}
          className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl"
        >
          {title}
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
          {description}
        </p>
      </Container>
    </section>
  );
}

export function LandingSections() {
  return (
    <>
      <section className="border-t border-white/[0.06] bg-surface/10 py-20 md:py-24 lg:py-28">
        <Container>
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.1fr_0.9fr] xl:gap-16">
            <div className="flex flex-col justify-center">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted sm:text-[13px]">
                Editorial photography
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                Premium training ambiance with cinematic restraint.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
                A single strong visual anchors the page, adding real-world atmosphere while keeping the overall composition calm and intentional.
              </p>
            </div>
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] border border-white/[0.08] bg-white/[0.02]">
              <Image
                src="/images/programs-bg.jpg"
                alt="Premium training environment"
                fill
                className="object-cover object-center"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/80 via-[#0B0B0D]/35 to-transparent" aria-hidden />
            </div>
          </div>
        </Container>
      </section>

      <EditorialSplitSection
        id="programs"
        className="bg-gradient-to-b from-background via-surface/10 to-background"
        eyebrow="Coaching architecture"
        title="Programs built around your real week."
        description="Coaching tracks tailored to your schedule and goals."
        layout="visual-left"
        visualVariant="a"
        visualLabel="Training systems"
        visualCaption="Reserved for program overview, movement standards, and periodization visuals."
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-[0_4px_16px_rgba(199,255,61,0.1)] hover:border-[#C7FF3D]/20">
            <p className="text-sm leading-relaxed text-foreground/90">
              Strength and conditioning blocks sequenced for progression, not novelty.
            </p>
          </div>
          <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-[0_4px_16px_rgba(199,255,61,0.1)] hover:border-[#C7FF3D]/20">
            <p className="text-sm leading-relaxed text-foreground/90">
              Nutrition and recovery guardrails that respect travel, stress, and unpredictable weeks.
            </p>
          </div>
          <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-[0_4px_16px_rgba(199,255,61,0.1)] hover:border-[#C7FF3D]/20">
            <p className="text-sm leading-relaxed text-foreground/90">
              Weekly touchpoints so accountability stays tight without becoming performative.
            </p>
          </div>
        </div>
      </EditorialSplitSection>

      <EditorialSplitSection
        id="testimonials"
        className="bg-background"
        eyebrow="Proof over promises"
        title="Outcomes you can trace to discipline."
        description="Stories from professionals committed to the process. Transformations documented with rigor."
        layout="visual-right"
        visualVariant="b"
        visualLabel="Client chronicles"
        visualCaption="Space reserved for portrait and narrative editorial photography."
      >
        <div className="max-w-md">
          <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-[0_4px_16px_rgba(199,255,61,0.1)] hover:border-[#C7FF3D]/20">
            <blockquote className="text-left text-sm font-medium italic leading-relaxed text-foreground/85 sm:text-base">
              "The protocol felt executive-grade: clear, calm, and impossible to hide from."
            </blockquote>
          </div>
        </div>
      </EditorialSplitSection>

      <EditorialSplitSection
        id="pricing"
        className="bg-gradient-to-b from-background to-surface/20"
        eyebrow="Investment"
        title="Transparent tiers. No theater."
        description="Transparent tiers for private coaching. Choose support that matches your ambition."
        layout="visual-left"
        visualVariant="c"
        visualLabel="Membership frames"
        visualCaption="Placeholder for tier cards, inclusions, and comparison layout."
      >
        <div className="grid max-w-md gap-4 text-left text-sm sm:grid-cols-2 sm:gap-x-8 sm:text-base">
          <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-[0_4px_16px_rgba(199,255,61,0.1)] hover:border-[#C7FF3D]/20">
            <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
              Private
            </dt>
            <dd className="mt-1 font-medium text-foreground">1:1 coaching core</dd>
          </div>
          <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-[0_4px_16px_rgba(199,255,61,0.1)] hover:border-[#C7FF3D]/20">
            <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
              Concierge
            </dt>
            <dd className="mt-1 font-medium text-foreground">Expanded access</dd>
          </div>
        </div>
      </EditorialSplitSection>

      <AnchorSection
        id="consultation"
        title="Book a consultation"
        description="Reserve a focused session to review your training history, goals, and the fastest path to sustainable transformation."
      />
      <AnchorSection
        id="faq"
        title="FAQ"
        description="Answers on coaching format, time commitment, equipment, and how we measure progress together."
      />
    </>
  );
}
