import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollToPlugin);

// When the intro curtain on the Home page starts to lift (seconds after the
// page opens). The navbar uses it too, so it slides in at the same moment.
export const INTRO_REVEAL_AT = 1.45;

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// The height of the sticky navbar, so a section stops just under it
export const getHeaderHeight = () =>
  document.querySelector("header")?.getBoundingClientRect().height ?? 72;

// Scrolls the page to a height with a smooth GSAP animation. Touching or
// scrolling during the animation stops it. People who asked their device to
// reduce motion jump straight there.
export const scrollToY = (y: number, onDone?: () => void) => {
  const target = Math.max(0, Math.round(y));

  if (prefersReducedMotion()) {
    window.scrollTo(0, target);
    onDone?.();
    return;
  }

  // A CSS "scroll-behavior: smooth" would fight with the animation, so it is
  // switched off while the animation runs
  const html = document.documentElement;
  const previous = html.style.scrollBehavior;
  html.style.scrollBehavior = "auto";
  const restore = () => {
    html.style.scrollBehavior = previous;
  };

  // Longer trips take a little longer
  const distance = Math.abs(target - window.scrollY);
  const duration = Math.min(1.5, Math.max(0.7, distance / 2200 + 0.45));

  gsap.to(window, {
    scrollTo: { y: target, autoKill: true },
    duration,
    ease: "power3.inOut",
    overwrite: true,
    onComplete: () => {
      restore();
      onDone?.();
    },
    onInterrupt: restore,
  });
};

// Smoothly scrolls to a section by its id. "home" goes to the very top.
export const scrollToSection = (id: string) => {
  if (id === "home") {
    scrollToY(0);
    return;
  }

  const element = document.getElementById(id);
  if (!element) return;

  // Content that is still fading in sits a little lower than where it ends up
  const lift = Number(gsap.getProperty(element, "y")) || 0;
  const top = window.scrollY + element.getBoundingClientRect().top - lift;

  scrollToY(top - getHeaderHeight());
};
