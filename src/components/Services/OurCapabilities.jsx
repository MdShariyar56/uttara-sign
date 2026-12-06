"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Lightbulb,
  DraftingCompass,
  Layers3,
  ScanLine,
  Sparkles,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "OUR CAPABILITIES",
    headingStart: "From Creative Ideas to",
    headingHighlight: " Real Signage.",
    description:
      "Great signage is more than just a design. It takes thoughtful planning, suitable materials and attention to every detail.",
    imageAlt: "Signage design and production workspace",
    imageEyebrow: "BUILT AROUND YOUR VISION",
    imageHeading: "Every Detail Has a Purpose.",
    imageDescription:
      "Bringing design, creativity and visual communication together.",
    badgeTitle: "Design Focused",
    badgeSubtitle: "Thoughtful approach",
    listHeading: "What Goes Into Our Work",
    listSubheading:
      "A closer look at the creative elements behind signage solutions.",
    ctaLabel: "Discuss Your Project",
    capabilities: [
      {
        number: "01",
        title: "Creative Concept",
        description:
          "Every signage project starts with an idea. We explore visual directions that align with your brand identity and purpose.",
        icon: Lightbulb,
      },
      {
        number: "02",
        title: "Design & Planning",
        description:
          "Thoughtful design planning helps turn creative ideas into clear, practical signage concepts.",
        icon: DraftingCompass,
      },
      {
        number: "03",
        title: "Material Selection",
        description:
          "Explore suitable materials, textures and finishes based on the style and requirements of your signage.",
        icon: Layers3,
      },
      {
        number: "04",
        title: "Detail & Finishing",
        description:
          "Attention to visual details and finishing helps create a clean and professional final presentation.",
        icon: ScanLine,
      },
    ],
  },
  বাংলা: {
    eyebrow: "আমাদের সক্ষমতা",
    headingStart: "সৃজনশীল ভাবনা থেকে",
    headingHighlight: " বাস্তব সাইনেজে রূপান্তর।",
    description:
      "একটি চমৎকার সাইনেজ শুধু ডিজাইনের মধ্যেই সীমাবদ্ধ নয়—এর পেছনে থাকে সুচিন্তিত পরিকল্পনা, উপযুক্ত ম্যাটেরিয়াল নির্বাচন এবং প্রতিটি খুঁটিনাটির প্রতি যত্ন।",
    imageAlt: "সাইনেজ ডিজাইন ও প্রোডাকশন ওয়ার্কস্পেস",
    imageEyebrow: "আপনার ভাবনাকে কেন্দ্র করে তৈরি",
    imageHeading: "প্রতিটি খুঁটিনাটির পেছনে রয়েছে উদ্দেশ্য।",
    imageDescription:
      "ডিজাইন, সৃজনশীলতা এবং ভিজ্যুয়াল কমিউনিকেশনের সমন্বয়।",
    badgeTitle: "ডিজাইন-কেন্দ্রিক",
    badgeSubtitle: "সুচিন্তিত কর্মপদ্ধতি",
    listHeading: "আমাদের কাজের মূল উপাদান",
    listSubheading:
      "প্রতিটি সাইনেজ সলিউশনের পেছনের সৃজনশীল ধাপগুলো কাছ থেকে দেখুন।",
    ctaLabel: "আপনার প্রজেক্ট নিয়ে কথা বলুন",
    capabilities: [
      {
        number: "০১",
        title: "সৃজনশীল ধারণা",
        description:
          "প্রতিটি সাইনেজ প্রজেক্ট শুরু হয় একটি আইডিয়া দিয়ে। আমরা এমন ভিজ্যুয়াল দিকনির্দেশনা খুঁজি যা আপনার ব্র্যান্ড পরিচয় ও উদ্দেশ্যের সাথে মানানসই।",
        icon: Lightbulb,
      },
      {
        number: "০২",
        title: "ডিজাইন ও পরিকল্পনা",
        description:
          "সুচিন্তিত ডিজাইন পরিকল্পনা সৃজনশীল ভাবনাগুলোকে স্পষ্ট ও কার্যকর সাইনেজ কনসেপ্টে রূপ দেয়।",
        icon: DraftingCompass,
      },
      {
        number: "০৩",
        title: "ম্যাটেরিয়াল নির্বাচন",
        description:
          "আপনার সাইনেজের ধরন ও চাহিদা অনুযায়ী উপযুক্ত ম্যাটেরিয়াল, টেক্সচার এবং ফিনিশিং নির্ধারণ করা হয়।",
        icon: Layers3,
      },
      {
        number: "০৪",
        title: "খুঁটিনাটি কাজ ও ফিনিশিং",
        description:
          "দৃশ্যমান প্রতিটি সূক্ষ্ম অংশ ও ফিনিশিংয়ের প্রতি মনোযোগ একটি পরিচ্ছন্ন ও প্রফেশনাল চূড়ান্ত রূপ তৈরি করে।",
        icon: ScanLine,
      },
    ],
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function OurCapabilities() {
  const [lang, setLang] = useState("EN");

  useEffect(() => {
    const savedLang = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (savedLang === "EN" || savedLang === "বাংলা") {
      setLang(savedLang);
    }

    const handleLangChange = (event) => {
      const nextLang = event?.detail;
      if (nextLang === "EN" || nextLang === "বাংলা") {
        setLang(nextLang);
      }
    };

    const handleStorageChange = (event) => {
      if (
        event.key === LANGUAGE_STORAGE_KEY &&
        (event.newValue === "EN" || event.newValue === "বাংলা")
      ) {
        setLang(event.newValue);
      }
    };

    window.addEventListener("uttara-language-change", handleLangChange);
    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("uttara-language-change", handleLangChange);
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const t = content[lang] || content.EN;

  return (
    <section className="relative overflow-hidden bg-[var(--surface)] py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <motion.div
          key={`header-${lang}`}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-3xl lg:mb-20"
        >
          <span className="mb-5 inline-flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-[var(--brand)]">
            <span className="h-px w-8 bg-[var(--brand)]" />
            {t.eyebrow}
          </span>

          <h2 className="text-3xl font-bold leading-[1.2] tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-[46px]">
            {t.headingStart}
            <span className="text-[var(--brand)]">{t.headingHighlight}</span>
          </h2>

          <p className="mt-6 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-base sm:leading-8">
            {t.description}
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Image Side */}
          <motion.div
            key={`image-${lang}`}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative min-h-[420px] overflow-hidden rounded-2xl sm:min-h-[540px]">
              <Image
                src="https://imglink.cc/cdn/dzkNUt6Csh.jpg"
                alt={t.imageAlt}
                fill
                priority={false}
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9">
                <span className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-white/80">
                  <Sparkles size={15} />
                  {t.imageEyebrow}
                </span>

                <h3 className="max-w-md text-2xl font-bold leading-snug text-white sm:text-3xl">
                  {t.imageHeading}
                </h3>

                <p className="mt-3 max-w-md text-sm leading-6 text-white/75">
                  {t.imageDescription}
                </p>
              </div>
            </div>

            {/* Floating Label */}
            <div className="absolute -right-2 top-7 hidden items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--background)] p-4 shadow-xl sm:flex lg:-right-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--brand)]/10 text-[var(--brand)]">
                <DraftingCompass size={22} />
              </div>
              <div>
                <p className="text-sm font-bold text-[var(--foreground)]">
                  {t.badgeTitle}
                </p>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  {t.badgeSubtitle}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Capabilities List */}
          <div className="flex flex-col justify-center">
            <div className="mb-7">
              <p className="text-sm font-semibold text-[var(--foreground)]">
                {t.listHeading}
              </p>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                {t.listSubheading}
              </p>
            </div>

            <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {t.capabilities.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={`${lang}-${item.number}`}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    className="group flex gap-5 py-7 sm:gap-7"
                  >
                    <span className="pt-1 text-xs font-bold tracking-widest text-[var(--muted)]">
                      {item.number}
                    </span>

                    <div className="flex flex-1 gap-4 sm:gap-5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--background)] text-[var(--muted)] transition-all duration-300 group-hover:bg-[var(--brand)] group-hover:text-white">
                        <Icon size={21} strokeWidth={1.7} />
                      </div>

                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-[var(--foreground)] transition-colors group-hover:text-[var(--brand)] sm:text-xl">
                          {item.title}
                        </h3>

                        <p className="mt-2 max-w-lg text-sm leading-7 text-[var(--muted)]">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      size={19}
                      className="mt-1 shrink-0 text-[var(--muted)] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--brand)]"
                    />
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-9">
              <Link
                href="/get-a-quote"
                className="inline-flex items-center gap-3 rounded-full bg-[var(--brand)] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-red-500/20"
              >
                {t.ctaLabel}
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}