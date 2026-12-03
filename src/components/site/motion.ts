import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  // Mobile browser chrome resizes the viewport as the URL bar shows and hides.
  // Refreshing pins on that change jumps the page in Safari and Firefox.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export { gsap, ScrollTrigger };

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isCompactLayout() {
  return window.matchMedia("(max-width: 900px)").matches;
}
