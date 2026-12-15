import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Shared matchMedia: every GSAP scroll effect in this project is gated on this query, so reduced-motion
 * users (and MotionConfig's "user" setting) get the static end state with no scrubbed motion. */
export const motionOK = () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export { gsap, ScrollTrigger };
