
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Lightbulb,
  PanelsTopLeft,
  Monitor,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "EXPLORE LED SIGNAGE TYPES",
    heading: "Different Ways to",
    highlight: "Make Your Brand Shine.",
    description:
      "Explore different LED signage styles designed for storefronts, commercial spaces and modern brand presentations.",
    exploreLabel: "SIGNAGE TYPE",
    types: [
      {
        icon: Lightbulb,
        number: "01",
        title: "LED Channel Letter Signs",
        description:
          "Dimensional letters enhanced with LED illumination to create a distinctive and eye-catching brand identity.",
        features: [
          "Front or back illumination options",
          "Custom lettering and branding",
          "Suitable for storefronts and buildings",
        ],
        image: "/images/services/led-signage/led-channel-letter.jpg",
        tag: "DIMENSIONAL LIGHTING",
      },
      {
        icon: PanelsTopLeft,
        number: "02",
        title: "LED Light Box Signs",
        description:
          "Illuminated sign panels that display your business name, logo or promotional message with clear visibility.",
        features: [
          "Uniform illuminated appearance",
          "Custom shapes and dimensions",
          "Suitable for indoor and outdoor display",
        ],
        image: "/images/services/led-signage/led-light-box.jpg",
        tag: "ILLUMINATED DISPLAY",
      },
      {
        icon: Monitor,
        number: "03",
        title: "LED Display Signs",
        description:
          "Digital display solutions designed to present dynamic messages, visual content and promotional information.",
        features: [
          "Dynamic visual communication",
          "Content-based presentation",
          "Suitable for selected commercial spaces",
        ],
        image: "/images/services/led-signage/led-display.jpg",
        tag: "DIGITAL VISUALS",
      },
    ],
    bottomTitle: "The Right Sign Makes a Difference",
    bottomDescription:
      "The most suitable LED signage type depends on your branding goals, installation location, viewing distance and project requirements.",
    bottomLabel: "FIND YOUR SIGNAGE STYLE",
  },

  বাংলা: {
    eyebrow: "এলইডি সাইনেজের ধরন দেখুন",
    heading: "বিভিন্নভাবে ফুটিয়ে তুলুন",
    highlight: "আপনার ব্র্যান্ডকে।",
    description:
      "শপফ্রন্ট, বাণিজ্যিক স্থান এবং আধুনিক ব্র্যান্ড উপস্থাপনার জন্য বিভিন্ন ধরনের LED Signage দেখে নিন।",
    exploreLabel: "সাইনেজের ধরন",
    types: [
      {
        icon: Lightbulb,
        number: "০১",
        title: "এলইডি চ্যানেল লেটার সাইন",
        description:
          "LED আলোযুক্ত ত্রিমাত্রিক অক্ষর, যা আপনার ব্র্যান্ডকে আরও আকর্ষণীয় ও স্বতন্ত্রভাবে তুলে ধরে।",
        features: [
          "সামনে বা পেছন থেকে আলোর ব্যবস্থা",
          "নিজস্ব অক্ষর ও ব্র্যান্ডিং ডিজাইন",
          "দোকান ও ভবনের জন্য উপযোগী",
        ],
        image: "/images/services/led-signage/led-channel-letter.jpg",
        tag: "ডাইমেনশনাল লাইটিং",
      },
      {
        icon: PanelsTopLeft,
        number: "০২",
        title: "এলইডি লাইট বক্স সাইন",
        description:
          "আলোকিত সাইন প্যানেল, যেখানে ব্যবসার নাম, লোগো অথবা প্রচারণামূলক বার্তা স্পষ্টভাবে তুলে ধরা যায়।",
        features: [
          "সমানভাবে আলোকিত উপস্থাপনা",
          "নিজস্ব আকৃতি ও মাপের ডিজাইন",
          "ইনডোর ও আউটডোর ব্যবহারের সুযোগ",
        ],
        image: "/images/services/led-signage/led-light-box.jpg",
        tag: "ইলুমিনেটেড ডিসপ্লে",
      },
      {
        icon: Monitor,
        number: "০৩",
        title: "এলইডি ডিসপ্লে সাইন",
        description:
          "ডিজিটাল ডিসপ্লের মাধ্যমে পরিবর্তনশীল বার্তা, ভিজ্যুয়াল কনটেন্ট ও প্রচারণামূলক তথ্য প্রদর্শনের ব্যবস্থা।",
        features: [
          "পরিবর্তনশীল ভিজ্যুয়াল উপস্থাপনা",
          "কনটেন্টভিত্তিক যোগাযোগ",
          "নির্বাচিত বাণিজ্যিক স্থানের জন্য উপযোগী",
        ],
        image: "/images/services/led-signage/led-display.jpg",
        tag: "ডিজিটাল ভিজ্যুয়াল",
      },
    ],
    bottomTitle: "সঠিক সাইনেজ তৈরি করে আলাদা পরিচিতি",
    bottomDescription:
      "আপনার ব্র্যান্ডের লক্ষ্য, স্থাপনের জায়গা, দেখার দূরত্ব এবং প্রজেক্টের চাহিদার ওপর নির্ভর করে উপযুক্ত LED Signage নির্বাচন করা হয়।",
    bottomLabel: "বেছে নিন আপনার সাইনেজ",
  },
};

