type EditorialVisualVariant = "a" | "b" | "c";

type EditorialVisualProps = {
  variant: EditorialVisualVariant;
  label: string;
  caption: string;
  className?: string;
};

const variantStyles: Record<
  EditorialVisualVariant,
  { frame: string; glow: string; wash: string; accent: string }
> = {
  a: {
    frame: "aspect-[4/5] sm:aspect-[5/6]",
    glow: "bg-[#C7FF3D]/[0.05] blur-[64px]",
    wash: "bg-gradient-to-br from-[#C7FF3D]/[0.05] via-transparent to-white/[0.02]",
    accent:
      "bg-gradient-to-tr from-transparent via-[#C7FF3D]/[0.08] to-transparent",
  },
  b: {
    frame: "aspect-[5/6] sm:aspect-[3/4]",
    glow: "bg-[#C7FF3D]/[0.04] blur-[72px]",
    wash: "bg-gradient-to-tl from-white/[0.04] via-transparent to-[#C7FF3D]/[0.04]",
    accent:
      "bg-gradient-to-b from-transparent via-white/[0.03] to-[#C7FF3D]/[0.05]",
  },
  c: {
    frame: "aspect-[1/1] sm:aspect-[5/6]",
    glow: "bg-[#C7FF3D]/[0.05] blur-[68px]",
    wash: "bg-gradient-to-t from-[#14161A] via-[#0f1114] to-[#1a1d24]",
    accent:
      "bg-gradient-to-r from-[#C7FF3D]/[0.06] via-transparent to-white/[0.02]",
  },
};

export function EditorialVisual({
  variant,
  label,
  caption,
  className = "",
}: EditorialVisualProps) {
  const v = variantStyles[variant];

  return (
    <div
      className={`relative w-full max-w-md justify-self-center lg:max-w-none ${className}`}
      aria-hidden
    >
      <div
        className={`pointer-events-none absolute -inset-3 rounded-[1.75rem] ${v.glow}`}
      />
      <div
        className={`relative overflow-hidden rounded-2xl border border-white/[0.09] bg-white/[0.02] p-px shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_28px_90px_-32px_rgba(0,0,0,0.75)] backdrop-blur-xl lg:rounded-3xl ${v.frame}`}
      >
        <div
          className={`relative flex h-full min-h-[280px] w-full flex-col rounded-[15px] bg-gradient-to-br from-[#1c1f27] via-[#101216] to-[#14161A] lg:min-h-[320px] lg:rounded-[22px]`}
        >
          <div
            className={`pointer-events-none absolute inset-0 ${v.wash}`}
          />
          <div
            className={`pointer-events-none absolute inset-0 opacity-90 ${v.accent}`}
          />
          <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
          <div className="pointer-events-none absolute inset-x-6 bottom-12 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          <div className="relative z-10 flex flex-1 flex-col justify-between p-8 sm:p-10">
            <div>
              <div className="mb-6 h-px w-12 bg-gradient-to-r from-[#C7FF3D]/40 to-transparent" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.38em] text-muted">
                {label}
              </p>
              <p className="mt-3 max-w-[14rem] text-xs leading-relaxed text-foreground/35">
                {caption}
              </p>
            </div>

            <div className="flex items-end justify-between gap-4">
              <div className="flex gap-2">
                <span className="h-16 w-px bg-gradient-to-b from-[#C7FF3D]/30 to-transparent" />
                <span className="h-10 w-px bg-gradient-to-b from-white/15 to-transparent" />
              </div>
              <div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl border border-white/[0.08] bg-white/[0.02] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                <span className="block h-9 w-9 rounded-full border border-[#C7FF3D]/20 bg-[#C7FF3D]/[0.05] shadow-[0_0_28px_rgba(199,255,61,0.12)]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
