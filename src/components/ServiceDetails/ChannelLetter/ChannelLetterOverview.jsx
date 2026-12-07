
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Layers3,
  Lightbulb,
  Eye,
  Building2,
  Store,
  BriefcaseBusiness,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const featureItems = [
  {
    number: "01",
    icon: Layers3,
    title: {
      EN: "Three-Dimensional Design",
      বাংলা: "ত্রিমাত্রিক ডিজাইন",
    },
    description: {
      EN: "Raised letters create depth and dimension, giving your brand a distinctive visual appearance.",
      বাংলা:
        "উঁচু অক্ষরের ডিজাইন আপনার ব্র্যান্ডে গভীরতা ও ত্রিমাত্রিক ভিজ্যুয়াল উপস্থিতি তৈরি করে।",
    },
  },
  {
    number: "02",
    icon: Lightbulb,
    title: {
      EN: "Illuminated Options",
      বাংলা: "আলোকিত ডিজাইনের সুযোগ",
    },
    description: {
      EN: "Depending on the design, illuminated options can help your signage remain visible in low-light environments.",
      বাংলা:
        "ডিজাইনের ধরন অনুযায়ী LED লাইট ব্যবহার করে কম আলোতেও সাইনেজকে দৃশ্যমান করা যায়।",
    },
  },
  {
    number: "03",
    icon: Eye,
    title: {
      EN: "Distinctive Brand Presence",
      বাংলা: "স্বতন্ত্র ব্র্যান্ড পরিচিতি",
    },
    description: {
      EN: "Custom lettering and finishes help create a signage style that reflects your brand identity.",
      বাংলা:
        "কাস্টম লেটারিং ও ফিনিশিং আপনার ব্র্যান্ডের পরিচয়ের সঙ্গে মানানসই সাইনেজ তৈরি করতে সাহায্য করে।",
    },
  },
];

const applicationItems = [
  {
    icon: Store,
    title: {
      EN: "Retail Stores",
      বাংলা: "রিটেইল স্টোর",
    },
    description: {
      EN: "Shop names, storefront branding and display signage.",
      বাংলা: "দোকানের নাম, ফ্রন্ট ব্র্যান্ডিং এবং ডিসপ্লে সাইনেজ।",
    },
  },
  {
    icon: Building2,
    title: {
      EN: "Commercial Buildings",
      বাংলা: "কমার্শিয়াল বিল্ডিং",
    },
    description: {
      EN: "Building identification, exterior branding and reception signs.",
      বাংলা: "বিল্ডিং পরিচিতি, এক্সটেরিয়র ব্র্যান্ডিং ও রিসেপশন সাইন।",
    },
  },
  {
    icon: BriefcaseBusiness,
    title: {
      EN: "Offices & Corporate Spaces",
      বাংলা: "অফিস ও কর্পোরেট স্পেস",
    },
    description: {
      EN: "Office logos, reception branding and interior identification.",
      বাংলা: "অফিস লোগো, রিসেপশন ব্র্যান্ডিং এবং ইন্টেরিয়র পরিচিতি।",
    },
  },
];

const content = {
  EN: {
    eyebrow: "SERVICE OVERVIEW",
    heading: "More Than Letters. A Stronger Brand Presence.",
    description:
      "3D channel letter signs are individually crafted letters or shapes designed to create a raised, dimensional appearance. They can be customized with different materials, finishes and lighting options.",
    introLabel: "UNDERSTANDING THE SERVICE",
    introTitle: "What Are 3D Channel Letter Signs?",
    introDescription:
      "Unlike flat printed signs, channel letters have depth and structure. Each letter is typically fabricated separately and assembled to create a custom signage display for a business.",
    featureEyebrow: "WHAT MAKES THEM DISTINCTIVE",
    featureHeading: "Designed Around Your Brand.",
    applicationEyebrow: "WHERE THEY FIT",
    applicationHeading: "Made for Different Business Spaces.",
    bottomLabel: "A SIGN THAT REFLECTS YOUR IDENTITY",
    bottomText:
      "Explore a design that connects your business identity with the space around it.",
  },

  বাংলা: {
    eyebrow: "সার্ভিস পরিচিতি",
    heading: "শুধু অক্ষর নয়। আপনার ব্র্যান্ডের শক্তিশালী উপস্থিতি।",
    description:
      "3D চ্যানেল লেটার সাইন হলো আলাদাভাবে তৈরি অক্ষর বা আকৃতি, যা সাইনেজে ত্রিমাত্রিক ও উঁচু ডিজাইন তৈরি করে। বিভিন্ন উপকরণ, ফিনিশিং এবং লাইটিংয়ের মাধ্যমে এগুলো কাস্টমাইজ করা যায়।",
    introLabel: "সার্ভিসটি সম্পর্কে জানুন",
    introTitle: "3D Channel Letter Sign কী?",
    introDescription:
      "সাধারণ ফ্ল্যাট প্রিন্টেড সাইনের তুলনায় চ্যানেল লেটারে গভীরতা ও কাঠামো থাকে। প্রতিটি অক্ষর আলাদাভাবে তৈরি করে একসঙ্গে সাজিয়ে একটি কাস্টম সাইনেজ তৈরি করা হয়।",
    featureEyebrow: "যে বৈশিষ্ট্যগুলো আলাদা করে",
    featureHeading: "আপনার ব্র্যান্ডকে কেন্দ্র করে ডিজাইন।",
    applicationEyebrow: "যেখানে ব্যবহার করা যায়",
    applicationHeading: "বিভিন্ন ধরনের ব্যবসার জন্য।",
    bottomLabel: "আপনার পরিচয়ের সঙ্গে মানানসই সাইন",
    bottomText:
      "আপনার ব্যবসা এবং আশেপাশের পরিবেশের সঙ্গে মানানসই একটি ডিজাইন বেছে নিন।",
  },
};

