'use client';

import React from 'react';
import { Copy, Check, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { displayPhone } from '@/lib/phone';
import { usePhoneCopy } from '@/lib/usePhoneCopy';
import { SITE } from '@/content/site';
import { ScrollReveal, StaggerGroup, StaggerItem } from './ScrollReveal';

export function Support() {
  const { lang, t } = useLanguage();
  const { status, copyPhone } = usePhoneCopy();

  return (
    <section
      id="support"
      className="py-12 sm:py-16 md:py-20 relative overflow-hidden border-t bg-islamic-pattern transition-colors duration-500"
      style={{
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal y={14}>
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-sky-700">
              {t.support.sectionTag[lang]}
            </p>
            <h2
              className="font-serif text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight mb-2.5"
              style={{ color: 'var(--text-main)' }}
            >
              {t.support.sectionTitle[lang]}
            </h2>
            <p className="text-xs sm:text-sm max-w-xl mx-auto leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {t.support.sectionDesc[lang]}
            </p>
          </div>
        </ScrollReveal>

        {/* Donation Cards */}
        <StaggerGroup staggerDelay={0.09} className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8 max-w-3xl mx-auto">
          {/* bKash */}
          <StaggerItem className="flex">
          <div className="w-full catalis-card p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-base font-bold text-sky-700">
                  {lang === 'bn' ? 'বিকাশ' : 'bKash'}
                </span>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-sky-500/10 text-sky-700 border border-sky-300/40">
                  {SITE.donation.accountType[lang]}
                </span>
              </div>
              <p className="text-3xl font-black font-mono tracking-normal select-all mb-2" style={{ color: 'var(--text-main)' }}>
                {displayPhone(SITE.donation.bkash, lang)}
              </p>
              <p className="text-xs mb-6 font-medium" style={{ color: 'var(--text-muted)' }}>
                {SITE.donation.note[lang]}
              </p>
            </div>

            <button
              disabled={status?.state === 'pending'}
              onClick={() => copyPhone(SITE.donation.bkash, 'bkash')}
              className="w-full py-3 px-6 rounded-full font-bold text-xs sm:text-sm bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200 transition flex items-center justify-center gap-2 active:scale-95 shadow-2xs"
            >
              {status?.key === 'bkash' && status.state === 'copied' ? (
                <>
                  <Check className="w-4 h-4 text-sky-600" />
                  <span className="text-sky-700">{t.support.copied[lang]}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>{status?.state === 'pending' ? (lang === 'bn' ? 'কপি হচ্ছে…' : 'Copying…') : t.support.copyBtn[lang]}</span>
                </>
              )}
            </button>
          </div>
          </StaggerItem>

          {/* Rocket */}
          <StaggerItem className="flex">
          <div className="w-full catalis-card p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-base font-bold text-sky-700">
                  {t.support.rocketLabel[lang]}
                </span>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-sky-500/10 text-sky-700 border border-sky-300/40">
                  {SITE.donation.accountType[lang]}
                </span>
              </div>
              <p className="text-3xl font-black font-mono tracking-normal select-all mb-2" style={{ color: 'var(--text-main)' }}>
                {displayPhone(SITE.donation.bkash, lang)}
                <span className="text-sky-700">{lang === 'bn' ? '-৪' : '-4'}</span>
              </p>
              <p className="text-xs mb-6 font-medium" style={{ color: 'var(--text-muted)' }}>
                {SITE.donation.rocketNote[lang]}
              </p>
            </div>

            <button
              disabled={status?.state === 'pending'}
              onClick={() => copyPhone(SITE.donation.rocket, 'rocket')}
              className="w-full py-3 px-6 rounded-full font-bold text-xs sm:text-sm bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200 transition flex items-center justify-center gap-2 active:scale-95 shadow-2xs cursor-pointer"
            >
              {status?.key === 'rocket' && status.state === 'copied' ? (
                <>
                  <Check className="w-4 h-4 text-sky-600" />
                  <span className="text-sky-700">{t.support.copied[lang]}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>{status?.state === 'pending' ? (lang === 'bn' ? 'কপি হচ্ছে…' : 'Copying…') : t.support.copyBtn[lang]}</span>
                </>
              )}
            </button>
          </div>
          </StaggerItem>
        </StaggerGroup>

        <p role="status" className="text-sm text-center mb-4" style={{ color: 'var(--brand-blue-ink)' }}>
          {status?.state === 'copied' && t.support.copied[lang]}
          {status?.state === 'error' && (lang === 'bn'
            ? 'কপি করা যায়নি। উপরের নম্বরটি চেপে ধরে নির্বাচন করে কপি করুন।'
            : 'Copy failed. Select the number above and copy it manually.')}
        </p>

        {/* Security Note */}
        <ScrollReveal y={10} delay={0.1}>
          <div className="flex items-center justify-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
            <ShieldCheck className="w-4 h-4 text-sky-600" />
            <span>
              {lang === 'bn'
                ? 'সকল অনুদান সরাসরি মাদরাসা ও মাহফিলের দায়িত্বশীলদের অ্যাকাউন্টে গৃহীত হয়।'
                : 'All donations are directly received by the madrasah authorities.'}
            </span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
