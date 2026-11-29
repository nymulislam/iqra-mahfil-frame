# ইক্বরা মাহফিল ২০২৬ — পোর্টাল ও ফটো ফ্রেম স্টুডিও

ইক্বরা ইন্টারন্যাশনাল মাদরাসার বার্ষিক তাফসীরুল কুরআন মাহফিল ২০২৬-এর অফিশিয়াল ওয়েব পোর্টাল ও ফটো ফ্রেম স্টুডিও। এটি Next.js (Static Export) এবং Cloudflare Workers + D1 দিয়ে তৈরি।

## প্রযুক্তি ও কাঠামো

- **ফ্রন্টএন্ড:** Next.js (App Router, `output: 'export'`), React 19, TypeScript (`strict`, `noUnusedLocals`, `noUnusedParameters`), Tailwind CSS v4, Motion (`LazyMotion`)
- **ব্যাকএন্ড ও লাইভ কাউন্টার:** Cloudflare Workers (`worker/live.js`) এবং Cloudflare D1 ডাটাবেস (`/api/live/*`)
- **অফলাইন ও ফ্রেম ইঞ্জিন:** ব্রাউজার Canvas-ভিত্তিক ফটো ফ্রেম স্টুডিও ও PWA Service Worker (`public/sw.js`)

## ফোল্ডার কাঠামো

```text
iqra-mahfil-frame/
├─ src/
│  ├─ app/          Next.js রুট, লেআউট, গ্লোবাল স্টাইল ও থিম প্যালেট
│  ├─ components/   পোর্টালের সেকশনসমূহ ও studio/ ফ্রেম স্টুডিও
│  ├─ content/      বাংলা ও ইংরেজি কনটেন্ট, বক্তা, মাদরাসা ও স্পনসর ডেটা
│  ├─ context/      ভাষা, ফ্রেম মডাল এবং লাইভ ট্র্যাকিং কনটেক্সট
│  └─ lib/          পোস্টার কনফিগ, নম্বর ফরম্যাট, ফোন ও কপি হেল্পার
├─ worker/          Cloudflare Worker (live.js)
├─ public/
│  ├─ assets/       ফন্ট, আইকন, ফ্রেম টেমপ্লেট, পোস্টার, বক্তা ও স্পনসরের ছবি
│  ├─ sw.js         Service Worker
│  ├─ _headers      Cloudflare সিকিউরিটি ও ক্যাশ হেডার
│  └─ manifest.webmanifest
├─ wrangler.jsonc   Workers Static Assets ও D1 কনফিগারেশন
└─ docs/            আর্কিটেকচার, ডিপ্লয়মেন্ট ও রক্ষণাবেক্ষণ গাইড
```

## স্ক্রিপ্টসমূহ

```bash
npm run dev         # লোকাল ডেভেলপমেন্ট সার্ভার
npm run typecheck   # TypeScript টাইপ ও অব্যবহৃত কোড যাচাই
npm run build       # প্রোডাকশন স্ট্যাটিক এক্সপোর্ট (out/)
npm run preview     # Cloudflare Wrangler দিয়ে লোকাল প্রিভিউ
```

## ডেভেলপার

Made by **NAYMUL ISLAM**
