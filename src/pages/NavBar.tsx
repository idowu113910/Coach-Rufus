import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ham from "../assets/ham.svg"; // change to your hamburger file name

import { INTRO_REVEAL_AT, scrollToSection } from "./Motion";

gsap.registerPlugin(useGSAP);

const links = [
  "Home",
  "About",
  "Services",
  "Pricing",
  "Transformations",
  "Gallery",
  "Contact",
];

type FitnessNavbarProps = {
  // Called by the "Book a Session" buttons. The Home page passes a function
  // that scrolls to the booking form with nothing selected.
  onBook?: () => void;
  // true on the Home page, where an intro curtain plays first: the bar then
  // waits for the curtain to lift before it slides in
  intro?: boolean;
};

const FitnessNavbar = ({ onBook, intro = false }: FitnessNavbarProps) => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const root = useRef<HTMLElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      // No movement for people who turn animations off on their device
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const time = (seconds: number) => (reduce ? 0 : seconds);

      // On the Home page the bar waits for the intro curtain to lift
      const delay = reduce || !intro ? 0 : INTRO_REVEAL_AT + 0.1;

      // The bar slides down as the curtain lifts
      gsap.from(root.current, {
        yPercent: -100,
        duration: time(0.7),
        delay,
        ease: "power3.out",
        clearProps: "transform",
      });

      // Desktop links drop in when the page loads
      gsap.from(".desktop-item", {
        y: -16,
        autoAlpha: 0,
        duration: time(0.5),
        delay: delay + (reduce ? 0 : 0.35),
        stagger: reduce ? 0 : 0.06,
        ease: "power3.out",
      });

      // Mobile menu: the panel opens, then the links slide in one by one
      timeline.current = gsap
        .timeline({ paused: true })
        .fromTo(
          ".mobile-menu",
          { height: 0, autoAlpha: 0 },
          {
            height: "auto",
            autoAlpha: 1,
            duration: time(0.4),
            ease: "power3.inOut",
          },
        )
        .fromTo(
          ".mobile-item",
          { x: -24, autoAlpha: 0 },
          {
            x: 0,
            autoAlpha: 1,
            duration: time(0.3),
            stagger: reduce ? 0 : 0.05,
            ease: "power2.out",
          },
          "-=0.15",
        );
    },
    { scope: root },
  );

  // Play forwards to open, backwards (a bit faster) to close
  useEffect(() => {
    if (open) timeline.current?.timeScale(1).play();
    else timeline.current?.timeScale(1.5).reverse();
  }, [open]);

  // Close with Escape, or when the screen grows to desktop size
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => desktop.matches && setOpen(false);

    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, []);

  // Every text in the bar scrolls smoothly to its section (the menu closes)
  const goTo = (event: MouseEvent<HTMLAnchorElement>, link: string) => {
    event.preventDefault();
    setActive(link);
    setOpen(false);
    scrollToSection(link.toLowerCase());
  };

  // "Book a Session": smooth scroll to the booking form, nothing selected
  const book = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setOpen(false);
    if (onBook) onBook();
    else scrollToSection("booking");
  };

  const linkClass = (link: string) =>
    active === link ? "text-[#c2fa32]" : "text-white hover:text-[#c2fa32]";

  return (
    <header
      ref={root}
      className="sticky top-0 z-50 border-b border-[#30332b] bg-[#121212] md:font-['DM_Sans']"
    >
      <div className="mx-auto flex h-18 w-full max-w-[1272px] items-center justify-between gap-3 px-4 md:px-6">
        <a
          href="#home"
          onClick={(e) => goTo(e, "Home")}
          className="flex min-w-0 items-center gap-2 font-['Barlow_Condensed'] text-[20px] font-bold whitespace-nowrap text-white min-[360px]:gap-3 min-[360px]:text-2xl"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-[#c2fa32] text-[#0d0d0d]">
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 8v8M8 5v14M16 5v14M20 8v8M8 12h8" />
            </svg>
          </span>
          <span className="md:hidden">
            COACH <span className="text-[#c2fa32]">RUFUS</span>
          </span>
          <div className="flex flex-col ">
            <span className="hidden md:inline">
              Coach <span className="text-[#c2fa32] uppercase">Rufus</span>
            </span>

            <p className="font-['DM_Sans'] text-[14px] leading-relaxed text-[#B5B8B0]">
              CEO - Zoe Fitness Hub
            </p>
          </div>
        </a>

        {/* Desktop links */}
        <nav className="hidden h-full items-center gap-4 lg:flex xl:gap-7">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={(e) => goTo(e, link)}
              className={`desktop-item relative flex h-full items-center text-[13px] font-semibold xl:text-sm ${linkClass(link)}`}
            >
              {link}
              {active === link && (
                <span className="absolute inset-x-0 bottom-3 h-0.5 bg-[#c2fa32]" />
              )}
            </a>
          ))}
        </nav>

        <a
          href="#booking"
          onClick={book}
          className="hidden shrink-0 rounded bg-[#c2fa32] px-3 py-3 text-[13px] font-bold whitespace-nowrap text-[#0d0d0d] lg:block xl:px-5 xl:text-sm"
        >
          Book a Session ↗
        </a>

        {/* Hamburger / close button */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded border border-[#30332b] text-2xl text-white lg:hidden"
        >
          {open ? (
            "✕"
          ) : (
            <img src={ham} alt="" className="h-5 w-5 object-contain" />
          )}
        </button>
      </div>

      {/* Mobile and tablet menu */}
      <nav
        id="mobile-menu"
        className="mobile-menu invisible absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto bg-[#121212] lg:hidden"
      >
        <div className="flex flex-col gap-1 px-4 py-4 md:px-6">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={(e) => goTo(e, link)}
              className={`mobile-item py-3 text-base font-semibold ${linkClass(link)}`}
            >
              {link}
            </a>
          ))}
          {/* Tablet menu only: not shown on phones */}
          <a
            href="#booking"
            onClick={book}
            className="mobile-item mt-2 hidden md:block rounded bg-[#c2fa32] px-5 py-3 text-center font-bold text-[#0d0d0d]"
          >
            Book a Session ↗
          </a>
        </div>
      </nav>
    </header>
  );
};

export default FitnessNavbar;
