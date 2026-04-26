import type { ReactNode } from "react";

import { Container } from "@/components/ui/Container";

import { EditorialVisual } from "./EditorialVisual";

type Layout = "visual-left" | "visual-right";

export type EditorialSplitSectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  layout: Layout;
  visualVariant: "a" | "b" | "c";
  visualLabel: string;
  visualCaption: string;
  children?: ReactNode;
  className?: string;
};

export function EditorialSplitSection({
  id,
  eyebrow,
  title,
  description,
  layout,
  visualVariant,
  visualLabel,
  visualCaption,
  children,
  className = "",
}: EditorialSplitSectionProps) {
  const headingId = `${id}-heading`;
  const isVisualLeft = layout === "visual-left";

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`scroll-mt-24 border-t border-white/[0.06] py-16 md:py-24 lg:py-28 ${className}`}
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-12 md:gap-14 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          <div
            className={`order-1 mx-auto flex w-full max-w-xl flex-col justify-center text-center lg:mx-0 lg:max-w-lg lg:text-left ${isVisualLeft ? "lg:order-2" : "lg:order-1"}`}
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-muted sm:text-xs">
              {eyebrow}
            </p>
            <h2
              id={headingId}
              className="mt-4 text-balance text-3xl font-semibold leading-[1.12] tracking-tight text-foreground sm:text-4xl md:text-[2.5rem] md:leading-[1.1]"
            >
              {title}
            </h2>
            <p className="mt-6 text-pretty text-base leading-relaxed text-muted sm:text-lg">
              {description}
            </p>
            {children ? (
              <div className="mt-8 flex justify-center lg:justify-start">{children}</div>
            ) : null}
          </div>

          <EditorialVisual
            variant={visualVariant}
            label={visualLabel}
            caption={visualCaption}
            className={`order-2 w-full justify-self-center lg:self-center ${isVisualLeft ? "lg:order-1" : "lg:order-2"}`}
          />
        </div>
      </Container>
    </section>
  );
}
