'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { m, useReducedMotion } from 'motion/react';
import { useLanguage } from '@/context/LanguageContext';
import { SITE } from '@/content/site';
import { EASE_SMOOTH } from './ScrollReveal';

export function FirstVisitIntro() {
  const { lang } = useLanguage();
  const reduceMotion = useReducedMotion();
  const [leaving, setLeaving] = useState(false);
  const [done, setDone] = useState(false);

  const triggerExit = useCallback(() => {
    setLeaving((prev) => {
      if (prev) return prev;
      try {
        sessionStorage.setItem('iqra_intro_seen', '1');
      } catch {
        // Storage may be unavailable.
      }
      window.dispatchEvent(new CustomEvent('iqra:intro-exit'));
      return true;
    });
  }, []);

  const finishIntro = useCallback(() => {
    if (typeof document !== 'undefined') {
      delete document.documentElement.dataset.intro;
    }
    setDone(true);
  }, []);

  useEffect(() => {
    const active = typeof document !== 'undefined' && document.documentElement.dataset.intro === 'active';
    if (!active || reduceMotion) {
      finishIntro();
      window.dispatchEvent(new CustomEvent('iqra:intro-exit'));
      return;
    }

    try {
      sessionStorage.setItem('iqra_intro_seen', '1');
    } catch {
      // Storage may be unavailable.
    }

    const exitTimer = window.setTimeout(triggerExit, 950);
    const cleanupTimer = window.setTimeout(finishIntro, 1850);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(cleanupTimer);
    };
  }, [reduceMotion, triggerExit, finishIntro]);

  if (done) return null;

  return (
    <m.div
      aria-hidden="true"
      onClick={triggerExit}
      initial={false}
      animate={leaving ? { opacity: 0, y: -22, scale: 1.02 } : { opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, ease: EASE_SMOOTH }}
      onAnimationComplete={() => {
        if (leaving) finishIntro();
      }}
      className={`first-visit-curtain fixed inset-0 z-[95] flex-col items-center justify-center px-6 text-center select-none overflow-hidden ${
        leaving ? 'pointer-events-none' : 'cursor-pointer'
      }`}
      style={{
        background: 'linear-gradient(155deg, #012545 0%, #014779 52%, #025ba9 100%)',
      }}
    >
      {/* Ambient Radial Aura */}
      <m.div
        animate={{ scale: [0.95, 1.08, 1], opacity: [0.45, 0.75, 0.6] }}
        transition={{ duration: 1.6, ease: 'easeInOut' }}
        className="pointer-events-none absolute w-[420px] h-[420px] sm:w-[540px] sm:h-[540px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(56, 189, 248, 0.32) 0%, rgba(2, 91, 169, 0.08) 55%, transparent 74%)',
        }}
      />

      {/* Tracing Islamic Arch Backdrop */}
      <svg
        viewBox="0 0 360 440"
        className="pointer-events-none absolute w-[290px] sm:w-[350px] h-auto text-sky-300/25"
        fill="none"
      >
        <m.path
          d="M28 420V212C28 112 112 96 180 22C248 96 332 112 332 212V420"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: EASE_SMOOTH }}
        />
        <m.path
          d="M44 420V215C44 126 122 108 180 42C238 108 316 126 316 215V420"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.6 }}
          transition={{ duration: 1.0, delay: 0.08, ease: EASE_SMOOTH }}
        />
      </svg>

      {/* Center Emblem & Greeting */}
      <div className="relative z-10 flex flex-col items-center max-w-md">
        <m.div
          initial={{ scale: 0.82, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: EASE_SMOOTH }}
          className="relative mb-5 flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-3xl bg-white p-2.5 shadow-2xl shadow-sky-950/50 ring-4 ring-sky-300/30"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={SITE.logo} alt={SITE.name[lang]} className="h-full w-full object-contain" />
        </m.div>

        <m.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.12, ease: EASE_SMOOTH }}
          className="mb-1.5 text-xs sm:text-sm font-semibold tracking-wide text-sky-200"
        >
          {lang === 'bn' ? 'আসসালামু আলাইকুম ওয়া রাহমাতুল্লাহ' : 'Assalamu Alaikum Wa Rahmatullah'}
        </m.span>

        <m.h2
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.46, delay: 0.2, ease: EASE_SMOOTH }}
          className="font-serif text-2xl sm:text-3xl font-extrabold text-white tracking-tight"
        >
          {SITE.name[lang]}
        </m.h2>

        <m.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.44, delay: 0.28, ease: EASE_SMOOTH }}
          className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs sm:text-sm font-bold text-sky-100 backdrop-blur-xs"
        >
          <span className="h-2 w-2 rounded-full bg-cyan-300 animate-pulse" />
          <span>{lang === 'bn' ? 'তাফসীরুল কুরআন মাহফিল ২০২৬' : 'Tafsirul Quran Mahfil 2026'}</span>
        </m.div>

        {/* Smooth Progress Beam */}
        <div className="mt-6 h-1 w-40 sm:w-48 overflow-hidden rounded-full bg-white/15">
          <m.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.85, ease: EASE_SMOOTH }}
            style={{ transformOrigin: 'left center' }}
            className="h-full w-full rounded-full bg-gradient-to-r from-sky-300 via-cyan-200 to-white"
          />
        </div>
      </div>
    </m.div>
  );
}
