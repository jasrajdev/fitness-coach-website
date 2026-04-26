"use client";

import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Navbar } from "@/components/layout/Navbar";
import { EditorialSplitSection } from "@/components/sections/editorial/EditorialSplitSection";
import { ConsultationCTAButton } from "@/components/ui/ConsultationCTAButton";

const programs = [
  {
    title: "Executive Transformation",
    description: "12-week program for busy professionals seeking sustainable fat loss and muscle gain.",
    outcome: "Lose 10-15lbs while building strength and energy.",
  },
  {
    title: "Performance Rebuild",
    description: "8-week rebuild for athletes recovering from injury or burnout.",
    outcome: "Restore mobility, strength, and confidence.",
  },
  {
    title: "Lean Strength System",
    description: "16-week system for building functional strength without bulk.",
    outcome: "Gain 5-10lbs of muscle while staying lean.",
  },
];

export default function ProgramsPage() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-background text-foreground">
      <Navbar />
      <main>
        {/* Hero Intro Section */}
        <section className="relative flex flex-1 flex-col overflow-hidden scroll-mt-24 py-16 md:py-24 lg:py-28">
          <div className="pointer-events-none absolute inset-0">
            <Image
              src="/images/programs-bg.jpg"
              alt="Subtle premium background"
              fill
              className="object-cover object-center"
              priority
            />
            <div className="absolute inset-0 bg-black/65" aria-hidden />
          </div>
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(199,255,61,0.08),transparent)]"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0B0D]/30 via-[#0B0B0D]/45 to-[#0B0B0D]/75"
            aria-hidden
          />

          <Container className="relative z-10">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted sm:text-[13px]">
                Premium coaching programs
              </p>

              <h1 className="mt-5 text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl xl:text-[3.5rem] xl:leading-[1.06]">
                Transform your body, elevate your performance.
              </h1>

              <p className="mt-6 text-pretty text-base leading-relaxed text-muted sm:text-lg">
                Disciplined programs designed for high-achieving professionals who demand results without compromise. Each program combines elite-level structure, personalized accountability, and sustainable transformation.
              </p>

              <div className="mt-10">
                <ConsultationCTAButton className="w-full sm:w-auto sm:min-w-[200px]">
                  Start Your Program
                </ConsultationCTAButton>
              </div>
            </div>
          </Container>
        </section>

        {/* Programs Overview Grid */}
        <section className="border-t border-white/[0.06] bg-surface/20 py-16 md:py-24 lg:py-28">
          <Container>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted sm:text-[13px]">
                Choose your path
              </p>
              <h2 className="mt-4 text-balance text-3xl font-semibold leading-[1.12] tracking-tight text-foreground sm:text-4xl md:text-[2.5rem] md:leading-[1.1]">
                Programs built for transformation.
              </h2>
            </div>

            <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
              {programs.map((program) => (
                <div
                  key={program.title}
                  className="group rounded-xl border border-white/[0.08] bg-white/[0.02] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-[0_4px_16px_rgba(199,255,61,0.1)] hover:border-[#C7FF3D]/20"
                >
                  <h3 className="text-lg font-semibold text-foreground">{program.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{program.description}</p>
                  <p className="mt-4 text-sm font-medium text-foreground/70">{program.outcome}</p>
                  <div className="mt-6">
                    <ConsultationCTAButton className="w-full">
                      Learn More
                    </ConsultationCTAButton>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Alternating Program Detail Sections */}
        <EditorialSplitSection
          id="structure"
          className="bg-gradient-to-b from-background via-surface/10 to-background"
          eyebrow="Program structure"
          title="Disciplined systems drive results."
          description="Every program follows a proven framework: progressive overload, recovery optimization, and weekly accountability check-ins. No guesswork, just consistent execution."
          layout="visual-left"
          visualVariant="a"
          visualLabel="Training framework"
          visualCaption="Visual breakdown of program phases and progression."
        />

        <EditorialSplitSection
          id="accountability"
          className="bg-background"
          eyebrow="Accountability"
          title="Transformation requires commitment."
          description="Weekly progress reviews, direct coach access, and real-time adjustments ensure you stay on track. Our retention rate proves discipline works."
          layout="visual-right"
          visualVariant="b"
          visualLabel="Progress tracking"
          visualCaption="Client dashboard and milestone visualizations."
        />

        <EditorialSplitSection
          id="sustainability"
          className="bg-gradient-to-b from-background to-surface/20"
          eyebrow="Sustainable results"
          title="Build habits that last."
          description="Programs emphasize long-term health over quick fixes. Learn to maintain your transformation through life changes, travel, and stress."
          layout="visual-left"
          visualVariant="c"
          visualLabel="Lifestyle integration"
          visualCaption="Adaptation strategies for real-world demands."
        />

        {/* Transformation CTA Section */}
        <section className="border-t border-white/[0.06] bg-surface/20 py-16 md:py-24">
          <Container>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-balance text-3xl font-semibold leading-[1.12] tracking-tight text-foreground sm:text-4xl md:text-[2.5rem] md:leading-[1.1]">
                Ready to transform?
              </h2>
              <p className="mt-6 text-pretty text-base leading-relaxed text-muted sm:text-lg">
                Book a consultation to discuss your goals and find the perfect program for your transformation.
              </p>
              <div className="mt-10">
                <ConsultationCTAButton className="w-full sm:w-auto sm:min-w-[200px]">
                  Book Consultation
                </ConsultationCTAButton>
              </div>
            </div>
          </Container>
        </section>
      </main>
    </div>
  );
}