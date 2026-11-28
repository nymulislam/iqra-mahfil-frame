'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { useLanguage } from '@/context/LanguageContext';
import { formatNumber } from '@/lib/numbers';

export function AnimatedNumber({ value, className = '' }: { value: number | null; className?: string }) {
  const { lang } = useLanguage();
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const shown = useRef(0);
  const [display, setDisplay] = useState<number | null>(value);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (value === null || !Number.isFinite(value)) {
      setDisplay(value);
      return;
    }
    if (!visible || reduceMotion) {
      shown.current = value;
      setDisplay(visible || reduceMotion ? value : 0);
      return;
    }
    const from = shown.current;
    const to = value;
    if (from === to) {
      setDisplay(to);
      return;
    }
    const duration = 900;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(from + (to - from) * eased);
      shown.current = current;
      setDisplay(current);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, visible, reduceMotion]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {formatNumber(display, lang)}
    </span>
  );
}