export default function ChannelLetterOverview() {
  const [lang, setLang] = useState("EN");

  useEffect(() => {
    const updateLanguage = () => {
      const savedLang = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      setLang(savedLang === "বাংলা" ? "বাংলা" : "EN");
    };

    updateLanguage();

    window.addEventListener("uttara-language-change", updateLanguage);
    window.addEventListener("storage", updateLanguage);

    return () => {
      window.removeEventListener("uttara-language-change", updateLanguage);
      window.removeEventListener("storage", updateLanguage);
    };
  }, []);

  const t = content[lang] || content.EN;

  return (
    <section
      id="service-details"
      className="relative overflow-hidden bg-[var(--surface)] py-20 sm:py-24 lg:py-28"
    >
      <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-[var(--brand)] opacity-[0.05] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <motion.div
          key={`heading-${lang}`}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[var(--brand)]">
            <span className="h-2 w-2 rounded-full bg-[var(--brand)]" />
            {t.eyebrow}
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            {t.heading}
          </h2>

          <p className="mt-5 text-sm leading-8 text-[var(--muted)] sm:text-base">
            {t.description}
          </p>
        </motion.div>

        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid gap-8 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-7 sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:p-12"
        >
          <div>
            <span className="text-xs font-bold tracking-[0.18em] text-[var(--brand)]">
              {t.introLabel}
            </span>

            <h3 className="mt-5 text-2xl font-bold leading-tight text-[var(--foreground)] sm:text-3xl">
              {t.introTitle}
            </h3>
          </div>

          <div className="border-l-2 border-[var(--brand)] pl-6">
            <p className="text-sm leading-8 text-[var(--muted)] sm:text-base">
              {t.introDescription}
            </p>

            <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[var(--foreground)]">
              <CheckCircle2 size={18} className="text-[var(--brand)]" />
              <span>Custom-made signage concept</span>
            </div>
          </div>
        </motion.div>

        {/* Features */}
        <div className="mt-20">
          <div className="mb-10">
            <span className="text-xs font-bold tracking-[0.18em] text-[var(--brand)]">
              {t.featureEyebrow}
            </span>

            <h3 className="mt-4 text-2xl font-bold text-[var(--foreground)] sm:text-3xl">
              {t.featureHeading}
            </h3>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {featureItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={`${lang}-${item.number}`}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group relative flex min-h-[285px] flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--background)] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[var(--brand)]"
                >
                  <div className="flex items-start justify-between">
                    <span className="text-xs font-bold tracking-widest text-[var(--muted)]">
                      {item.number}
                    </span>

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--brand)] transition-all duration-500 group-hover:bg-[var(--brand)] group-hover:text-white">
                      <Icon size={23} strokeWidth={1.7} />
                    </div>
                  </div>

                  <div className="mt-auto pt-10">
                    <h4 className="text-xl font-bold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)]">
                      {item.title[lang] || item.title.EN}
                    </h4>

                    <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                      {item.description[lang] || item.description.EN}
                    </p>
                  </div>

                  <div className="absolute bottom-0 left-0 h-1 w-0 bg-[var(--brand)] transition-all duration-500 group-hover:w-full" />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Applications */}
        <div className="mt-20">
          <div className="mb-10 max-w-2xl">
            <span className="text-xs font-bold tracking-[0.18em] text-[var(--brand)]">
              {t.applicationEyebrow}
            </span>

            <h3 className="mt-4 text-2xl font-bold text-[var(--foreground)] sm:text-3xl">
              {t.applicationHeading}
            </h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {applicationItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={`${lang}-application-${index}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group flex items-start gap-4 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 transition-all duration-300 hover:border-[var(--brand)]"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--brand)] transition-all duration-300 group-hover:bg-[var(--brand)] group-hover:text-white">
                    <Icon size={22} />
                  </div>

                  <div>
                    <h4 className="font-bold text-[var(--foreground)] transition-colors group-hover:text-[var(--brand)]">
                      {item.title[lang] || item.title.EN}
                    </h4>

                    <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                      {item.description[lang] || item.description.EN}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 flex flex-col justify-between gap-5 border-t border-[var(--border)] pt-7 sm:flex-row sm:items-center"
        >
          <div>
            <span className="text-[10px] font-bold tracking-[0.2em] text-[var(--brand)]">
              {t.bottomLabel}
            </span>

            <p className="mt-2 text-lg font-semibold text-[var(--foreground)] sm:text-xl">
              {t.bottomText}
            </p>
          </div>

          <ArrowUpRight size={28} className="text-[var(--brand)]" />
        </motion.div>

      </div>
    </section>
  );
}