export default function LEDSignageTypes() {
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
    <section className="relative overflow-hidden bg-[var(--surface)] px-5 py-20 transition-colors duration-300 sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          key={`heading-${lang}`}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-14 max-w-3xl text-center lg:mb-16"
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-[2px] w-9 bg-[var(--brand)]" />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand)]">
              {t.eyebrow}
            </span>

            <span className="h-[2px] w-9 bg-[var(--brand)]" />
          </div>

          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            {t.heading}
            <span className="mt-2 block text-[var(--brand)]">
              {t.highlight}
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[var(--muted)] sm:text-base">
            {t.description}
          </p>
        </motion.div>

        {/* Type Cards */}
        <div className="grid gap-7 lg:grid-cols-3">
          {t.types.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={`${lang}-${item.number}`}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.12,
                }}
                className="group overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--background)] transition-all duration-500 hover:-translate-y-2 hover:border-[var(--brand)]/40 hover:shadow-2xl hover:shadow-black/[0.05]"
              >
                {/* Image */}
                <div className="relative aspect-[5/3.5] overflow-hidden bg-[var(--surface)]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent" />

                  {/* Number */}
                  <span className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/20 text-sm font-bold text-white backdrop-blur-md">
                    {lang === "বাংলা"
                      ? ["০১", "০২", "০৩"][index]
                      : ["01", "02", "03"][index]}
                  </span>

                  {/* Tag */}
                  <span className="absolute bottom-5 left-5 rounded-full border border-white/25 bg-black/25 px-3 py-2 text-[10px] font-bold tracking-wider text-white backdrop-blur-md">
                    {item.tag}
                  </span>
                </div>

                {/* Content */}
                <div className="p-7">
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--brand)] transition-all duration-300 group-hover:bg-[var(--brand)] group-hover:text-white">
                      <Icon size={23} strokeWidth={1.8} />
                    </div>

                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--muted)]">
                      {t.exploreLabel}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-bold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)]">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                    {item.description}
                  </p>

                  {/* Features */}
                  <div className="mt-7 space-y-3 border-t border-[var(--border)] pt-6">
                    {item.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-start gap-3"
                      >
                        <CheckCircle2
                          size={16}
                          className="mt-0.5 shrink-0 text-[var(--brand)]"
                        />

                        <span className="text-xs leading-6 text-[var(--muted)]">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Bottom Accent */}
                  <div className="mt-7 flex items-center justify-between">
                    <span className="h-[2px] w-12 bg-[var(--brand)] transition-all duration-500 group-hover:w-24" />

                    <ArrowUpRight
                      size={20}
                      className="text-[var(--muted)] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--brand)]"
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Note */}
        <motion.div
          key={`bottom-${lang}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-14 flex flex-col gap-5 rounded-3xl border border-[var(--border)] bg-[var(--background)] p-7 sm:flex-row sm:items-center sm:p-9"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--brand)]/10 text-[var(--brand)]">
            <Sparkles size={23} />
          </div>

          <div>
            <h4 className="text-base font-bold text-[var(--foreground)]">
              {t.bottomTitle}
            </h4>

            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
              {t.bottomDescription}
            </p>
          </div>

          <span className="shrink-0 text-xs font-bold tracking-wider text-[var(--brand)] sm:ml-auto">
            {t.bottomLabel}
          </span>
        </motion.div>

      </div>
    </section>
  );
}
