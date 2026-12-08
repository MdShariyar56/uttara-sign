
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Store,
  Building2,
  BriefcaseBusiness,
  ShoppingBag,
  Hotel,
  Coffee,
  ArrowUpRight,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "WHERE IT WORKS",
    heading: "Acrylic Signs for Every Space",
    description:
      "From welcoming storefronts to professional interiors, acrylic signage adds a clean and refined identity to different business environments.",
    applications: [
      {
        title: "Retail & Storefronts",
        description:
          "Create a distinctive storefront identity with clean, modern acrylic lettering and displays.",
          image: "https://cdn.bannerbuzz.com/media/catalog/product/l/e/led-acrylic-letters-letters-lifestyle-image-albllnled02_1_us.jpg",
          alt: "Acrylic signage in a retail storefront",
      },
      {
        title: "Commercial Buildings",
        description:
          "Give commercial spaces a professional appearance with carefully designed acrylic signs.",
          image: "https://assets.zyrosite.com/cdn-cgi/image/format%3Dauto%2Cw%3D1920%2Cfit%3Dcrop/AGB3BgzbvDSLxZW6/logo-on-building-77IGlNqYPoWUHeOJ.jpg",
          alt: "Acrylic signage in a commercial building",
      },
      {
        title: "Corporate Offices",
        description:
          "Display your company identity through reception signs, wall logos, and office branding.",
          image: "https://i.etsystatic.com/35750865/r/il/bf867d/8106753535/il_fullxfull.8106753535_27je.jpg",
          alt: "Acrylic company logo in a corporate office",
      },
      {
        title: "Shopping Centers",
        description:
          "Make store names, directions, and brand displays easier to notice in busy retail spaces.",
          image: "https://static.unpr.io/userfiles/R20wSTlCREJIRk1aZXY2TEdmUUo5UT09/images/mitt/produktion_skyltar.jpg?fixed=1&height=400&q=95&width=400",
          alt: "Acrylic signs in a shopping center",
      },
      {
        title: "Hotels & Hospitality",
        description:
          "Add a polished touch to reception areas, room identification, and interior branding.",
          image: "https://blinksigns.com/wp-content/uploads/2024/12/What-Are-Acrylic-Lobby-Signs.webp",
          alt: "Acrylic signage in a hotel interior",
      },
      {
        title: "Restaurants & Cafés",
        description:
          "Build a recognizable atmosphere with stylish acrylic logos and interior signs.",
          image: "https://i.etsystatic.com/48487158/r/il/f0dfd8/7352694106/il_1080xN.7352694106_cytw.jpg",
          alt: "Acrylic branding inside a restaurant",
      },
    ],
    bottomText:
      "Have a different space in mind? We can discuss a signage concept around your project.",
    bottomLink: "Discuss Your Project",
  },

  বাংলা: {
    eyebrow: "যেখানে ব্যবহার করা যায়",
    heading: "প্রতিটি জায়গার জন্য অ্যাক্রিলিক সাইন",
    description:
      "আকর্ষণীয় দোকানের সামনের অংশ থেকে শুরু করে আধুনিক অফিস ইন্টেরিয়র—বিভিন্ন ব্যবসায়িক পরিবেশে অ্যাক্রিলিক সাইনেজ একটি পরিচ্ছন্ন ও মার্জিত পরিচয় তৈরি করে।",
    applications: [
      {
        title: "রিটেইল ও স্টোরফ্রন্ট",
        description:
          "আধুনিক অ্যাক্রিলিক লেটার ও ডিসপ্লের মাধ্যমে দোকানের জন্য আলাদা পরিচিতি তৈরি করুন।",
          image: "https://cdn.bannerbuzz.com/media/catalog/product/l/e/led-acrylic-letters-letters-lifestyle-image-albllnled02_1_us.jpg",
          alt: "দোকানের সামনে অ্যাক্রিলিক সাইনেজ",
      },
      {
        title: "কমার্শিয়াল বিল্ডিং",
        description:
          "পরিকল্পিত অ্যাক্রিলিক সাইনেজের মাধ্যমে বাণিজ্যিক স্থাপনায় পেশাদার লুক তৈরি করুন।",
          image: "https://assets.zyrosite.com/cdn-cgi/image/format%3Dauto%2Cw%3D1920%2Cfit%3Dcrop/AGB3BgzbvDSLxZW6/logo-on-building-77IGlNqYPoWUHeOJ.jpg",
          alt: "কমার্শিয়াল বিল্ডিংয়ে অ্যাক্রিলিক সাইনেজ",
      },
      {
        title: "কর্পোরেট অফিস",
        description:
          "রিসেপশন সাইন, ওয়াল লোগো এবং অফিস ব্র্যান্ডিংয়ের মাধ্যমে প্রতিষ্ঠানের পরিচয় তুলে ধরুন।",
          image: "https://i.etsystatic.com/35750865/r/il/bf867d/8106753535/il_fullxfull.8106753535_27je.jpg",
          alt: "কর্পোরেট অফিসে অ্যাক্রিলিক লোগো",
      },
      {
        title: "শপিং সেন্টার",
        description:
          "ব্যস্ত শপিং স্পেসে দোকানের নাম, দিকনির্দেশনা এবং ব্র্যান্ড ডিসপ্লে সহজে নজরে আনুন।",
          image: "https://static.unpr.io/userfiles/R20wSTlCREJIRk1aZXY2TEdmUUo5UT09/images/mitt/produktion_skyltar.jpg?fixed=1&height=400&q=95&width=400",
          alt: "শপিং সেন্টারে অ্যাক্রিলিক সাইন",
      },
      {
        title: "হোটেল ও হসপিটালিটি",
        description:
          "রিসেপশন, রুম আইডেন্টিফিকেশন এবং ইন্টেরিয়র ব্র্যান্ডিংয়ে মার্জিত লুক যোগ করুন।",
          image: "https://blinksigns.com/wp-content/uploads/2024/12/What-Are-Acrylic-Lobby-Signs.webp",
          alt: "হোটেলের ইন্টেরিয়রে অ্যাক্রিলিক সাইনেজ",
      },
      {
        title: "রেস্টুরেন্ট ও ক্যাফে",
        description:
          "স্টাইলিশ অ্যাক্রিলিক লোগো ও ইন্টেরিয়র সাইনের মাধ্যমে আলাদা পরিবেশ তৈরি করুন।",
          image: "https://i.etsystatic.com/48487158/r/il/f0dfd8/7352694106/il_1080xN.7352694106_cytw.jpg",
          alt: "রেস্টুরেন্টের ভেতরে অ্যাক্রিলিক ব্র্যান্ডিং",
      },
    ],
    bottomText:
      "আপনার প্রজেক্টের জায়গাটি কি একটু আলাদা? আপনার প্রয়োজন অনুযায়ী সাইনেজ নিয়ে আলোচনা করা যাবে।",
    bottomLink: "প্রজেক্ট নিয়ে আলোচনা করুন",
  },
};

