
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  TowerControl,
  Building2,
  Signpost,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "SIGNAGE TYPES",
    heading: "Outdoor Signs That Make a Statement.",
    description:
      "Explore different outdoor signage styles designed to give your business a distinctive presence and improve visibility.",
    cards: [
      {
        number: "01",
        title: "Pylon Signs",
        description:
          "Freestanding vertical signs designed to display your business identity and help visitors recognize your location from a distance.",
        tag: "DISTANCE VISIBILITY",
        icon: TowerControl,
        image:
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85",
      },
      {
        number: "02",
        title: "Monument Signs",
        description:
          "Ground-level architectural signs that create a clear and professional entrance identity for commercial properties.",
        tag: "ENTRANCE IDENTITY",
        icon: Building2,
        image:
          "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
      },
      {
        number: "03",
        title: "Roadside & Directional Signs",
        description:
          "Outdoor sign solutions that help guide visitors, identify business locations, and communicate useful information.",
        tag: "CLEAR DIRECTION",
        icon: Signpost,
        image:
          "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=85",
      },
    ],
    bottomLabel: "A DISTINCTIVE PRESENCE STARTS WITH THE RIGHT SIGN",
  },

  "বাংলা": {
    eyebrow: "সাইনেজের ধরন",
    heading: "আউটডোর সাইনেজে তৈরি করুন স্বতন্ত্র পরিচিতি।",
    description:
      "আপনার ব্যবসার দৃশ্যমানতা ও পরিচিতি বাড়াতে বিভিন্ন ধরনের আউটডোর সাইনেজ ডিজাইন সম্পর্কে জেনে নিন।",
    cards: [
      {
        number: "01",
        title: "পাইলন সাইন",
        description:
          "মুক্তভাবে স্থাপনযোগ্য উঁচু সাইন, যা দূর থেকেই আপনার ব্যবসার পরিচয় তুলে ধরতে এবং লোকেশন চিনতে সাহায্য করে।",
        tag: "দূর থেকে দৃশ্যমানতা",
        icon: TowerControl,
        image:
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85",
      },
      {
        number: "02",
        title: "মনুমেন্ট সাইন",
        description:
          "মাটির কাছাকাছি স্থাপন করা আর্কিটেকচারাল সাইন, যা বাণিজ্যিক প্রতিষ্ঠানের প্রবেশপথে সুন্দর ও পেশাদার পরিচিতি তৈরি করে।",
        tag: "প্রবেশপথের পরিচিতি",
        icon: Building2,
        image:
          "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
      },
      {
        number: "03",
        title: "রোডসাইড ও দিকনির্দেশক সাইন",
        description:
          "দর্শনার্থীদের পথ দেখানো, ব্যবসার অবস্থান শনাক্ত করা এবং প্রয়োজনীয় তথ্য তুলে ধরার জন্য আউটডোর সাইন।",
        tag: "সহজ দিকনির্দেশনা",
        icon: Signpost,
        image:
          "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=85",
      },
    ],
    bottomLabel: "সঠিক সাইনেজ থেকেই শুরু হয় স্বতন্ত্র পরিচিতি",
  },
};

export default function PylonOutdoorSignsTypes() {
  const [language, setLanguage] = useState("EN");

  useEffect(() => {
    const updateLanguage = () => {
      const savedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      setLanguage(savedLanguage === "বাংলা" ? "বাংলা" : "EN");
    };

    updateLanguage();

    window.addEventListener("uttara-language-change", updateLanguage);
    window.addEventListener("storage", updateLanguage);

    return () => {
      window.removeEventListener("uttara-language-change", updateLanguage);
      window.removeEventListener("storage", updateLanguage);
    };
  }, []);

  const t = content[language];

  return (
    <section className="relative overflow-hidden bg-[var(--surface)] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-[2px] w-8 bg-[var(--brand)]" />

            <span className="text-[10px] font-bold tracking-[0.2em] text-[var(--brand)] sm:text-[11px]">
              {t.eyebrow}
            </span>

            <span className="h-[2px] w-8 bg-[var(--brand)]" />
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            {t.heading}
          </h2>

          <p className="mt-5 text-sm leading-7 text-[var(--muted)] sm:text-[15px]">
            {t.description}
          </p>
        </motion.div>

        {/* Signage Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {t.cards.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.article
                key={card.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: index * 0.12 }}
                className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--background)] transition-all duration-300 hover:-translate-y-2 hover:border-[var(--brand)]/40 hover:shadow-xl"
              >
                {/* Image */}
                <div className="relative h-[240px] overflow-hidden sm:h-[270px]">
                  <img
                    src={card.image}
                    alt={card.title}
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

                  <span className="absolute left-5 top-5 rounded-full border border-white/25 bg-black/30 px-3 py-1.5 text-[9px] font-bold tracking-widest text-white backdrop-blur-md">
                    {card.tag}
                  </span>

                  <span className="absolute bottom-5 left-5 flex h-11 w-11 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white backdrop-blur-md">
                    <Icon size={21} strokeWidth={1.7} />
                  </span>

                  <span className="absolute bottom-5 right-5 text-3xl font-bold text-white/70">
                    {card.number}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-7">
                  <h3 className="text-lg font-bold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)] sm:text-xl">
                    {card.title}
                  </h3>

                  <p className="mt-3 min-h-[84px] text-xs leading-7 text-[var(--muted)] sm:text-sm">
                    {card.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-5">
                    <span className="text-[10px] font-bold tracking-wider text-[var(--muted)]">
                      {language === "EN"
                        ? "OUTDOOR SOLUTIONS"
                        : "আউটডোর সলিউশন"}
                    </span>

                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--foreground)] transition-all duration-300 group-hover:bg-[var(--brand)] group-hover:text-white">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Label */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex items-center justify-center gap-4"
        >
          <span className="h-px w-8 bg-[var(--border)] sm:w-16" />

          <span className="text-center text-[9px] font-bold tracking-[0.15em] text-[var(--muted)] sm:text-[10px]">
            {t.bottomLabel}
          </span>

          <span className="h-px w-8 bg-[var(--border)] sm:w-16" />
        </motion.div>
      </div>
    </section>
  );
}
