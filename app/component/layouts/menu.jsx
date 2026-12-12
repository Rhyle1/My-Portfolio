"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const Caret = () => (
  <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
    <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const links = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/about", label: "Company" },
  { href: "/philosophy", label: "Philosophy" },
];

export default function Menu() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Lock page scroll and close on Escape while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Close automatically when the screen grows to laptop size
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e) => e.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Show the bar background once the page has been scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 top-0 z-50 grid h-20 grid-cols-[1fr_auto_1fr] items-center px-5 font-ui sm:h-24 sm:px-8 lg:absolute lg:z-20 lg:px-12 xl:pl-[120px] xl:pr-[100px]"
    >
      {/* Bar background shown after scrolling (mobile/tablet only) */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 bg-ink/85 backdrop-blur-md transition-opacity duration-300 lg:hidden ${
          scrolled && !open ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Left: hamburger (mobile/tablet) or links (laptop and up) */}
      <div className="flex items-center">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="relative z-50 -ml-2 flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 lg:hidden"
        >
          <span className="relative block h-4 w-6">
            <span
              className={`absolute left-0 h-0.5 w-6 rounded bg-current transition-all duration-300 ${
                open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-1/2 h-0.5 w-6 -translate-y-1/2 rounded bg-current transition-opacity duration-200 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 h-0.5 w-6 rounded bg-current transition-all duration-300 ${
                open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"
              }`}
            />
          </span>
        </button>

        <div className="hidden items-center gap-8 lg:flex xl:gap-12">
          <Link href="/work" className="nav-link">Work</Link>
          <Link href="/services" className="nav-link">Services <Caret /></Link>
          <Link href="/industries" className="nav-link">Industries <Caret /></Link>
        </div>
      </div>

      {/* Logo */}
      <Link
        href="/"
        onClick={() => setOpen(false)}
        className="relative z-50 col-start-2 justify-self-center"
      >
        <Image
          src="/rhylelogo.webp"
          alt="Rhyle&whale"
          width={180}
          height={40}
          priority
          className="h-14 w-auto sm:h-16 xl:h-20"
        />
      </Link>

      {/* Right: links + button */}
      <div className="col-start-3 flex items-center justify-end gap-6 xl:gap-10">
        <Link href="/about" className="nav-link hidden lg:inline-flex">Company <Caret /></Link>
        <Link href="/philosophy" className="nav-link hidden lg:inline-flex">Philosophy</Link>
        <Link
          href="/contact"
          className="btn-blue relative z-50 hidden !px-5 !py-3 !text-[15px] sm:inline-flex sm:!px-7 sm:!py-4 sm:!text-[17px]"
        >
          Let’s Talk
        </Link>
      </div>

      {/* Mobile / tablet menu panel.
          Layout: [reserved top bar] / [scrolling links] / [pinned button] */}
      <div
        id="mobile-menu"
        aria-hidden={!open}
        className={`fixed inset-x-0 top-0 z-40 flex h-dvh flex-col bg-ink pt-20 transition-all duration-300 sm:pt-24 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        {/* Divider under the top bar */}
        <div className="mx-5 h-px bg-white/10 sm:mx-8" />

        {/* Only this area scrolls, so links never slide under the X or logo */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 sm:px-8">
          <ul className="flex flex-col divide-y divide-white/10">
            {links.map((item, i) => (
              <li
                key={item.href}
                className={`transition-all duration-500 ${
                  open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                }`}
                style={{ transitionDelay: open ? `${100 + i * 60}ms` : "0ms" }}
              >
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  tabIndex={open ? 0 : -1}
                  className="flex items-center justify-between py-[clamp(10px,2vh,20px)] font-display text-[clamp(28px,5.5vh,46px)] leading-tight tracking-tight text-cream transition-colors hover:text-white"
                >
                  {item.label}
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="text-electric">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Button pinned to the bottom, always visible */}
        <div className="border-t border-white/10 px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 sm:px-8">
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            tabIndex={open ? 0 : -1}
            className="btn-blue w-full justify-center !py-4"
          >
            Let’s Talk
          </Link>
        </div>
      </div>
    </nav>
  );
}