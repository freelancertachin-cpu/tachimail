# TachiMail: SEO সংশোধন ও চূড়ান্ত অডিট (সংস্করণ ২)

আপনার ZIP/ফাইল আলাদা করে এই সেশনে আসেনি, তাই আমার আগের তৈরি প্রজেক্টকেই বেস ধরেছি (শুরু থেকে নয়)। আসল Firebase কনফিগ আর লাইভ সাইট আমি দেখতে পারিনি।

## ১. পুনরায় অডিট: কী ভুল ছিল (আমি নিজে যাচাই করেছি)
| # | সমস্যা | সত্যি? |
|---|---|---|
| 1 | প্রতিটা URL এর HTML এ ১২টা `.page` সেকশন, পুরো সাইট ডুপ্লিকেট (প্রতিটা ফাইল ~৫৮০ KB) | হ্যাঁ, আমার ভুল |
| 2 | বন্ধ `<dialog>` (সেটিংস, শর্টকাট, QR, রিভিউ) ও টোস্ট প্রতিটা পেজে ডুপ্লিকেট হেডিংসহ | হ্যাঁ |
| 3 | Services, Contact, Terms এ H1 এর পরেই সরাসরি H3 (লেভেল লাফ) | হ্যাঁ |
| 4 | ফুটারে H4 (H1/H2 এর পরে লাফ), রিডারে খালি H3 | হ্যাঁ |
| 5 | sitemap এ `lastmod 2026-11-14` (আপনার সময়ে ভবিষ্যৎ) | হ্যাঁ |
| 6 | SW: সব নেভিগেশন এক কী-তে ক্যাশ, অফলাইনে ভুল পেজ | আগের রাউন্ডে ঠিক করেছিলাম, এবার নতুন কাঠামোর জন্য আবার লিখেছি |
| 7 | prerender স্ক্রিপ্ট `<script>` এর ভেতরের লেখাও বদলাতে পারত | হ্যাঁ, ঠিক করা হয়েছে |

## ২. নতুন কাঠামো (মূল সংশোধন)
- **প্রতিটা URL এর HTML এ শুধু নিজের পেজ:** নেভিগেশন, নিজের H1 ও পুরো কন্টেন্ট (প্রি-রেন্ডার করা ইংরেজি লেখা), ফুটার। আর কিছু না। সাইজ: হোম ২৮ KB, About ৩৯ KB, Privacy ২৯ KB, FAQ ২২ KB, Contact ১৭ KB, Services ১৬ KB, Terms ১৫ KB (আগে ৫৮০ KB)।
- **CSS/JS আলাদা, হ্যাশ-নামের ফাইলে** (`/assets/app.*.css`, `app.*.js`), এক বছর ক্যাশ হয়।
- **বাকি পেজ ও ডায়ালগ আলাদা ফাইলে** (`/_p/pages.*.html`): ব্রাউজারের অ্যাপ চালু হওয়ার আগে একবার এনে বসায়, তারপর আগের মতোই তাৎক্ষণিক নেভিগেশন। CSS দিয়ে লুকানো কিছু নেই।
- **`/_p/` robots.txt এ বন্ধ:** তাই ক্রলারের কাছে শুরুর HTML-ই চূড়ান্ত। সে শুধু নিজের পেজের কন্টেন্ট দেখে, ১২ পেজের ডুপ্লিকেট নয়। **ট্রেড-অফ:** Google JS দিয়ে অ্যাপ চালু করতে পারবে না, কিন্তু আপনার সব মূল লেখা আগে থেকেই HTML এ আছে, তাই কিছু হারায় না। ফাইলটা খুলে দিতে চাইলে robots.txt থেকে ওই এক লাইন সরালেই হবে।
- **JS বন্ধ বা ফেল করলেও পেজ ব্যবহারযোগ্য:** স্ক্রল-রিভিল ও স্প্ল্যাশ লুকোনো অবস্থায় আটকে থাকে না।
- **শুরুতেই থিম সেট (ফ্ল্যাশ ছাড়া)**: ডার্ক মোডে সাদা ঝলক আর নেই।
- **হেডিং:** প্রতি পেজে ঠিক একটা H1, লেভেল লাফ নেই, খালি হেডিং নেই। কার্ডের শিরোনাম H2 হয়েছে, দেখতে আগের মতোই। ফুটার হেডিং H2, রিডারের বিষয়লাইন `role=heading`।
- **ডিজাইন অক্ষত:** আগের পুরো-ডকুমেন্ট বিল্ডের সাথে স্ক্রিনশট পিক্সেল-তুলনায় ১০টি দৃশ্যে ০.০০০% ফারাক। আপনার আসল আগের ফাইলের সাথে ফারাক ০.০০–০.১৯% (শুধু "Features" নাম বদলে "Services" হওয়ার কারণে)।

## ৩. মেটাডেটা ও স্ট্রাকচার্ড ডেটা
প্রতি রুটে আলাদা title, description, canonical, robots, Open Graph (শিরোনাম, বিবরণ, ছবি), Twitter Card ও JSON-LD (Organization, WebSite, WebPage, AboutPage, ContactPage, BreadcrumbList)। FAQPage schema ইচ্ছা করে নেই। ফোন, ঠিকানা, রেটিং, রিভিউ কোনোটাই schema তে নেই (টেস্ট করে যাচাই)।

