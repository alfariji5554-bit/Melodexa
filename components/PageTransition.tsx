'use client';

import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';

/**
 * Re-plays a short GSAP entrance (fade, rise, soft un-blur) whenever `viewKey`
 * changes, then staggers the first level of children so shelves arrive in order.
 */
export function PageTransition({
  viewKey,
  children,
}: {
  viewKey: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const items = Array.from(el.children).slice(0, 14);
      gsap.fromTo(
        el,
        { opacity: 0, y: 14, filter: 'blur(6px)' },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.5,
          ease: 'power3.out',
          clearProps: 'filter,transform,opacity',
        }
      );
      if (items.length > 1) {
        gsap.from(items, {
          opacity: 0,
          y: 18,
          duration: 0.6,
          ease: 'power3.out',
          stagger: 0.05,
          delay: 0.04,
          clearProps: 'opacity,transform',
        });
      }
    }, el);

    return () => ctx.revert();
  }, [viewKey]);

  return <div ref={ref}>{children}</div>;
}
