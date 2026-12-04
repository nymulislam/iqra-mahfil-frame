'use client';

import React, { useState } from 'react';
import { m, AnimatePresence } from 'motion/react';
import {
  Award,
  Shield,
  BookOpen,
  ChevronDown,
  ChevronUp,
  X,
  Building2,
} from 'lucide-react';
import { formatNumber } from '@/lib/numbers';
import { useLanguage } from '@/context/LanguageContext';
import { SPEAKERS, ORGANIZERS } from '@/content/speakers';
import type { Speaker, Organizer } from '@/content/types';
import { ScrollReveal, StaggerGroup, StaggerItem, EASE_SMOOTH } from './ScrollReveal';
import { SmartImage } from './SmartImage';
import { useScrollLock } from './SmoothScroll';

function ScholarCard({
  spk,
  lang,
  featured = false,
  colClass = '',
  onSelect,
}: {
  spk: Speaker;
  lang: 'bn' | 'en';
  featured?: boolean;
  colClass?: string;
  onSelect: (spk: Speaker) => void;
}) {
  return (
    <div
      key={spk.id}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(spk);
      }}
      className={`catalis-card p-4 sm:p-5 flex flex-col justify-between group transition-[transform,box-shadow,border-color] duration-300 cursor-pointer shadow-lg shadow-sky-950/6 border-sky-300/80 ring-1 ring-sky-400/20 hover:border-sky-400 hover:-translate-y-1 ${colClass} ${
        spk.highlight ? 'ring-2 ring-sky-500/30' : ''
      }`}
    >
      <div>
        {/* Highlighted Portrait & Identity Row */}
        <div className="flex items-center sm:items-start gap-3.5 sm:gap-4 mb-3">
          <div
            className={`relative ${
              featured ? 'w-24 h-24 sm:w-[118px] sm:h-[118px]' : 'w-20 h-20 sm:w-24 sm:h-24'
            } rounded-2xl sm:rounded-[1.35rem] p-1 bg-white shrink-0 transition-[transform,box-shadow] duration-300 group-hover:scale-[1.03] ${
              spk.highlight
                ? 'ring-2 ring-sky-500/45 shadow-md shadow-sky-600/15 group-hover:ring-sky-500 group-hover:shadow-lg group-hover:shadow-sky-500/25'
                : 'ring-2 ring-sky-400/30 shadow-sm group-hover:ring-sky-400/60 group-hover:shadow-md'
            }`}
          >
            <div
              className="relative w-full h-full rounded-[0.85rem] sm:rounded-[1.05rem] overflow-hidden flex items-center justify-center"
              style={{
                background:
                  'radial-gradient(circle at 50% 24%, rgba(56, 189, 248, 0.36), rgba(2, 91, 169, 0.1) 70%), var(--bg-surface-subtle)',
              }}
            >
              {spk.photo ? (
                <SmartImage
                  src={spk.photo}
                  alt={spk.name[lang]}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  style={{ objectPosition: '50% 15%' }}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-1.5 text-center bg-gradient-to-br from-sky-500/10 via-cyan-500/10 to-teal-500/10">
                  <div
                    className="w-8 h-8 rounded-full border flex items-center justify-center shadow-2xs"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <span className="font-serif font-bold text-sm text-sky-600">
                      {spk.name[lang].split(' ').slice(-1)[0][0]}
                    </span>
                  </div>
                  <span className="text-[8px] font-bold mt-0.5 uppercase tracking-wider line-clamp-1 text-sky-700">
                    {spk.badge ? spk.badge[lang] : 'সম্মানিত'}
                  </span>
                </div>
              )}
              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-sky-950/8 rounded-[0.85rem] sm:rounded-[1.05rem]" />
            </div>
          </div>

          <div className="min-w-0 flex-1">
            {spk.badge && (
              <span
                className={`inline-block text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider mb-1 border border-transparent text-white shadow-xs ${
                  spk.highlight
                    ? 'bg-[var(--brand-primary)]'
                    : 'bg-teal-600'
                }`}
              >
                {spk.badge[lang]}
              </span>
            )}

            <h3
              className={`font-serif ${
                featured ? 'text-base sm:text-xl' : 'text-base sm:text-lg'
              } font-extrabold transition-colors leading-snug line-clamp-1 group-hover:text-sky-600`}
              style={{ color: 'var(--text-main)' }}
              title={spk.name[lang]}
            >
              {spk.mobileName ? (
                <>
                  <span className="sm:hidden">{spk.mobileName[lang]}</span>
                  <span className="hidden sm:inline">{spk.name[lang]}</span>
                </>
              ) : (
                spk.name[lang]
              )}
            </h3>

            <p className="text-xs font-semibold mt-0.5 line-clamp-1 text-sky-700">
              {spk.role[lang]}
            </p>

            {/* Title & Organization Details */}
            <div
              className="mt-2 pt-2 border-t space-y-0.5"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <p
                className="text-xs sm:text-[13px] font-medium leading-snug line-clamp-1"
                style={{ color: 'var(--text-main)' }}
                title={spk.title[lang]}
              >
                {spk.title[lang]}
              </p>
              <p
                className="text-[11.5px] leading-snug line-clamp-1"
                style={{ color: 'var(--text-muted)' }}
                title={spk.affiliation[lang]}
              >
                {spk.affiliation[lang]}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Topic Pill or Click to View Details */}
      <div
        className="pt-2 border-t flex items-center justify-between"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        {spk.topic ? (
          <span
            className="inline-flex items-center gap-1.5 text-xs font-semibold pl-2.5 pr-2.5 py-1 rounded-r-xl border-l-[3px] border-sky-500 w-full"
            style={{
              backgroundColor: 'rgba(14, 165, 233, 0.08)',
              color: 'var(--text-main)',
            }}
          >
            <BookOpen className="w-3 h-3 text-sky-600 shrink-0" />
            <span className="truncate">{spk.topic[lang]}</span>
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-xl border w-full text-sky-700 bg-sky-50/50 border-sky-100">
            <BookOpen className="w-3 h-3 text-sky-600 shrink-0" />
            <span className="truncate">
              {lang === 'bn' ? 'বিস্তারিত পরিচিতি দেখতে ট্যাপ করুন →' : 'Tap to view scholar details →'}
            </span>
          </span>
        )}
      </div>
    </div>
  );
}

