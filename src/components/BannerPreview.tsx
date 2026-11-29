'use client';

import React, { useState } from 'react';
import {
  Download,
  Share2,
  Check,
  ZoomIn,
  PhoneCall,
} from 'lucide-react';
import { OFFICIAL_POSTER, sharePoster } from '@/lib/poster';
import { SITE } from '@/content/site';
import { displayPhone, phoneHref } from '@/lib/phone';
import { useLanguage } from '@/context/LanguageContext';
import { ScrollReveal } from './ScrollReveal';
import { SmartImage } from './SmartImage';

interface BannerPreviewProps {
  onOpenLightbox: () => void;
}

export function BannerPreview({ onOpenLightbox }: BannerPreviewProps) {
  const { lang } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [imageError, setImageError] = useState(false);

  const handleShare = async () => {
    if (sharing) return;
    setSharing(true);
    setFeedback('');
    try {
      const result = await sharePoster(lang);
      setCopied(result === 'copied');
      setFeedback(
        result === 'copied'
          ? lang === 'bn'
            ? 'পোস্টারের লিংক কপি হয়েছে'
            : 'Poster link copied'
          : lang === 'bn'
            ? 'পোস্টার শেয়ার হয়েছে'
            : 'Poster shared'
      );
    } catch (error) {
      if ((error as Error).name !== 'AbortError') {
        setFeedback(
          lang === 'bn'
            ? 'শেয়ার করা যায়নি। পোস্টার ডাউনলোড করে শেয়ার করুন।'
            : 'Sharing failed. Download the poster to share it.'
        );
      }
    } finally {
      setSharing(false);
    }
  };

  const renderShareContent = (iconClass: string) =>
    copied ? (
      <>
        <Check className={`${iconClass} text-sky-600 shrink-0`} />
        <span className="text-sky-600">{lang === 'bn' ? 'কপি হয়েছে!' : 'Copied!'}</span>
      </>
    ) : (
      <>
        <Share2 className={`${iconClass} text-sky-600 shrink-0`} />
        <span>{lang === 'bn' ? 'শেয়ার করুন' : 'Share'}</span>
      </>
    );

  return (
    <section
      id="banner"
      className="py-12 sm:py-16 md:py-20 relative overflow-hidden border-b transition-colors duration-500"
      style={{
        background: 'linear-gradient(180deg, #ffffff 0%, var(--bg-page) 100%)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <p
        role="status"
        className={feedback ? 'mb-4 text-center text-xs font-semibold text-sky-700 px-4' : 'sr-only'}
      >
        {feedback}
      </p>

      {/* Subtle Ambient Radial Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[360px] rounded-full opacity-65"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(14, 165, 233, 0.12) 0%, rgba(2, 91, 169, 0.05) 48%, transparent 72%)',
          }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mobile / Tablet Header (< lg) — preserved intact */}
        <ScrollReveal y={14} className="lg:hidden">
          <div className="text-center max-w-xl mx-auto mb-7">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-sky-700">
              {lang === 'bn' ? 'আনুষ্ঠানিক পোস্টার' : 'Official Poster'}
            </p>
            <h2
              className="font-serif text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight mb-2"
              style={{ color: 'var(--text-main)' }}
            >
              {lang === 'bn' ? 'মাহফিলের মূল পোস্টার' : 'Official Mahfil Poster'}
            </h2>
            <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {lang === 'bn'
                ? 'পোস্টারে ক্লিক করে বড় করে পড়ুন অথবা ডাউনলোড ও শেয়ার করুন।'
                : 'Click the poster to zoom in and read clearly, or download and share.'}
            </p>
          </div>
        </ScrollReveal>

        {/* Responsive Container: Centered card on < lg, Horizontal Exhibition Split on lg+ */}
        <ScrollReveal y={16}>
          <div
            className="max-w-5xl mx-auto lg:rounded-[2rem] lg:bg-white lg:border lg:shadow-xl lg:shadow-sky-950/6 lg:overflow-hidden lg:grid lg:grid-cols-12 lg:items-stretch"
            style={{ borderColor: 'var(--border-card)' }}
          >
            {/* Desktop Left Column (lg+): Editorial Story & Actions */}
            <div className="hidden lg:flex lg:col-span-6 p-9 xl:p-12 flex-col justify-between">
              <div>
                <p className="mb-2.5 text-xs font-bold uppercase tracking-[0.18em] text-sky-700">
                  {lang === 'bn' ? 'আনুষ্ঠানিক পোস্টার' : 'Official Poster'}
                </p>
                <h2
                  className="font-serif text-3xl xl:text-4xl font-extrabold tracking-tight leading-tight mb-3.5"
                  style={{ color: 'var(--text-main)' }}
                >
                  {lang === 'bn' ? 'মাহফিলের মূল পোস্টার' : 'Official Mahfil Poster'}
                </h2>
                <p className="text-sm xl:text-[15px] leading-relaxed mb-7" style={{ color: 'var(--text-muted)' }}>
                  {lang === 'bn'
                    ? 'মাহফিলের পূর্ণাঙ্গ সময়সূচি ও আমন্ত্রিত ওলামায়ে কেরামের তালিকা সংবলিত মূল পোস্টার। ছবিতে ক্লিক করে বড় করে পড়ুন অথবা ডাউনলোড করে পরিচিতদের কাছে দাওয়াত পৌঁছে দিন।'
                    : 'The complete official poster featuring the full lineup of scholars. Click the poster to zoom in and read clearly, or download a copy to share the invitation.'}
                </p>

                <div className="space-y-2.5 max-w-sm">
                  <a
                    href={OFFICIAL_POSTER.src}
                    download={OFFICIAL_POSTER.filename}
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-2xl font-bold text-sm text-white shadow-sm hover:shadow-md active:scale-98 transition-all"
                    style={{ background: 'var(--primary-gradient)' }}
                  >
                    <Download className="w-4 h-4 text-sky-100 shrink-0" />
                    <span>{lang === 'bn' ? 'পোস্টার ডাউনলোড করুন' : 'Download Full Poster'}</span>
                  </a>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={handleShare}
                      disabled={sharing}
                      className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl font-bold text-xs xl:text-sm border bg-white hover:bg-sky-50/60 active:scale-98 transition-all cursor-pointer"
                      style={{ borderColor: 'var(--border-card)', color: 'var(--text-main)' }}
                    >
                      {renderShareContent('w-4 h-4')}
                    </button>

                    <button
                      type="button"
                      onClick={onOpenLightbox}
                      className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl font-bold text-xs xl:text-sm border bg-white hover:bg-sky-50/60 active:scale-98 transition-all cursor-pointer"
                      style={{ borderColor: 'var(--border-card)', color: 'var(--text-main)' }}
                    >
                      <ZoomIn className="w-4 h-4 text-sky-600 shrink-0" />
                      <span>{lang === 'bn' ? 'জুম করে পড়ুন' : 'Zoom View'}</span>
                    </button>
                  </div>
                </div>
              </div>

              <div
                className="pt-6 mt-8 border-t flex items-center justify-between gap-3 text-xs"
                style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
              >
                <span>{lang === 'bn' ? 'ইক্বরা ইন্টারন্যাশনাল মাদরাসা' : 'Iqra International Madrasah'}</span>
                <a
                  href={phoneHref(SITE.phones[1])}
                  className="inline-flex items-center gap-1.5 font-semibold text-sky-700 hover:text-sky-900 transition-colors"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>{displayPhone(SITE.phones[1], lang)}</span>
                </a>
              </div>
            </div>

            {/* Right Column on Desktop (Exhibition Backdrop) / Centered Gallery Card on Mobile */}
            <div
              className="lg:col-span-6 lg:bg-islamic-pattern lg:border-l lg:p-7 xl:p-9 flex items-center justify-center"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <figure
                className="w-full max-w-md lg:max-w-[390px] mx-auto rounded-3xl bg-white p-3 sm:p-4 lg:p-3 border shadow-xl shadow-sky-950/10"
                style={{ borderColor: 'var(--border-card)' }}
              >
                <button
                  type="button"
                  onClick={onOpenLightbox}
                  aria-label={lang === 'bn' ? 'পোস্টার বড় করে দেখুন' : 'Zoom full poster'}
                  className="group relative block w-full overflow-hidden rounded-2xl bg-slate-50 cursor-zoom-in text-left"
                >
                  <SmartImage
                    src={OFFICIAL_POSTER.src}
                    width={OFFICIAL_POSTER.width}
                    height={OFFICIAL_POSTER.height}
                    onError={() => setImageError(true)}
                    alt="Iqra Mahfil 2026 Official Poster"
                    className="block w-full h-auto rounded-2xl transition-transform duration-500 ease-out group-hover:scale-[1.012]"
                  />
                  {imageError && (
                    <span role="alert" className="absolute inset-0 grid place-content-center bg-white p-4 text-center text-xs">
                      {lang === 'bn' ? 'পোস্টার লোড হয়নি। পেজটি আবার খুলুন।' : 'Poster failed to load. Reload the page.'}
                    </span>
                  )}
                </button>

                {/* Mobile / Tablet Action Bar (< lg) — kept intact */}
                <figcaption
                  className="lg:hidden mt-3.5 pt-3 border-t grid grid-cols-2 sm:grid-cols-3 gap-2"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <a
                    href={OFFICIAL_POSTER.src}
                    download={OFFICIAL_POSTER.filename}
                    className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3.5 rounded-xl font-bold text-xs text-white shadow-xs hover:shadow-sm active:scale-98 transition-all"
                    style={{ background: 'var(--primary-gradient)' }}
                  >
                    <Download className="w-3.5 h-3.5 text-sky-100 shrink-0" />
                    <span>{lang === 'bn' ? 'ডাউনলোড করুন' : 'Download'}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleShare}
                    disabled={sharing}
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3.5 rounded-xl font-bold text-xs border bg-white hover:bg-sky-50/50 active:scale-98 transition-all cursor-pointer"
                    style={{ borderColor: 'var(--border-card)', color: 'var(--text-main)' }}
                  >
                    {renderShareContent('w-3.5 h-3.5')}
                  </button>

                  <button
                    type="button"
                    onClick={onOpenLightbox}
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3.5 rounded-xl font-bold text-xs border bg-white hover:bg-sky-50/50 active:scale-98 transition-all cursor-pointer"
                    style={{ borderColor: 'var(--border-card)', color: 'var(--text-main)' }}
                  >
                    <ZoomIn className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                    <span>{lang === 'bn' ? 'জুম করুন' : 'Zoom View'}</span>
                  </button>
                </figcaption>
              </figure>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
