
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Store,
  Eye,
  Palette,
  Building2,
  BriefcaseBusiness,
  ShoppingBag,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const content = {
  EN: {
    eyebrow: "ABOUT SHOPFRONT SIGNAGE",
    heading: "What Is Shopfront Signage?",
    description:
      "Shopfront signage is the visual identity displayed on the front of a business. It helps customers recognize your brand, understand your business and create a memorable first impression.",
    featuresTitle: "Why Does Shopfront Signage Matter?",
    features: [
      {
        icon: Eye,
        title: "Better Visibility",
        description:
          "Make your business easier to notice with a clear and well-planned storefront presentation.",
      },
      {
        icon: Palette,
        title: "Brand Recognition",
        description:
          "Use consistent colors, typography and visual elements to communicate your brand identity.",
      },
      {
        icon: Sparkles,
        title: "Professional Appearance",
        description:
          "Create a welcoming and organized storefront that reflects your business personality.",
      },
    ],
    applicationsTitle: "Where Can It Be Used?",
    applicationsDescription:
      "Shopfront signage can be planned for different types of commercial spaces.",
    applications: [
      {
        icon: Store,
        title: "Retail Stores",
        description: "Create a recognizable identity for your retail storefront.",
      },
      {
        icon: Building2,
        title: "Commercial Buildings",
        description: "Give business premises a clear and professional appearance.",
      },
      {
        icon: BriefcaseBusiness,
        title: "Corporate Offices",
        description: "Present your company identity at office entrances.",
      },
      {
        icon: ShoppingBag,
        title: "Shopping Spaces",
        description: "Help individual stores stand out within shopping areas.",
      },
    ],
    note: "A well-planned storefront can make your brand easier to recognize.",
    button: "Discuss Your Project",
  },

  বাংলা: {
    eyebrow: "শপফ্রন্ট সাইনেজ সম্পর্কে",
    heading: "Shopfront Signage কী?",
    description:
      "Shopfront Signage হলো একটি ব্যবসা প্রতিষ্ঠানের সামনের অংশে প্রদর্শিত ভিজ্যুয়াল পরিচয়। এটি গ্রাহকদের আপনার ব্র্যান্ড চিনতে এবং ব্যবসা সম্পর্কে ধারণা পেতে সাহায্য করে।",
    featuresTitle: "Shopfront Signage কেন গুরুত্বপূর্ণ?",
    features: [
      {
        icon: Eye,
        title: "আরও ভালো দৃশ্যমানতা",
        description:
          "পরিকল্পিত স্টোরফ্রন্ট ডিজাইনের মাধ্যমে আপনার ব্যবসাকে সহজে নজরে আনুন।",
      },
      {
        icon: Palette,
        title: "ব্র্যান্ড পরিচিতি",
        description:
          "ব্র্যান্ডের রং, টাইপোগ্রাফি এবং ভিজ্যুয়াল উপাদানের মাধ্যমে পরিচয় তুলে ধরুন।",
      },
      {
        icon: Sparkles,
        title: "পেশাদার উপস্থাপনা",
        description:
          "আপনার ব্যবসার বৈশিষ্ট্য অনুযায়ী সুন্দর ও গোছানো স্টোরফ্রন্ট তৈরি করুন।",
      },
    ],
    applicationsTitle: "কোথায় ব্যবহার করা যায়?",
    applicationsDescription:
      "বিভিন্ন ধরনের কমার্শিয়াল স্পেসের জন্য Shopfront Signage পরিকল্পনা করা যায়।",
    applications: [
      {
        icon: Store,
        title: "রিটেইল স্টোর",
        description: "আপনার দোকানের জন্য তৈরি করুন সহজে চেনা যায় এমন পরিচয়।",
      },
      {
        icon: Building2,
        title: "কমার্শিয়াল বিল্ডিং",
        description: "ব্যবসা প্রতিষ্ঠানের জন্য তৈরি করুন পেশাদার উপস্থাপনা।",
      },
      {
        icon: BriefcaseBusiness,
        title: "কর্পোরেট অফিস",
        description: "অফিসের প্রবেশপথে তুলে ধরুন প্রতিষ্ঠানের পরিচয়।",
      },
      {
        icon: ShoppingBag,
        title: "শপিং স্পেস",
        description: "শপিং এরিয়ার মধ্যে আপনার স্টোরকে আলাদা পরিচয় দিন।",
      },
    ],
    note: "পরিকল্পিত স্টোরফ্রন্ট আপনার ব্র্যান্ডকে সহজে পরিচিত করতে সাহায্য করে।",
    button: "প্রজেক্ট নিয়ে কথা বলুন",
  },
};

export default function ShopfrontSignageOverview() {
  const [language, setLanguage] = useState("EN");

  useEffect(() => {
    const updateLanguage = () => {
      const saved = localStorage.getItem("uttara-language");
      setLanguage(saved === "বাংলা" ? "বাংলা" : "EN");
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
      id="shopfront-signage-details"
      className="overflow-hidden bg-[var(--background)] px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Introduction */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-4 flex items-center justify-center gap-2"
          >
            <span className="h-[2px] w-8 bg-[var(--brand)]" />
            <span className="text-[10px] font-semibold tracking-[0.16em] text-[var(--brand)] sm:text-[11px]">
              {t.eyebrow}
            </span>
            <span className="h-[2px] w-8 bg-[var(--brand)]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl"
          >
            {t.heading}
          </motion.h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-[15px] sm:leading-8">
            {t.description}
          </p>
        </div>

        {/* Features */}
        <div className="mt-16">
          <h3 className="mb-7 text-xl font-semibold text-[var(--foreground)] sm:text-2xl">
            {t.featuresTitle}
          </h3>

          <div className="grid gap-5 md:grid-cols-3">
            {t.features.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)]/40 sm:p-8"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--brand)]/10 text-[var(--brand)]">
                    <Icon size={23} />
                  </div>

                  <h4 className="text-lg font-semibold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)]">
                    {item.title}
                  </h4>

                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                    {item.description}
                  </p>

                  <div className="mt-7 h-[2px] w-10 bg-[var(--brand)] transition-all duration-300 group-hover:w-16" />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Applications */}
        <div className="mt-20">
          <div className="mb-9 max-w-2xl">
            <h3 className="text-2xl font-bold text-[var(--foreground)] sm:text-3xl">
              {t.applicationsTitle}
            </h3>

            <p className="mt-3 text-sm leading-7 text-[var(--muted)] sm:text-[15px]">
              {t.applicationsDescription}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.applications.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)]/40 hover:bg-[var(--surface)]"
                >
                  <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)]">
                    <Icon size={21} />
                  </div>

                  <h4 className="text-base font-semibold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)]">
                    {item.title}
                  </h4>

                  <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Note */}
        <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--brand)]/10 text-[var(--brand)]">
              <Sparkles size={20} />
            </div>

            <p className="max-w-xl text-sm font-medium leading-7 text-[var(--foreground)] sm:text-[15px]">
              {t.note}
            </p>
          </div>

          <Link
            href="/get-a-quote"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[var(--brand)] transition-all hover:gap-3"
          >
            {t.button}
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