const applicationIcons = [
  Store,
  Building2,
  BriefcaseBusiness,
  ShoppingBag,
  Hotel,
  Coffee,
];

export default function AcrylicSignageApplications() {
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
          viewport={{ once: true }}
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

        {/* Application Cards */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.applications.map((item, index) => {
            const Icon = applicationIcons[index];

            return (
              <motion.article
                key={`${lang}-${index}`}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: (index % 3) * 0.1,
                }}
                className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--background)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5"
              >
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[var(--surface)]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />

                  <div className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#1D1D1D]">
                    <Icon size={21} strokeWidth={1.7} />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-base font-bold leading-snug text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)] sm:text-lg">
                      {item.title}
                    </h3>

                    <ArrowUpRight
                      size={19}
                      className="mt-0.5 shrink-0 text-[var(--muted)] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--brand)]"
                    />
                  </div>

                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                    {item.description}
                  </p>

                  <div className="mt-5 h-[2px] w-10 bg-[var(--brand)] transition-all duration-500 group-hover:w-full" />
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Note */}
        <motion.div
          key={`bottom-${lang}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex flex-col gap-5 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
        >
          <p className="max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-[15px]">
            {t.bottomText}
          </p>

          <a
            href="/get-a-quote"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-6 py-3 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#c92f3b] sm:text-sm"
          >
            {t.bottomLink}
            <ArrowUpRight size={16} />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
