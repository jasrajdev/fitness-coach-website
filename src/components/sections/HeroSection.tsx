"use client";

import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ConsultationCTAButton } from "@/components/ui/ConsultationCTAButton";

const stats = [
  { value: "500+", label: "Transformations" },
  { value: "92%", label: "Client Retention" },
  { value: null, label: "Personalized Coaching" },
] satisfies ReadonlyArray<{ value: string | null; label: string }>;

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex flex-1 flex-col overflow-hidden scroll-mt-24 py-16 md:py-24 lg:py-28"
      aria-labelledby="hero-heading"
    >
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/hero-bg.jpg"
          alt="Premium training atmosphere"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-black/55" aria-hidden />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0B0D]/30 via-[#0B0B0D]/45 to-[#0B0B0D]/65"
          aria-hidden
        />
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <p className="max-w-xl text-xs font-medium uppercase tracking-[0.2em] text-muted sm:text-[13px]">
              Your ambition deserves a stronger body.
            </p>

            <h1
              id="hero-heading"
              className="mt-5 max-w-2xl text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl xl:text-[3.5rem] xl:leading-[1.06]"
            >
              Built for professionals who refuse average.
            </h1>

            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
              Personalized online fitness coaching designed for busy
              professionals who want elite-level discipline, sustainable
              transformation, and high-performance energy.
            </p>

            <div className="mt-10 flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center lg:max-w-none lg:justify-start">
              <ConsultationCTAButton className="w-full sm:w-auto sm:min-w-[200px]">
                Start Your Transformation
              </ConsultationCTAButton>
              <Button
                href="#programs"
                variant="secondary"
                className="w-full sm:w-auto sm:min-w-[160px]"
              >
                View Programs
              </Button>
            </div>

            <dl className="mt-14 grid w-full max-w-lg grid-cols-1 gap-8 border-t border-white/[0.08] pt-10 sm:max-w-none sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-white/[0.08]">
              {stats.map((item, index) => (
                <div
                  key={item.label}
                  className={`flex flex-col gap-1 sm:px-6 ${index === 0 ? "sm:pl-0" : ""} ${index === stats.length - 1 ? "sm:pr-0" : ""}`}
                >
                  {item.value ? (
                    <>
                      <dt className="text-2xl font-semibold tracking-tight text-foreground sm:text-xl lg:text-2xl">
                        {item.value}
                      </dt>
                      <dd className="text-sm font-medium text-muted">
                        {item.label}
                      </dd>
                    </>
                  ) : (
                    <>
                      <dt className="sr-only">Coaching model</dt>
                      <dd className="text-lg font-semibold tracking-tight text-foreground sm:text-base lg:text-lg">
                        {item.label}
                      </dd>
                    </>
                  )}
                </div>
              ))}
            </dl>

            <p className="mt-10 text-sm font-medium tracking-wide text-muted/80">
              Discipline builds everything.
            </p>
          </div>

        </div>
      </Container>
    </section>
  );
}
