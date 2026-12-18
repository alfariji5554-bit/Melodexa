'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

gsap.registerPlugin(ScrollToPlugin);

/** True when the node sits inside an inner scroll area (lyrics, sheets, menus). */
function insideInnerScroller(node: Element | null): boolean {
  let el: Element | null = node;
  while (el && el !== document.body && el !== document.documentElement) {
    if (el instanceof HTMLElement) {
      if (el.hasAttribute('data-lenis-prevent')) return true;
      const { overflowY } = window.getComputedStyle(el);
      if (
        (overflowY === 'auto' || overflowY === 'scroll') &&
        el.scrollHeight > el.clientHeight + 1
      ) {
        return true;
      }
    }
    el = el.parentElement;
  }
  return false;
}

/**
 * Lenis inertial page scroll driven by the GSAP ticker so scroll, GSAP tweens
 * and Motion share a single frame loop. Respects reduced-motion and can be
 * switched off from Settings.
 */
export function SmoothScroll({ enabled }: { enabled: boolean }) {
  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
      prevent: (node: Element) => insideInnerScroller(node),
    });

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [enabled]);

  return null;
}