export function Speakers() {
  const { lang, t } = useLanguage();
  const [selectedProfile, setSelectedProfile] = useState<Speaker | Organizer | null>(null);
  const [showAllMobile, setShowAllMobile] = useState(false);
  useScrollLock(Boolean(selectedProfile));

  const featuredSpeakers = SPEAKERS.slice(0, 2);
  const otherSpeakers = SPEAKERS.slice(2);

  return (
    <section
      id="speakers"
      className="py-12 sm:py-16 md:py-20 relative overflow-hidden border-b transition-colors duration-500"
      style={{
        backgroundColor: 'var(--bg-page)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal y={14}>
        <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-9">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-sky-700">
            {t.speakers.sectionTag[lang]}
          </p>
          <h2
            className="font-serif text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight mb-2.5"
            style={{ color: 'var(--text-main)' }}
          >
            {t.speakers.sectionTitle[lang]}
          </h2>

          <p className="text-xs sm:text-sm max-w-lg mx-auto leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            {t.speakers.sectionDesc[lang]}
          </p>
        </div>
        </ScrollReveal>

        {/* --- UNIFIED SPEAKERS GRID (Symmetrical 2 + 3x3 Flow) --- */}
        <div>
          {/* Top Featured Scholars (2-col on Tablet/Desktop, 1-col on Mobile) */}
          <StaggerGroup staggerDelay={0.06} className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {featuredSpeakers.map((spk) => (
              <StaggerItem key={spk.id} className="flex">
                <ScholarCard
                  spk={spk}
                  lang={lang}
                  featured={true}
                  colClass="w-full"
                  onSelect={(s) => setSelectedProfile(s)}
                />
              </StaggerItem>
            ))}
          </StaggerGroup>

          {/* Remaining 9 Eminent Scholars: 3x3 Grid on Desktop, Balanced 2-col on Tablet */}
          <StaggerGroup
            staggerDelay={0.05}
            className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mt-4 sm:mt-5"
          >
            {otherSpeakers.map((spk, idx) => {
              const isOddTabletLast =
                otherSpeakers.length % 2 === 1 && idx === otherSpeakers.length - 1;
              return (
                <StaggerItem
                  key={spk.id}
                  className={`flex ${isOddTabletLast ? 'sm:col-span-2 lg:col-span-1' : ''}`}
                >
                  <ScholarCard
                    spk={spk}
                    lang={lang}
                    featured={false}
                    colClass="w-full"
                    onSelect={(s) => setSelectedProfile(s)}
                  />
                </StaggerItem>
              );
            })}
          </StaggerGroup>

          {/* Mobile Progressive Disclosure for Remaining Scholars */}
          <div className="sm:hidden mt-3.5">
            <AnimatePresence initial={false}>
              {showAllMobile && (
                <m.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.32, ease: EASE_SMOOTH }}
                  className="overflow-hidden"
                >
                  <div className="grid grid-cols-1 gap-3.5 pb-3.5">
                    {otherSpeakers.map((spk) => (
                      <ScholarCard
                        key={spk.id}
                        spk={spk}
                        lang={lang}
                        featured={false}
                        colClass="w-full"
                        onSelect={(s) => setSelectedProfile(s)}
                      />
                    ))}
                  </div>
                </m.div>
              )}
            </AnimatePresence>

            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllMobile((v) => !v)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold border shadow-2xs active:scale-95 transition-all cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--brand-blue-ink)',
                  borderColor: 'var(--border-highlight)',
                }}
              >
                <span>
                  {showAllMobile
                    ? lang === 'bn'
                      ? 'সংক্ষিপ্ত তালিকা দেখুন'
                      : 'Show Fewer Scholars'
                    : lang === 'bn'
                      ? `আরও ${formatNumber(otherSpeakers.length, lang)} জন সম্মানিত আলোচক দেখুন`
                      : `View ${otherSpeakers.length} More Distinguished Scholars`}
                </span>
                {showAllMobile ? (
                  <ChevronUp className="w-4 h-4 text-sky-600" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-sky-600" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* --- ORGANIZERS & LEADERSHIP SUB-SECTION (Unified on same page) --- */}
        <div className="mt-10 sm:mt-14 pt-8 sm:pt-10 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
          <ScrollReveal y={12}>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5 sm:mb-6 text-center sm:text-left">
              <div>
                <p className="mb-1.5 text-xs font-bold uppercase tracking-[0.18em] text-sky-700">
                  {lang === 'bn' ? 'আয়োজক ও তত্ত্বাবধান' : 'Organizers & Leadership'}
                </p>
                <h3
                  className="font-serif text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight"
                  style={{ color: 'var(--text-main)' }}
                >
                  {lang === 'bn' ? 'সার্বিক তত্ত্বাবধান ও পরিচালনা পর্ষদ' : 'Supervision & Governing Leadership'}
                </h3>
              </div>
              <p className="text-xs sm:text-sm font-medium" style={{ color: 'var(--text-muted)' }}>
                {lang === 'bn' ? 'ইক্বরা ইন্টারন্যাশনাল মাদরাসা কর্তৃপক্ষ' : 'Iqra International Madrasah Management'}
              </p>
            </div>
          </ScrollReveal>

          <StaggerGroup staggerDelay={0.06} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {ORGANIZERS.map((org) => (
              <StaggerItem key={org.id} className="flex">
                <div
                  onClick={() => setSelectedProfile(org)}
                  className="w-full catalis-card p-5 flex flex-col justify-between group hover:-translate-y-1 hover:border-sky-400 shadow-lg shadow-sky-950/6 border-sky-300/80 ring-1 ring-sky-400/20 transition-[transform,box-shadow,border-color] duration-300 cursor-pointer"
                >
                  <div>
                    <div className="flex items-center sm:items-start gap-3.5 sm:gap-4 mb-3.5">
                      <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl sm:rounded-[1.3rem] p-1 bg-white ring-2 ring-sky-400/30 shadow-sm shrink-0 transition-[transform,box-shadow] duration-300 group-hover:scale-[1.03] group-hover:ring-sky-500/50 group-hover:shadow-md">
                        <div
                          className={`relative w-full h-full rounded-[0.85rem] sm:rounded-[1rem] overflow-hidden flex items-center justify-center ${
                            org.photo ? '' : 'p-1.5'
                          }`}
                          style={{
                            background:
                              'radial-gradient(circle at 50% 24%, rgba(56, 189, 248, 0.36), rgba(2, 91, 169, 0.1) 70%), var(--bg-surface-subtle)',
                          }}
                        >
                          <SmartImage
                            src={org.photo || '/assets/logo.png'}
                            alt={org.photo ? org.name[lang] : lang === 'bn' ? 'মাদরাসার লোগো' : 'Madrasah logo'}
                            loading="lazy"
                            decoding="async"
                            className={`w-full h-full ${
                              org.photo ? 'object-cover group-hover:scale-105 transition-transform duration-500 ease-out' : 'object-contain'
                            }`}
                            style={org.photo ? { objectPosition: '50% 15%' } : undefined}
                          />
                          <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-sky-950/8 rounded-[0.85rem] sm:rounded-[1rem]" />
                        </div>
                      </div>

                      <div className="min-w-0 flex-1">
                        <span className="inline-block text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider mb-1 bg-[var(--brand-primary)] text-white shadow-2xs">
                          {org.role[lang]}
                        </span>

                        <h4
                          className="font-serif text-base sm:text-lg font-extrabold transition-colors leading-snug line-clamp-1 group-hover:text-sky-600"
                          style={{ color: 'var(--text-main)' }}
                          title={org.name[lang]}
                        >
                          {org.name[lang]}
                        </h4>

                        <p className="text-xs font-semibold mt-0.5 line-clamp-2 text-sky-700">
                          {org.title[lang]}
                        </p>
                      </div>
                    </div>

                    <div
                      className="space-y-1.5 mb-2.5 px-3 py-2 rounded-r-xl border-l-[3px] border-sky-500"
                      style={{ backgroundColor: 'var(--bg-surface-subtle)' }}
                    >
                      <p
                        className="text-xs leading-relaxed font-medium"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {org.affiliation[lang]}
                      </p>
                    </div>
                  </div>

                  <div
                    className="pt-2.5 border-t flex items-center justify-between"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <span className="text-xs font-bold text-sky-800">
                      {lang === 'bn' ? 'বিস্তারিত প্রোফাইল' : 'View Profile'}
                    </span>
                    <span className="text-xs font-bold text-sky-700">
                      {lang === 'bn' ? 'ইক্বরা ইন্টারন্যাশনাল মাদরাসা' : 'Iqra International'}
                    </span>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>

      {/* ================= SCHOLAR / ORGANIZER DETAIL MODAL ================= */}
      <AnimatePresence>
        {selectedProfile && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/70 backdrop-blur-md"
            onClick={() => setSelectedProfile(null)}
          >
            <m.div
              initial={{ opacity: 0, scale: 0.94, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 15 }}
              transition={{ duration: 0.22, ease: EASE_SMOOTH }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md max-h-[94dvh] bg-white border border-slate-200/90 rounded-3xl overflow-hidden shadow-2xl flex flex-col text-slate-900"
            >
              {/* Portrait Stage: square photo shown in full, face-safe focus */}
              <div className="relative w-full aspect-square max-h-[52dvh] bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 overflow-hidden shrink-0">
                {'photo' in selectedProfile && selectedProfile.photo ? (
                  <SmartImage
                    src={selectedProfile.photo}
                    alt={selectedProfile.name[lang]}
                    className="w-full h-full object-cover"
                    style={{ objectPosition: '50% 18%' }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="font-serif font-bold text-6xl text-sky-300/80">
                      {selectedProfile.name[lang].split(' ').slice(-1)[0][0]}
                    </span>
                  </div>
                )}

                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-slate-950/45 to-transparent" />
                <button
                  type="button"
                  onClick={() => setSelectedProfile(null)}
                  className="absolute top-3 right-3 z-10 p-2 rounded-full bg-slate-950/55 hover:bg-slate-950/80 backdrop-blur-md text-white border border-white/20 transition cursor-pointer"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Compact bottom scrim keeps the face clear */}
                <div className="absolute inset-x-0 bottom-0 pt-14 pb-4 px-5 bg-gradient-to-t from-slate-950/95 via-slate-950/60 to-transparent text-white">
                  {selectedProfile.badge && (
                    <span className="inline-block text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider mb-1.5 bg-sky-400/25 text-sky-100 border border-sky-300/40">
                      {selectedProfile.badge[lang]}
                    </span>
                  )}
                  <h3 className="font-serif text-lg sm:text-2xl font-extrabold leading-tight text-white">
                    {selectedProfile.name[lang]}
                  </h3>
                  <p className="text-xs sm:text-sm text-sky-200 font-semibold mt-0.5">
                    {selectedProfile.role[lang]}
                  </p>
                </div>
              </div>

              {/* Body */}
              <div
                data-lenis-prevent
                className="p-4 sm:p-5 space-y-2.5 flex-1 min-h-0 overflow-y-auto overscroll-contain bg-white"
              >
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 flex items-center gap-1.5 mb-1.5">
                    <Award className="w-3.5 h-3.5 text-sky-600" />
                    {lang === 'bn' ? 'পদবী ও দায়িত্ব' : 'Title & Position'}
                  </span>
                  <p className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                    {selectedProfile.title[lang]}
                  </p>
                </div>

                {selectedProfile.affiliation[lang] && (
                  <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-200/70">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 flex items-center gap-1.5 mb-1.5">
                      <Building2 className="w-3.5 h-3.5 text-sky-600" />
                      {lang === 'bn' ? 'পরিচিতি ও কর্মস্থল' : 'Affiliation & Distinction'}
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-sky-950 leading-relaxed">
                      {selectedProfile.affiliation[lang]}
                    </p>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="px-5 sm:px-6 py-3.5 bg-slate-50 border-t border-slate-200/80 flex items-center justify-between">
                <span className="text-[11px] font-semibold text-slate-500 flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-sky-600" />
                  {'topic' in selectedProfile
                    ? (lang === 'bn' ? 'সম্মানিত আলোচক ও মেহমান' : 'Distinguished Scholar')
                    : (lang === 'bn' ? 'আয়োজক ও তত্ত্বাবধায়ক' : 'Organizer & Leadership')}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProfile(null)}
                  className="px-5 py-2 rounded-full text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white transition cursor-pointer"
                >
                  {lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
                </button>
              </div>
            </m.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
