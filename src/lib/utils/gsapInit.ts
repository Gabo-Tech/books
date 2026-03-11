import { gsap } from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import SplitText from 'gsap/SplitText';
import TextPlugin from 'gsap/TextPlugin';

let initialized = false;

export function initGsap() {
	if (initialized || typeof window === 'undefined') return;
	gsap.registerPlugin(ScrollTrigger, TextPlugin, SplitText);
	initialized = true;
}

export { gsap, ScrollTrigger, SplitText };
