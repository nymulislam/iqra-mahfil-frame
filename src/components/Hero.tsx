'use client';

import React, { useState, useEffect, useRef } from 'react';
import { m, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { EASE_SMOOTH } from './ScrollReveal';
import {
  MapPin,
  ArrowRight,
  Camera,
  CalendarDays,
  Users,
  ExternalLink,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useLiveTracking } from '@/context/LiveTrackingContext';
import { useFrameModal } from '@/context/FrameModalContext';
import { MAHFIL } from '@/content/mahfil';
import { formatNumber } from '@/lib/numbers';
import { SITE } from '@/content/site';
import { SPEAKERS } from '@/content/speakers';
import { SmartImage } from './SmartImage';

export function Hero({
  onOpenCalendar,
}: {
  onOpenCalendar?: () => void;
  onOpenBanner?: () => void;
}) {
  const { lang, t } = useLanguage();
  const { onlineVisitors, totalFrames, livePaused } = useLiveTracking();
  const { openFrameModal } = useFrameModal();

  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  } | null>(null);
  const [eventState, setEventState] = useState<'pending' | 'upcoming' | 'live' | 'ended'>('pending');

  useEffect(() => {
    const target = new Date(MAHFIL.dateISO).getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const diff = Math.max(0, target - now);
      setEventState(now < target ? 'upcoming' : now < new Date(MAHFIL.endDateISO).getTime() ? 'live' : 'ended');

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatNum = (value: number | null) => formatNumber(value, lang, 2, false);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const archY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const reduceMotion = useReducedMotion();
  const [heroReady, setHeroReady] = useState(false);

  useEffect(() => {
    const introActive =
      typeof document !== 'undefined' && document.documentElement.dataset.intro === 'active';
    if (!introActive) {
      setHeroReady(true);
      return;
    }
    const handleExit = () => setHeroReady(true);
    window.addEventListener('iqra:intro-exit', handleExit, { once: true });
    const fallback = window.setTimeout(() => setHeroReady(true), 1500);
    return () => {
      window.removeEventListener('iqra:intro-exit', handleExit);
      clearTimeout(fallback);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="mahfil-hero relative pt-20 sm:pt-24 pb-8 md:pt-32 md:pb-16 overflow-hidden bg-islamic-pattern transition-colors duration-500"
    >
      {/* Subtle Ambient Hero Halo */}
      {!reduceMotion && (
        <m.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={heroReady ? { opacity: [0.45, 0.72, 0.45], scale: [1, 1.07, 1] } : { opacity: 0, scale: 0.9 }}
          transition={{
            opacity: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
            scale: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-[540px] sm:w-[760px] h-[360px] rounded-full"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(56, 189, 248, 0.2) 0%, rgba(2, 91, 169, 0.06) 52%, transparent 74%)',
          }}
        />
      )}

      <m.div
        aria-hidden="true"
        style={reduceMotion ? undefined : { y: archY, willChange: 'transform' }}
        className="pointer-events-none absolute inset-0"
      >
        <svg className="hero-arch" viewBox="0 0 800 600" preserveAspectRatio="none" aria-hidden="true">
          <m.path
            d="M28 600V310C28 162 245 146 400 12C555 146 772 162 772 310V600"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
            animate={heroReady ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
            transition={{ duration: 1.35, ease: EASE_SMOOTH }}
          />
          <m.path
            d="M46 600V313C46 176 256 155 400 35C544 155 754 176 754 313V600"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
            animate={heroReady ? { pathLength: 1, opacity: 0.7 } : { pathLength: 0, opacity: 0 }}
            transition={{ duration: 1.5, delay: 0.12, ease: EASE_SMOOTH }}
          />
        </svg>
      </m.div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-8 sm:mb-12">
          <h1 className="mb-6 grid gap-2 text-center font-serif font-bold text-[var(--text-main)] sm:mb-8">
            <m.span
              initial={{ opacity: 0, y: 12 }}
              animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.5, delay: 0.04, ease: EASE_SMOOTH }}
              className="text-balance font-sans text-[13px] font-semibold uppercase tracking-wide text-sky-700 sm:text-base"
            >
              {lang === 'bn' ? 'ইক্বরা ইন্টারন্যাশনাল মাদরাসার উদ্যোগে' : 'Iqra International Madrasah Presents'}
            </m.span>
            <m.span
              initial={{ opacity: 0, y: 14 }}
              animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.52, delay: 0.11, ease: EASE_SMOOTH }}
              className="text-2xl font-bold leading-tight sm:text-3xl"
            >
              {lang === 'bn' ? 'বার্ষিক' : 'Annual'}
            </m.span>
            <m.span
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={heroReady ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 18, scale: 0.97 }}
              transition={{ duration: 0.58, delay: 0.18, ease: EASE_SMOOTH }}
              className="text-balance text-[clamp(2.2rem,10.5vw,3.75rem)] sm:text-[clamp(2.25rem,5.4vw,4.25rem)] font-extrabold leading-[1.25] tracking-tight"
            >
              <span className="italic-serif accent-shimmer hero-event-name">
                {lang === 'bn' ? 'তাফসীরুল কুরআন মাহফিল' : 'Tafsirul Quran Mahfil'}
              </span>{'\u00a0'}
              <span>{lang === 'bn' ? '২০২৬' : '2026'}</span>
            </m.span>
          </h1>

          {/* Highlighted Smart Countdown Card */}
          <m.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={heroReady ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.58, delay: 0.24, ease: EASE_SMOOTH }}
            role="timer"
            className="relative mx-auto mb-6 sm:mb-7 max-w-2xl overflow-hidden rounded-3xl sm:rounded-[1.75rem] border border-sky-300/35 p-3.5 sm:p-5 text-white shadow-2xl shadow-sky-950/25"
            style={{ background: 'linear-gradient(145deg, #012545 0%, #014476 55%, #025ba9 100%)' }}
          >
            {/* Top specular hairline & radial corner glows */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-sky-200/70 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-10 h-48 w-48 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.34) 0%, transparent 70%)' }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -left-12 h-44 w-44 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(14,165,233,0.22) 0%, transparent 70%)' }}
            />

            {/* Compact Header Bar (Single-line smart layout on mobile, split bar on sm+) */}
            <div className="relative flex flex-wrap items-center justify-center sm:justify-between gap-2 border-b border-white/12 pb-2.5 sm:pb-3 mb-3 sm:mb-3.5">
              <span
                className={`${
                  eventState === 'upcoming' || eventState === 'pending' ? 'hidden sm:inline-flex' : 'inline-flex'
                } items-center gap-2 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-bold tracking-wide text-sky-100`}
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {({pending: {bn: 'সময় হিসাব হচ্ছে…', en: 'Loading countdown…'}, upcoming: {bn: 'মাহফিল শুরু হতে বাকি', en: 'Time until the Mahfil'}, live: {bn: 'মাহফিল চলছে', en: 'Event in progress'}, ended: {bn: 'মাহফিল সম্পন্ন', en: 'Event ended'}})[eventState][lang]}
              </span>
              <span className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-semibold text-sky-100/95">
                {(eventState === 'upcoming' || eventState === 'pending') && (
                  <span className="relative flex sm:hidden h-2 w-2 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                )}
                <span>{lang === 'bn' ? '৫ ডিসেম্বর ২০২৬, শনিবার • বাদ যোহর' : 'Saturday, Dec 5, 2026 • After Zohr'}</span>
              </span>
            </div>

            {/* Countdown Tiles */}
            <div className="relative grid grid-cols-4 gap-2 sm:gap-3">
              {[
                { label: t.hero.days[lang], val: timeLeft?.days ?? null, accent: false },
                { label: t.hero.hours[lang], val: timeLeft?.hours ?? null, accent: false },
                { label: t.hero.minutes[lang], val: timeLeft?.minutes ?? null, accent: false },
                { label: t.hero.seconds[lang], val: timeLeft?.seconds ?? null, accent: true },
              ].map((unit, idx) => (
                <m.div
                  key={idx}
                  initial={{ opacity: 0, y: 12 }}
                  animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                  transition={{ duration: 0.44, delay: 0.3 + idx * 0.05, ease: EASE_SMOOTH }}
                  className={`relative overflow-hidden rounded-2xl border py-2.5 sm:py-3.5 text-center backdrop-blur-xs ${
                    unit.accent
                      ? 'border-cyan-300/40 bg-cyan-400/15 shadow-inner shadow-cyan-300/10'
                      : 'border-white/15 bg-white/[0.08]'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
                  />
                  <span
                    className={`block font-serif text-2xl sm:text-[2.5rem] font-extrabold leading-none tabular-nums ${
                      unit.accent ? 'text-cyan-200' : 'text-white'
                    }`}
                    suppressHydrationWarning
                  >
                    {formatNum(unit.val)}
                  </span>
                  <span className="mt-1.5 block text-[10px] sm:text-xs font-bold uppercase tracking-wider text-sky-200/90">
                    {unit.label}
                  </span>
                </m.div>
              ))}
            </div>

            {/* Smart Footer Bar: Mobile shows concise area address; sm+ shows Live Metrics / Venue + 2026 Calendar Button */}
            <div className="relative mt-3.5 pt-3 border-t border-white/12 flex items-center justify-between gap-2 text-[11px] sm:text-xs">
              {/* Mobile (< sm): Show concise area address inside Countdown Card */}
              <span className="inline-flex sm:hidden items-center gap-1.5 font-medium text-sky-100/95 min-w-0">
                <MapPin className="w-3.5 h-3.5 text-cyan-200 shrink-0" />
                <span className="truncate">{SITE.location[lang]}</span>
              </span>

              {/* Desktop / Tablet (sm+): Preserve Live Metrics or Venue */}
              {onlineVisitors !== null || totalFrames !== null ? (
                <a
                  href="#live"
                  className="hidden sm:inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 font-semibold text-sky-100/95 hover:text-white transition-colors"
                >
                  {onlineVisitors !== null && (
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      <span suppressHydrationWarning>
                        {formatNumber(onlineVisitors, lang)} {lang === 'bn' ? 'জন এখন অনলাইনে' : 'online now'}
                      </span>
                    </span>
                  )}
                  {onlineVisitors !== null && totalFrames !== null && (
                    <span aria-hidden="true" className="opacity-40">•</span>
                  )}
                  {totalFrames !== null && (
                    <span suppressHydrationWarning>
                      {formatNumber(totalFrames, lang)} {lang === 'bn' ? 'টি ফ্রেম তৈরি হয়েছে' : 'frames created'}
                    </span>
                  )}
                </a>
              ) : (
                <span className="hidden sm:inline-flex items-center gap-1.5 font-medium text-sky-100/90">
                  <MapPin className="w-3.5 h-3.5 text-cyan-200 shrink-0" />
                  <span>{MAHFIL.venue[lang]}</span>
                </span>
              )}

              <button
                type="button"
                onClick={onOpenCalendar}
                className="shrink-0 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/14 hover:bg-white/24 px-3 py-1 font-bold text-white transition-all cursor-pointer active:scale-95"
              >
                <CalendarDays className="w-3.5 h-3.5 text-cyan-200" />
                <span>{t.hero.ctaCalendar[lang]}</span>
              </button>
            </div>
          </m.div>

          {/* Action Buttons */}
          <m.div
            initial={{ opacity: 0, y: 14 }}
            animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.48, delay: 0.28, ease: EASE_SMOOTH }}
            className="mx-auto mb-5 grid w-full max-w-xs gap-2.5 sm:mb-7 sm:flex sm:max-w-none sm:justify-center sm:gap-4"
          >
            {/* Primary Action Button with Specular Glow */}
            <a
              href="#frame"
              onClick={(e) => {
                if (window.innerWidth < 768) {
                  e.preventDefault();
                  openFrameModal();
                }
              }}
              className="primary-action inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full text-sm font-bold text-white shadow-lg shadow-sky-600/30 hover:shadow-xl hover:shadow-sky-500/40 hover:-translate-y-0.5 active:scale-95 transition-all duration-200 cursor-pointer relative group overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              <Camera className="w-4 h-4 text-sky-100" />
              <span>{t.hero.ctaFrame[lang]}</span>
              <ArrowRight className="w-4 h-4 text-white/80 group-hover:translate-x-0.5 transition-transform" />
            </a>

            {/* Secondary Action Button */}
            <a
              href="#speakers"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold border shadow-2xs hover:shadow-md hover:-translate-y-0.5 active:scale-95 transition-all duration-200"
              style={{
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--text-main)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <Users className="w-4 h-4 text-sky-600" />
              <span>{lang === 'bn' ? 'আমন্ত্রিত আলোচকবৃন্দ' : 'Meet the Scholars'}</span>
            </a>
          </m.div>

          {/* Real-time Status Micro-bar (sm+ only; mobile shows concise location inside Countdown Card) */}
          <m.div
            initial={{ opacity: 0, y: 10 }}
            animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.48, delay: 0.34, ease: EASE_SMOOTH }}
            className="hidden sm:inline-grid max-w-full justify-items-center gap-1.5 rounded-2xl border px-4 py-2 text-xs lg:inline-flex lg:items-center lg:gap-3 lg:rounded-full"
            style={{
              backgroundColor: 'var(--bg-surface-subtle)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-muted)',
            }}
          >
            <span className="hidden items-center gap-1.5 font-medium md:flex">
              <span className={`w-2 h-2 rounded-full ${livePaused || onlineVisitors === null ? 'bg-amber-500' : 'bg-[var(--brand-blue-ink)]'}`} />
              {onlineVisitors !== null && (
                <span className="font-bold" style={{ color: 'var(--text-main)' }}>
                  {formatNumber(onlineVisitors, lang)}
                </span>
              )}{' '}
              {livePaused || onlineVisitors === null
                ? (lang === 'bn' ? 'লাইভ আপডেট সাময়িকভাবে বন্ধ' : 'Live updates paused')
                : (lang === 'bn' ? 'এখন অনলাইনে' : 'Online now')}
            </span>
            <span aria-hidden="true" className="hidden opacity-40 lg:inline">|</span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[var(--brand-blue-ink)]" />
              <span>{SITE.location[lang]}</span>
            </span>
            <span aria-hidden="true" className="hidden opacity-40 lg:inline">|</span>
            <span className="hidden sm:inline font-semibold text-sky-700">
              {MAHFIL.timeDisplay[lang]}
            </span>
          </m.div>
        </div>

        {/* --- 3-Card Hero Showcase Strip (Smooth Snap Carousel on Mobile, 3-Col Grid on Desktop) --- */}
        <div className="relative max-w-5xl mx-auto mb-8 sm:mb-10">
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-3.5 pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-3 sm:gap-4 lg:gap-5 scrollbar-none">
            {/* Card 1: Invited Key Scholars */}
            <m.div
              initial={{ opacity: 0, y: 18 }}
              animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 0.5, delay: 0.38, ease: EASE_SMOOTH }}
              className="catalis-card p-4 sm:p-5 flex flex-col justify-between w-[84vw] max-w-[295px] shrink-0 snap-center sm:w-auto sm:max-w-none sm:shrink"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-800">
                    <Users className="w-3.5 h-3.5 text-sky-600" />
                    <span>{lang === 'bn' ? 'আমন্ত্রিত আলোচক' : 'Invited Scholars'}</span>
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    {lang === 'bn' ? '১০ জন' : '10 guests'}
                  </span>
                </div>
                {/* Stacked Scholar Avatars */}
                <div className="flex items-center -space-x-2 mb-2.5 pl-1">
                  {SPEAKERS.slice(0, 5).map((spk, idx) => (
                    <div
                      key={idx}
                      className="w-9 h-9 rounded-full border-2 border-white shadow-xs overflow-hidden shrink-0 flex items-center justify-center font-serif text-xs font-bold"
                      style={{
                        backgroundColor: 'var(--bg-surface-subtle)',
                        color: 'var(--accent-primary)',
                      }}
                      title={spk.name[lang]}
                    >
                      {spk.photo ? (
                        <SmartImage
                          src={spk.photo}
                          alt={spk.name[lang]}
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <span>{spk.name.bn.split(' ').slice(-1)[0][0] || 'আ'}</span>
                      )}
                    </div>
                  ))}
                  <div
                    className="w-9 h-9 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold shrink-0 shadow-xs"
                    style={{
                      background: 'var(--primary-gradient)',
                      color: '#ffffff',
                    }}
                  >
                    +{formatNumber(Math.max(0, SPEAKERS.length - 5), lang)}
                  </div>
                </div>
                <p className="text-xs sm:text-sm font-semibold line-clamp-1 mb-0.5" style={{ color: 'var(--text-main)' }}>
                  {SPEAKERS[0].name[lang]}
                </p>
                <p className="text-xs line-clamp-1" style={{ color: 'var(--text-muted)' }}>
                  {SPEAKERS[0].title[lang]}
                </p>
              </div>
              <a
                href="#speakers"
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold border transition-colors mt-2 hover:border-sky-300"
                style={{
                  backgroundColor: 'var(--bg-surface-subtle)',
                  color: 'var(--text-main)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <span>{lang === 'bn' ? 'বক্তাদের তালিকা দেখুন →' : 'View Scholars →'}</span>
              </a>
            </m.div>

            {/* Card 3: Keepsake Photo Frame Studio Teaser */}
            <m.div
              initial={{ opacity: 0, y: 18 }}
              animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 0.5, delay: 0.48, ease: EASE_SMOOTH }}
              className="catalis-card p-4 sm:p-5 flex flex-col justify-between w-[84vw] max-w-[295px] shrink-0 snap-center sm:w-auto sm:max-w-none sm:shrink"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-800">
                    <Camera className="w-3.5 h-3.5 text-sky-600" />
                    <span>{lang === 'bn' ? 'ফটো ফ্রেম' : 'Photo Frame'}</span>
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    {lang === 'bn' ? '২টি ফ্রেম' : '2 styles'}
                  </span>
                </div>
                <h4 className="text-xs sm:text-sm font-bold mb-1" style={{ color: 'var(--text-main)' }}>
                  {lang === 'bn' ? 'নিজের ছবি দিয়ে ফ্রেম তৈরি' : 'Personalized Photo Frame'}
                </h4>
                <p className="text-xs leading-relaxed mb-2" style={{ color: 'var(--text-muted)' }}>
                  {lang === 'bn'
                    ? 'সহজেই নিজের নাম ও ছবি দিয়ে ফ্রেম বানিয়ে ফেসবুকে শেয়ার করুন।'
                    : 'Add your photo and name to share the invitation.'}
                </p>
              </div>
              <a
                href="#frame"
                onClick={(e) => {
                  if (window.innerWidth < 768) {
                    e.preventDefault();
                    openFrameModal();
                  }
                }}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold text-white transition-colors cursor-pointer"
                style={{
                  background: 'var(--primary-gradient)',
                }}
              >
                <Camera className="w-3.5 h-3.5 text-sky-100" />
                <span>{lang === 'bn' ? 'ফ্রেম তৈরি করুন →' : 'Create Frame →'}</span>
              </a>
            </m.div>

            {/* Card 4: Location & Venue Map */}
            <m.div
              initial={{ opacity: 0, y: 18 }}
              animate={heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 0.5, delay: 0.54, ease: EASE_SMOOTH }}
              className="catalis-card p-4 sm:p-5 flex flex-col justify-between w-[84vw] max-w-[295px] shrink-0 snap-center sm:w-auto sm:max-w-none sm:shrink"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-800">
                    <MapPin className="w-3.5 h-3.5 text-sky-600" />
                    <span>{lang === 'bn' ? 'মাহফিলের স্থান' : 'Venue'}</span>
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    {lang === 'bn' ? 'ফরিদগঞ্জ' : 'Faridganj'}
                  </span>
                </div>
                <h4 className="text-xs sm:text-sm font-bold mb-1 line-clamp-1" style={{ color: 'var(--text-main)' }}>
                  {MAHFIL.venue[lang]}
                </h4>
                <p className="text-xs mb-2 leading-relaxed line-clamp-2" style={{ color: 'var(--text-muted)' }}>
                  {MAHFIL.location[lang]}
                </p>
              </div>
              <a
                href={SITE.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-semibold border transition-colors hover:border-sky-300"
                style={{
                  backgroundColor: 'var(--bg-surface-subtle)',
                  color: 'var(--text-main)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <ExternalLink className="w-3.5 h-3.5 text-sky-600" />
                <span>{lang === 'bn' ? 'গুগল ম্যাপে দিকনির্ণয়' : 'Google Maps'}</span>
              </a>
            </m.div>
          </div>

          {/* Mobile Swipe Hint Pill */}
          <div className="sm:hidden flex items-center justify-center gap-1.5 text-[11px] font-bold text-sky-800/80 pt-1">
            <span>{lang === 'bn' ? 'সোয়াইপ করে সবগুলো কার্ড দেখুন' : 'Swipe to view all cards'}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
