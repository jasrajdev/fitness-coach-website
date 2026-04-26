"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useState } from "react";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { useConsultationModal } from "@/components/ui/ConsultationModalProvider";

const navLinks = [
  { href: "#hero", label: "Home" },
  { href: "#programs", label: "Programs" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
] as const;

const navLinkClassName =
  "inline-flex items-center justify-center whitespace-nowrap rounded-md border-b-2 border-transparent px-3 py-2 text-[13px] font-medium leading-snug tracking-wide text-muted no-underline transition-[color,border-color] duration-200 ease-out hover:border-[#C7FF3D]/55 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C7FF3D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0D] motion-reduce:transition-none active:text-foreground/90";

const mobileNavLinkClassName =
  "rounded-lg px-3 py-3 text-sm font-medium tracking-wide text-foreground/90 transition-[color,background-color,transform] duration-200 hover:bg-white/[0.06] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C7FF3D] active:bg-white/[0.09] motion-reduce:transition-none";

const consultationButtonClassName =
  "inline-flex cursor-pointer touch-manipulation items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold tracking-tight no-underline transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C7FF3D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0D] disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed motion-reduce:transition-none bg-[#C7FF3D] text-[#0B0B0D] shadow-[0_0_0_1px_rgba(199,255,61,0.12)] hover:shadow-[0_0_16px_rgba(199,255,61,0.2)] hover:brightness-[1.02] hover:-translate-y-0.5 active:brightness-[0.97]";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const { openModal } = useConsultationModal();

  function close() {
    setOpen(false);
  }

  function handleConsultationClick(e: React.MouseEvent) {
    e.preventDefault();
    close();
    openModal();
  }

  function getHref(item: { href: string; label: string }) {
    if (pathname === "/programs") {
      if (item.label === "Home") return "/";
      if (item.label === "Programs") return "#";
      return `/${item.href}`;
    }
    if (item.label === "Programs") return "/programs";
    return item.href;
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#0B0B0D]/88 backdrop-blur-xl">
      <Container className="grid h-16 grid-cols-[1fr_auto] items-center gap-x-4 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-x-6 md:h-[4.25rem]">
        <div className="flex min-w-0 justify-self-start self-center">
          <Link
            href={pathname === "/programs" ? "/" : "#hero"}
            scroll={false}
            className="text-[13px] font-semibold tracking-[0.28em] text-foreground no-underline transition-[opacity,transform] duration-200 hover:opacity-90 active:opacity-75 motion-safe:hover:-translate-y-px md:text-sm"
            onClick={close}
          >
            ASCEND
          </Link>
        </div>

        <nav
          className="hidden w-max shrink-0 items-center justify-center gap-8 self-center lg:gap-10 md:flex"
          aria-label="Primary"
        >
          {navLinks.map((item) => (
            <Link
              key={item.href + item.label}
              href={getHref(item)}
              scroll={false}
              className={navLinkClassName}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex min-w-0 items-center justify-end justify-self-end gap-3 self-center md:col-start-3">
          <button
            onClick={handleConsultationClick}
            className={`hidden px-5 py-2.5 text-xs md:inline-flex md:text-sm ${consultationButtonClassName}`}
          >
            Book Consultation
          </button>

          <button
            type="button"
            className="relative flex h-10 w-10 cursor-pointer touch-manipulation items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-foreground transition-[border-color,background-color,transform] duration-200 hover:border-white/15 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C7FF3D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0B0D] active:scale-95 motion-reduce:transition-none motion-reduce:active:scale-100 md:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="flex w-5 flex-col gap-1.5" aria-hidden>
              <span
                className={`block h-0.5 w-full origin-center rounded-full bg-foreground transition duration-200 ease-out ${
                  open ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-full rounded-full bg-foreground transition duration-200 ease-out ${
                  open ? "scale-0 opacity-0" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-full origin-center rounded-full bg-foreground transition duration-200 ease-out ${
                  open ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </Container>

      <div
        id={menuId}
        role="region"
        aria-label="Mobile navigation"
        aria-hidden={!open}
        className={`border-t border-white/[0.06] bg-[#14161A] transition-[max-height,opacity] duration-150 ease-out motion-reduce:transition-none md:hidden ${
          open
            ? "max-h-[min(100vh,22rem)] overflow-y-auto opacity-100"
            : "pointer-events-none max-h-0 overflow-hidden border-transparent opacity-0"
        }`}
      >
        <Container className="flex flex-col gap-1 py-6">
          <nav className="flex flex-col gap-1" aria-label="Mobile primary">
            {navLinks.map((item) => (
              <Link
                key={item.href + item.label}
                href={getHref(item)}
                scroll={false}
                tabIndex={open ? undefined : -1}
                className={mobileNavLinkClassName}
                onClick={close}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 border-t border-white/[0.06] pt-5">
            <button
              onClick={handleConsultationClick}
              tabIndex={open ? undefined : -1}
              className={`w-full px-5 py-3 text-sm ${consultationButtonClassName}`}
            >
              Book Consultation
            </button>
          </div>
        </Container>
      </div>
    </header>
  );
}
