
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Layers3,
  Sparkles,
  Building2,
  Store,
  BriefcaseBusiness,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "ABOUT STAINLESS STEEL LETTERS",
    heading: "What Are Stainless Steel Letters?",
    description:
      "Stainless steel letters are dimensional sign elements crafted from metal, designed to give business names and brand identities a refined, professional appearance.",
    features: [
      {
        icon: Layers3,
        title: "Premium Metal Appearance",
        description:
          "A clean metallic finish that adds a sophisticated look to business signage.",
      },
      {
        icon: Sparkles,
        title: "Versatile Finishes",
        description:
          "Different visual finishes can create distinct styles for your brand identity.",
      },
      {
        icon: ShieldCheck,
        title: "Dimensional Design",
        description:
          "Raised lettering creates depth and makes your business name visually distinctive.",
      },
    ],
    applicationEyebrow: "WHERE THEY WORK",
    applicationHeading: "A Professional Look for Every Space.",
    applications: [
      {
        icon: Store,
        title: "Retail Stores",
        description:
          "Create a refined storefront identity that customers can easily recognize.",
      },
      {
        icon: Building2,
        title: "Commercial Buildings",
        description:
          "Give building names and exterior branding a polished appearance.",
      },
      {
        icon: BriefcaseBusiness,
        title: "Corporate Offices",
        description:
          "Add a professional touch to reception areas and office interiors.",
      },
    ],
    bottomNote:
      "The right material, finish and letter style depend on your design and installation requirements.",
  },
  বাংলা: {
    eyebrow: "স্টেইনলেস স্টিল লেটার সম্পর্কে",
    heading: "স্টেইনলেস স্টিল লেটার কী?",
    description:
      "স্টেইনলেস স্টিল লেটার হলো ধাতু দিয়ে তৈরি ত্রিমাত্রিক সাইনেজ, যা ব্যবসার নাম ও ব্র্যান্ড পরিচিতিকে আরও মার্জিত এবং পেশাদারভাবে তুলে ধরে।",
    features: [
      {
        icon: Layers3,
        title: "প্রিমিয়াম মেটাল লুক",
        description:
          "পরিষ্কার মেটালিক ফিনিশ আপনার ব্যবসার সাইনেজে যোগ করে পরিশীলিত সৌন্দর্য।",
      },
      {
        icon: Sparkles,
        title: "বিভিন্ন ফিনিশ",
        description:
          "বিভিন্ন ধরনের ভিজ্যুয়াল ফিনিশ আপনার ব্র্যান্ডের জন্য তৈরি করতে পারে আলাদা পরিচিতি।",
      },
      {
        icon: ShieldCheck,
        title: "ত্রিমাত্রিক ডিজাইন",
        description:
          "উঁচু অক্ষরের ডিজাইন সাইনেজে গভীরতা তৈরি করে এবং নামকে করে তোলে স্বতন্ত্র।",
      },
    ],
    applicationEyebrow: "কোথায় ব্যবহার করা যায়",
    applicationHeading: "প্রতিটি জায়গায় পেশাদার পরিচিতি।",
    applications: [
      {
        icon: Store,
        title: "রিটেইল স্টোর",
        description:
          "দোকানের সামনে তৈরি করুন সহজে চেনা যায় এমন মার্জিত ব্র্যান্ড পরিচিতি।",
      },
      {
        icon: Building2,
        title: "বাণিজ্যিক ভবন",
        description:
          "ভবনের নাম ও বাইরের ব্র্যান্ডিংকে দিন পরিপাটি ও আকর্ষণীয় রূপ।",
      },
      {
        icon: BriefcaseBusiness,
        title: "কর্পোরেট অফিস",
        description:
          "রিসেপশন ও অফিসের অভ্যন্তরে যোগ করুন পেশাদার পরিবেশের ছোঁয়া।",
      },
    ],
    bottomNote:
      "সঠিক উপকরণ, ফিনিশ ও লেটারের ধরন নির্ভর করবে আপনার ডিজাইন এবং স্থাপনের প্রয়োজনের ওপর।",
  },
};

export default function StainlessSteelLettersOverview() {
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
    <section
      id="stainless-steel-details"
      className="bg-[var(--surface)] px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[10px] font-semibold tracking-[0.18em] text-[var(--brand)] sm:text-[11px]"
          >
            {t.eyebrow}
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl"
          >
            {t.heading}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-[15px] sm:leading-8"
          >
            {t.description}
          </motion.p>
        </div>

        {/* Feature Cards */}
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {t.features.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.12 }}
                className="group rounded-2xl border border-[var(--border)] bg-[var(--background)] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)]/40 hover:shadow-xl sm:p-8"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--brand)]/10 text-[var(--brand)] transition-colors duration-300 group-hover:bg-[var(--brand)] group-hover:text-white">
                  <Icon size={22} strokeWidth={1.7} />
                </div>

                <h3 className="mt-7 text-lg font-bold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)] sm:text-xl">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {item.description}
                </p>

                <div className="mt-7 flex items-center justify-between border-t border-[var(--border)] pt-5">
                  <span className="text-[10px] font-semibold tracking-widest text-[var(--muted)]">
                    UTTARA SIGN
                  </span>
                  <ArrowUpRight
                    size={17}
                    className="text-[var(--brand)] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Applications */}
        <div className="mt-24">
          <div className="mb-10 max-w-2xl">
            <span className="text-[10px] font-semibold tracking-[0.18em] text-[var(--brand)] sm:text-[11px]">
              {t.applicationEyebrow}
            </span>

            <h3 className="mt-4 text-2xl font-bold leading-tight text-[var(--foreground)] sm:text-3xl lg:text-4xl">
              {t.applicationHeading}
            </h3>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {t.applications.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="group flex items-start gap-5 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 transition-all duration-300 hover:border-[var(--brand)]/40 hover:shadow-lg sm:p-7"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)]">
                    <Icon size={22} strokeWidth={1.7} />
                  </div>

                  <div>
                    <h4 className="text-base font-bold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)] sm:text-lg">
                      {item.title}
                    </h4>

                    <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 flex items-start gap-3 rounded-xl border border-[var(--brand)]/20 bg-[var(--brand)]/5 p-5 sm:items-center sm:p-6"
        >
          <Sparkles
            size={19}
            className="mt-1 shrink-0 text-[var(--brand)] sm:mt-0"
          />
          <p className="text-sm leading-7 text-[var(--muted)]">
            {t.bottomNote}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
