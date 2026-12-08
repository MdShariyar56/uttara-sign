
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "SIGNAGE STYLES",
    heading: "Explore Different Styles of Stainless Steel Letters.",
    description:
      "Choose a letter style that complements your brand identity, architectural space and visual direction.",
    cards: [
      {
        title: "Front-lit Stainless Steel Letters",
        description:
          "A dimensional metal letter design with front-facing illumination for a clear and noticeable appearance.",
        features: [
          "Illuminated front surface",
          "Distinctive dimensional look",
          "Suitable for selected storefronts",
        ],
        image:
          "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
        imageAlt: "Modern illuminated commercial interior",
        number: "01",
      },
      {
        title: "Back-lit Stainless Steel Letters",
        description:
          "A refined lettering style where light is directed behind the letters to create a soft halo effect.",
        features: [
          "Subtle back illumination",
          "Elegant wall presentation",
          "Suitable for reception spaces",
        ],
        image:
          "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=85",
        imageAlt: "Premium modern office interior",
        number: "02",
      },
      {
        title: "Non-illuminated Stainless Steel Letters",
        description:
          "A clean metal lettering option that highlights the material, shape and finish without integrated lighting.",
        features: [
          "Metallic visual finish",
          "Clean dimensional lettering",
          "Suitable for indoor branding",
        ],
        image:
          "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1000&q=85",
        imageAlt: "Modern architectural building detail",
        number: "03",
      },
    ],
    viewLabel: "SIGN STYLE",
    bottomTitle: "A Style That Reflects Your Brand.",
    bottomDescription:
      "The final design can be selected according to your preferred appearance, lighting requirements and installation location.",
    button: "Discuss Your Project",
  },
  বাংলা: {
    eyebrow: "সাইনেজের ধরন",
    heading: "স্টেইনলেস স্টিল লেটারের বিভিন্ন ডিজাইন।",
    description:
      "আপনার ব্র্যান্ড পরিচিতি, ভবনের পরিবেশ এবং পছন্দের ডিজাইনের সঙ্গে মিল রেখে বেছে নিন উপযুক্ত লেটার স্টাইল।",
    cards: [
      {
        title: "ফ্রন্ট-লিট স্টেইনলেস স্টিল লেটার",
        description:
          "সামনের দিকে আলো যুক্ত ত্রিমাত্রিক মেটাল লেটার, যা সাইনেজকে আরও স্পষ্ট ও দৃশ্যমান করে।",
        features: [
          "সামনের দিকে আলোকসজ্জা",
          "আকর্ষণীয় ত্রিমাত্রিক ডিজাইন",
          "নির্বাচিত দোকানের সাইনেজে উপযোগী",
        ],
        image:
          "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
        imageAlt: "আধুনিক আলোকিত বাণিজ্যিক ইন্টেরিয়র",
        number: "০১",
      },
      {
        title: "ব্যাক-লিট স্টেইনলেস স্টিল লেটার",
        description:
          "লেটারের পেছন থেকে আলো ছড়িয়ে নরম হ্যালো ইফেক্ট তৈরি করা হয়, যা দেয় আরও মার্জিত লুক।",
        features: [
          "পেছনের দিকে আলোকসজ্জা",
          "দেয়ালে মার্জিত উপস্থাপনা",
          "রিসেপশন এরিয়ার জন্য উপযোগী",
        ],
        image:
          "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=85",
        imageAlt: "প্রিমিয়াম আধুনিক অফিস ইন্টেরিয়র",
        number: "০২",
      },
      {
        title: "নন-ইলুমিনেটেড স্টেইনলেস স্টিল লেটার",
        description:
          "আলাদা আলোকসজ্জা ছাড়াই মেটালের আকৃতি, ফিনিশ ও ত্রিমাত্রিক সৌন্দর্য তুলে ধরে এই ডিজাইন।",
        features: [
          "মেটালিক ভিজ্যুয়াল ফিনিশ",
          "পরিষ্কার ত্রিমাত্রিক লেটার",
          "ইনডোর ব্র্যান্ডিংয়ের জন্য উপযোগী",
        ],
        image:
          "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1000&q=85",
        imageAlt: "আধুনিক স্থাপত্যের ডিজাইন",
        number: "০৩",
      },
    ],
    viewLabel: "সাইনেজের ধরন",
    bottomTitle: "আপনার ব্র্যান্ডের সঙ্গে মানানসই ডিজাইন।",
    bottomDescription:
      "আপনার পছন্দের লুক, আলোকসজ্জার প্রয়োজন এবং স্থাপনের জায়গা অনুযায়ী চূড়ান্ত ডিজাইন নির্বাচন করা যায়।",
    button: "প্রজেক্ট নিয়ে আলোচনা করুন",
  },
};

export default function StainlessSteelLettersTypes() {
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
    <section className="bg-[var(--background)] px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[10px] font-semibold tracking-[0.18em] text-[var(--brand)] sm:text-[11px]"
          >
            {t.eyebrow}
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl"
          >
            {t.heading}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-[15px] sm:leading-8"
          >
            {t.description}
          </motion.p>
        </div>

        {/* Type Cards */}
        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {t.cards.map((item, index) => (
            <motion.article
              key={item.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.12 }}
              className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)]/40 hover:shadow-xl"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[var(--surface)]">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

                <span className="absolute bottom-5 left-5 text-[11px] font-semibold tracking-[0.18em] text-white">
                  {t.viewLabel} / {item.number}
                </span>

                <span className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/20 text-xs font-semibold text-white backdrop-blur-md">
                  {item.number}
                </span>
              </div>

              {/* Card Content */}
              <div className="p-6 sm:p-7">
                <h3 className="text-xl font-bold leading-snug text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {item.description}
                </p>

                <div className="mt-6 space-y-3 border-t border-[var(--border)] pt-5">
                  {item.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-start gap-3"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--brand)]/10 text-[var(--brand)]">
                        <Check size={12} strokeWidth={2.5} />
                      </span>

                      <span className="text-sm leading-6 text-[var(--muted)]">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-[var(--border)] pt-5">
                  <span className="text-[10px] font-semibold tracking-[0.15em] text-[var(--muted)]">
                    UTTARA SIGN
                  </span>

                  <ArrowUpRight
                    size={19}
                    className="text-[var(--brand)] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 flex flex-col justify-between gap-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 sm:flex-row sm:items-center sm:p-9"
        >
          <div className="max-w-2xl">
            <h3 className="text-xl font-bold text-[var(--foreground)] sm:text-2xl">
              {t.bottomTitle}
            </h3>

            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              {t.bottomDescription}
            </p>
          </div>

          <a
            href="/get-a-quote"
            className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-6 py-3.5 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#c92f3b] sm:text-sm"
          >
            {t.button}
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