## ৪. Sitemap ও robots
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://tachimail.web.app/</loc>
  </url>
  <url>
    <loc>https://tachimail.web.app/about/</loc>
  </url>
  <url>
    <loc>https://tachimail.web.app/services/</loc>
  </url>
  <url>
    <loc>https://tachimail.web.app/faq/</loc>
  </url>
  <url>
    <loc>https://tachimail.web.app/contact/</loc>
  </url>
  <url>
    <loc>https://tachimail.web.app/privacy/</loc>
    <lastmod>2026-11-07</lastmod>
  </url>
  <url>
    <loc>https://tachimail.web.app/terms/</loc>
    <lastmod>2026-11-07</lastmod>
  </url>
</urlset>
```
`lastmod` শুধু Privacy ও Terms এ (পেজেই লেখা "Last updated: 7 November 2026"), বাকিগুলোতে জানা তারিখ নেই বলে বাদ।
```
# TachiMail: all public pages may be crawled.
# There are no accounts, dashboards or private server routes on this site;
# inboxes live only in the visitor's own browser.
User-agent: *
Allow: /
Disallow: /_p/

Sitemap: https://tachimail.web.app/sitemap.xml
```

## ৫. firebase.json
```json
{
  "hosting": {
    "public": "public",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "cleanUrls": true,
    "trailingSlash": true,
    "redirects": [
      {
        "source": "/features",
        "destination": "/services/",
        "type": 301
      },
      {
        "source": "/features/",
        "destination": "/services/",
        "type": 301
      },
      {
        "source": "/about-us",
        "destination": "/about/",
        "type": 301
      },
      {
        "source": "/contact-us",
        "destination": "/contact/",
        "type": 301
      }
    ],
    "headers": [
      {
        "source": "**/*.html",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "public, max-age=0, must-revalidate"
          }
        ]
      },
      {
        "source": "/",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "public, max-age=0, must-revalidate"
          }
        ]
      },
      {
        "source": "/sw.js",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "no-cache"
          }
        ]
      },
      {
        "source": "/_p/**",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "public, max-age=31536000, immutable"
          }
        ]
      },
      {
        "source": "/assets/**",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "public, max-age=31536000, immutable"
          }
        ]
      },
      {
        "source": "/*.@(png|ico)",
        "headers": [
          {
            "key": "Cache-Control",
            "value": "public, max-age=604800"
          }
        ]
      },
      {
        "source": "/manifest.webmanifest",
        "headers": [
          {
            "key": "Content-Type",
            "value": "application/manifest+json"
          },
          {
            "key": "Cache-Control",
            "value": "public, max-age=86400"
          }
        ]
      },
      {
        "source": "**",
        "headers": [
          {
            "key": "X-Content-Type-Options",
            "value": "nosniff"
          },
          {
            "key": "Referrer-Policy",
            "value": "strict-origin-when-cross-origin"
          },
          {
            "key": "X-Frame-Options",
            "value": "SAMEORIGIN"
          }
        ]
      }
    ]
  }
}
```
**সীমাবদ্ধতা:** আপনার আসল firebase.json আমি দেখিনি, লাইভ কনফিগ **যাচাই হয়নি**। এটা নতুন লেখা। আপনার পুরোনোটায় আলাদা rewrite বা হেডার থাকলে মিলিয়ে নিন। `trailingSlash: true`, `redirects` ও `/_p/**`, `/assets/**` এর ক্যাশ হেডার অবশ্যই রাখবেন। আমি স্থানীয় সার্ভারে এই নিয়মগুলোর নকল চালিয়েছি, আসল Firebase এ নয়।

## ৬. Contact তথ্য (আমি কিছু বদলাইনি)
Contact পেজে আছে: ইমেইল `tachimail10@gmail.com`, ফোন `01877-822578` ও `01313632436`, WhatsApp `01790735166`, দুটি Facebook পেজ, Instagram।
**আপনার নিশ্চিত করা দরকার:** দুটি ফোন নম্বরের কোনটা আসল (আগে আপনি বলেছিলেন কল নম্বর 01313632436)। schema তে শুধু ইমেইল ও Instagram/Facebook লিংক আছে, কোনো ফোন বা WhatsApp নম্বর নেই। নম্বর ঠিক হলে বললে যোগ করব।

## ৭. টেস্ট ফলাফল (সত্যিকারের ফলাফল, স্থানীয় সার্ভারে Chromium দিয়ে)
| # | টেস্ট | ফল |
|---|---|---|
| 1 | প্রতিটা পাবলিক URL সরাসরি খোলা (৭টি + 404) | PASS |
| 2 | শুরুর HTML এ শুধু নিজের সেকশন, ডায়ালগ নেই, অন্য পেজের id নেই | PASS (৭টি রুটেই) |
| 3 | প্রতি পেজে ঠিক ১টি H1, নিজের লেখা, রুটগুলোর মধ্যে আলাদা | PASS |
| 4 | হেডিং ক্রমে লাফ নেই, খালি হেডিং নেই | PASS |
| 5 | title (১৫–৬৫ অক্ষর) ও description (৭০–১৬৫) ঠিক ও অনন্য | PASS |
| 6 | canonical, robots, OG, Twitter | PASS |
| 7 | JSON-LD বৈধ, ফোন/ঠিকানা/রেটিং নেই | PASS |
| 8 | sitemap XML বৈধ, ৭টি ইউনিক https URL, ভবিষ্যৎ lastmod নেই | PASS |
| 9 | robots.txt | PASS |
| 10 | সব অভ্যন্তরীণ href/src URL 200 | PASS |
| 11 | JS বন্ধ রেখে কন্টেন্ট দৃশ্যমান | PASS (হোম, FAQ, About) |
| 12 | `/_p/` ব্লক থাকলে পেজ ঠিক, কোনো JS এরর নেই | PASS |
| 13 | অ্যাপ চালু: ১২ পেজ ও ডায়ালগ বসে, ১টি দৃশ্যমান সেকশন, ১টি H1, কোনো কনসোল এরর নেই | PASS (৭টি রুট) |
| 14 | SPA ক্লিক (URL, title, canonical বদলায়), Back, Forward | PASS |
| 15 | পুরোনো `#/…` লিংক | PASS (about, features, contact, home) |
| 16 | বাংলা/ইংরেজি পরিবর্তন, থিম বদল ও রিলোডের পর টিকে থাকা | PASS |
| 17 | ইমেইল ঠিকানা তৈরি, ইনবক্স রিফ্রেশে মেইল, কপি, QR (প্রোভাইডার API মক করে) | PASS |
| 18 | মোবাইল ৩৭৫/৩৯০px, পাশে স্ক্রল নেই | PASS |
| 19 | PWA: SW শেল ক্যাশ, API কখনো ক্যাশ হয় না, অফলাইনে /, /faq/, /about/ ঠিক পেজ দেখায় | PASS |
| 20 | পুরোনো সুইট (ফাংশনাল, v5, v5.1, PWA, ৭২ রুট, ৩২০–১৬০০px ওভারফ্লো) | PASS (শুধু একটি পুরোনো মিথ্যা সতর্কতা: বাংলা লেখায় ব্র্যান্ড-নাম "TachiMail") |
| 21 | কীবোর্ড: Tab এ নেভ লিংক পৌঁছায় | PASS (শুধু একটি ক্রম-পরীক্ষা) |
| 22 | অ্যাক্সেস না থাকা প্রাইভেট কন্টেন্ট প্রকাশ | PASS (কোনো অ্যাকাউন্ট/প্রাইভেট রুট নেই, JSON-LD তে ব্যক্তিগত তথ্য নেই) |
| 23 | **আসল Firebase এ ডিপ্লয়, লাইভ হেডার/রিডিরেক্ট** | NOT TESTED |
| 24 | **Google Search Console, Rich Results Test, ইনডেক্সিং** | NOT TESTED |
| 25 | **আসল মেইল সার্ভার (NenzMail, mail.tm, GuerrillaMail)** | NOT TESTED (স্যান্ডবক্সে ব্লক) |
| 26 | **আসল ফোন/ডিভাইস, Lighthouse/Core Web Vitals স্কোর** | NOT TESTED |
| 27 | **কমানো-মোশন সেটিং ও স্ক্রিন রিডার ম্যানুয়াল পরীক্ষা** | NOT TESTED (শুধু কোডে সমর্থন আছে) |

## ৮. পাবলিক URL
`/`, `/about/`, `/services/`, `/faq/`, `/contact/`, `/privacy/`, `/terms/` (`/features/` থেকে `/services/` এ 301)। ভুল ঠিকানায় 404 + noindex। Login/Sign Up পেজ নেই, কারণ সাইটে অ্যাকাউন্ট সিস্টেম নেই।

## ৯. ডিপ্লয়
```
firebase login
firebase deploy --only hosting    # এই ফোল্ডার থেকে, যেখানে firebase.json আছে
```
ডিপ্লয়ের পর `/about/`, `/faq/`, `/sitemap.xml`, `/robots.txt` খুলে দেখুন; ক্যাশে পুরোনো সংস্করণ থাকলে একবার Ctrl+Shift+R। পুরোনো SW নিজে নতুনে বদলে যাবে (ক্যাশ নাম বদলেছে)।

## ১০. বাকি ম্যানুয়াল কাজ
1. Search Console এ `https://tachimail.web.app/` যোগ ও ভেরিফাই (HTML ট্যাগ দিলে আমাকে দিন, বসিয়ে দেব), sitemap জমা, ৭টি URL এ "Request indexing"।
2. ডিপ্লয়ের পর Rich Results Test ও URL Inspection এ হোম ও Contact দেখে নেওয়া।
3. ফোন নম্বর নিশ্চিত করা (৬ নম্বর অংশ)।
4. আপনার আসল firebase.json থাকলে ৫ নম্বরের সাথে মেলানো।
5. Sitelinks Google নিজে বেছে নেয়, সময় লাগে, গ্যারান্টি নেই।
