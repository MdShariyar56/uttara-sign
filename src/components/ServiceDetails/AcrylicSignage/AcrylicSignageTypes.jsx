
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Layers3,
  Sparkles,
  Lightbulb,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "ACRYLIC SIGNAGE OPTIONS",
    heading: "Explore Different Types of Acrylic Signs",
    description:
      "Discover versatile acrylic signage styles that can be adapted to your brand identity, space, and visual preferences.",
    types: [
      {
        title: "3D Acrylic Letter Signs",
        description:
          "Dimensional acrylic letters create a clean and distinctive brand display for walls, reception areas, and storefronts.",
        features: [
          "Three-dimensional appearance",
          "Custom shapes and sizes",
          "Professional brand display",
        ],
        image: "https://synesigns.co.uk/images/hero/hero-1-ccb7a3a0-a930-4fba-a2ce-36b9f4158278.png",
        label: "DIMENSIONAL DESIGN",
      },
      {
        title: "Illuminated Acrylic Signs",
        description:
          "Acrylic signage combined with lighting creates an eye-catching display for businesses that want additional visual impact.",
        features: [
          "Illuminated design options",
          "Attractive visual presence",
          "Suitable for selected indoor and outdoor applications",
        ],
        image: "https://i.etsystatic.com/61126732/r/il/36a191/7616797609/il_794xN.7616797609_p2dy.jpg",
        label: "ILLUMINATED STYLE",
      },
      {
        title: "Flat Acrylic Signs",
        description:
          "A smooth and minimal signage style for displaying logos, names, directions, and other brand information.",
        features: [
          "Clean flat surface",
          "Flexible graphic design",
          "Minimal and modern appearance",
        ],
        image: "https://i.etsystatic.com/67602105/r/il/a7d6a2/8591248202/il_794xN.8591248202_al0j.jpg",
        label: "MINIMAL DESIGN",
      },
    ],
    bottomNote:
      "Each signage style can be customized according to the project requirements and design preferences.",
  },

  বাংলা: {
    eyebrow: "অ্যাক্রিলিক সাইনেজের ধরন",
    heading: "বিভিন্ন ধরনের অ্যাক্রিলিক সাইনেজ",
    description:
      "আপনার ব্র্যান্ড, জায়গা এবং ডিজাইনের পছন্দ অনুযায়ী বিভিন্ন ধরনের অ্যাক্রিলিক সাইনেজ সম্পর্কে জেনে নিন।",
    types: [
      {
        title: "3D অ্যাক্রিলিক লেটার সাইন",
        description:
          "ত্রিমাত্রিক অ্যাক্রিলিক লেটার দেয়াল, রিসেপশন এবং দোকানের জন্য তৈরি করে আকর্ষণীয় ব্র্যান্ড পরিচিতি।",
        features: [
          "ত্রিমাত্রিক ডিজাইন",
          "পছন্দমতো আকার ও আকৃতি",
          "পেশাদার ব্র্যান্ড পরিচিতি",
        ],
                image: "https://synesigns.co.uk/images/hero/hero-1-ccb7a3a0-a930-4fba-a2ce-36b9f4158278.png",
        label: "থ্রিডি ডিজাইন",
      },
      {
        title: "ইলুমিনেটেড অ্যাক্রিলিক সাইন",
        description:
          "আলোকসজ্জার সঙ্গে অ্যাক্রিলিক সাইনেজ ব্যবহার করে ব্যবসার জন্য তৈরি করা যায় আরও আকর্ষণীয় ভিজ্যুয়াল প্রদর্শন।",
        features: [
          "আলোকসজ্জার সুবিধা",
          "আকর্ষণীয় ভিজ্যুয়াল উপস্থিতি",
          "নির্বাচিত ইনডোর ও আউটডোর ব্যবহারের উপযোগী",
        ],
        image: "https://i.etsystatic.com/61126732/r/il/36a191/7616797609/il_794xN.7616797609_p2dy.jpg",
        label: "আলোকিত ডিজাইন",
      },
      {
        title: "ফ্ল্যাট অ্যাক্রিলিক সাইন",
        description:
          "লোগো, প্রতিষ্ঠানের নাম, দিকনির্দেশনা এবং ব্র্যান্ডের তথ্য প্রদর্শনের জন্য পরিচ্ছন্ন ও মিনিমাল ডিজাইন।",
        features: [
          "মসৃণ ও সমতল পৃষ্ঠ",
          "নমনীয় গ্রাফিক ডিজাইন",
          "আধুনিক ও মিনিমাল লুক",
        ],
        image: "https://i.etsystatic.com/67602105/r/il/a7d6a2/8591248202/il_794xN.8591248202_al0j.jpg",
        label: "মিনিমাল ডিজাইন",
      },
    ],
    bottomNote:
      "প্রজেক্টের প্রয়োজন ও ডিজাইনের পছন্দ অনুযায়ী প্রতিটি সাইনেজ তৈরি করা যেতে পারে।",
  },
};

export default function AcrylicSignageTypes() {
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
    <section className="bg-[var(--surface)] px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          key={`heading-${lang}`}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="text-[10px] font-semibold tracking-[0.18em] text-[var(--brand)] sm:text-[11px]">
            {t.eyebrow}
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-[1.2] tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            {t.heading}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-[15px] sm:leading-8">
            {t.description}
          </p>
        </motion.div>

        {/* Type Cards */}
        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {t.types.map((item, index) => (
            <motion.article
              key={`${lang}-${index}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
              }}
              className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--background)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)]/40 hover:shadow-xl hover:shadow-black/5"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[var(--surface)]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />

                <span className="absolute bottom-5 left-5 rounded-full border border-white/20 bg-black/30 px-4 py-2 text-[10px] font-semibold tracking-[0.15em] text-white backdrop-blur-md">
                  {item.label}
                </span>

                <div className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur-md transition-all duration-300 group-hover:bg-[var(--brand)] group-hover:border-[var(--brand)]">
                  <ArrowUpRight size={18} />
                </div>
              </div>

              {/* Content */}
              <div className="p-6 sm:p-7">
                <h3 className="text-lg font-bold leading-snug text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)] sm:text-xl">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {item.description}
                </p>

                {/* Features */}
                <div className="mt-6 space-y-3 border-t border-[var(--border)] pt-5">
                  {item.features.map((feature, featureIndex) => (
                    <div
                      key={featureIndex}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle2
                        size={16}
                        className="mt-0.5 shrink-0 text-[var(--brand)]"
                      />

                      <span className="text-xs leading-6 text-[var(--muted)] sm:text-[13px]">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom Note */}
        <motion.div
          key={`note-${lang}`}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex items-center justify-center gap-3 border-t border-[var(--border)] pt-8 text-center"
        >
          <Sparkles
            size={17}
            className="shrink-0 text-[var(--brand)]"
          />

          <p className="text-sm leading-7 text-[var(--muted)]">
            {t.bottomNote}
          </p>
        </motion.div>

      </div>
    </section>
  );
}
