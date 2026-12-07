
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Lightbulb,
  Sun,
  Eye,
  Store,
  Building2,
  BriefcaseBusiness,
  CheckCircle2,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "UNDERSTANDING LED SIGNAGE",
    heading: "What Is LED Signage?",
    description:
      "LED signage uses light-emitting technology to create bright, clear and visually engaging signs. It helps businesses communicate their identity and improve visibility in different environments.",
    introPoint: "A modern way to make your brand more visible.",
    featuresHeading: "Why Choose LED Signage?",
    featuresDescription:
      "Bring your brand into focus with signage that combines visibility, flexibility and visual appeal.",
    features: [
      {
        icon: Lightbulb,
        title: "Illuminated Visibility",
        description:
          "Designed to attract attention with clear and noticeable lighting, especially in low-light environments.",
      },
      {
        icon: Sun,
        title: "Versatile Design",
        description:
          "Available in different styles, shapes and lighting arrangements to complement your brand identity.",
      },
      {
        icon: Eye,
        title: "Stronger Brand Presence",
        description:
          "Create a recognizable visual identity for your storefront, office or commercial space.",
      },
    ],
    applicationsHeading: "Where Can LED Signs Be Used?",
    applicationsDescription:
      "LED signage can be adapted for different business environments and branding purposes.",
    applications: [
      {
        icon: Store,
        title: "Retail Stores",
        description:
          "Make storefronts and shop names more noticeable.",
      },
      {
        icon: Building2,
        title: "Commercial Buildings",
        description:
          "Highlight business identities on building exteriors.",
      },
      {
        icon: BriefcaseBusiness,
        title: "Offices & Corporate Spaces",
        description:
          "Create a professional and recognizable office identity.",
      },
    ],
    bottomNote:
      "The right LED signage depends on your location, design goals, visibility requirements and installation environment.",
    bottomLabel: "LIGHT UP YOUR BRAND IDENTITY",
  },

  বাংলা: {
    eyebrow: "এলইডি সাইনেজ সম্পর্কে জানুন",
    heading: "LED Signage কী?",
    description:
      "LED Signage হলো আলো নির্গতকারী প্রযুক্তির মাধ্যমে তৈরি উজ্জ্বল ও আকর্ষণীয় সাইন। এটি বিভিন্ন পরিবেশে ব্যবসার পরিচিতি তুলে ধরতে এবং দৃশ্যমানতা বাড়াতে সাহায্য করে।",
    introPoint: "আপনার ব্র্যান্ডকে আরও দৃশ্যমান করার আধুনিক উপায়।",
    featuresHeading: "কেন LED Signage বেছে নেবেন?",
    featuresDescription:
      "দৃশ্যমানতা, ডিজাইনের স্বাধীনতা এবং আকর্ষণীয় উপস্থাপনার সমন্বয়ে আপনার ব্র্যান্ডকে আরও ফুটিয়ে তুলুন।",
    features: [
      {
        icon: Lightbulb,
        title: "আলোকিত দৃশ্যমানতা",
        description:
          "বিশেষ করে কম আলোযুক্ত পরিবেশেও সহজে নজরে আসার মতো আলোকিত সাইনেজ।",
      },
      {
        icon: Sun,
        title: "বিভিন্ন ডিজাইনের সুযোগ",
        description:
          "আপনার ব্র্যান্ডের পরিচয়ের সঙ্গে মানানসই বিভিন্ন স্টাইল, আকৃতি ও আলোর বিন্যাসে তৈরি করা যায়।",
      },
      {
        icon: Eye,
        title: "ব্র্যান্ডের শক্তিশালী উপস্থিতি",
        description:
          "আপনার দোকান, অফিস কিংবা বাণিজ্যিক স্থানে তৈরি করুন সহজে চেনা যায় এমন ব্র্যান্ড পরিচিতি।",
      },
    ],
    applicationsHeading: "কোথায় LED Signage ব্যবহার করা যায়?",
    applicationsDescription:
      "বিভিন্ন ব্যবসায়িক পরিবেশ ও ব্র্যান্ডিংয়ের প্রয়োজনে LED Signage ব্যবহার করা যায়।",
    applications: [
      {
        icon: Store,
        title: "রিটেইল স্টোর",
        description:
          "দোকানের নাম ও শপফ্রন্টকে আরও দৃশ্যমান করে তুলুন।",
      },
      {
        icon: Building2,
        title: "বাণিজ্যিক ভবন",
        description:
          "ভবনের বাইরের অংশে ব্যবসার পরিচিতি তুলে ধরুন।",
      },
      {
        icon: BriefcaseBusiness,
        title: "অফিস ও কর্পোরেট স্পেস",
        description:
          "অফিসের জন্য তৈরি করুন পেশাদার ও পরিচিত ব্র্যান্ড পরিচিতি।",
      },
    ],
    bottomNote:
      "সঠিক LED Signage নির্বাচন নির্ভর করে আপনার অবস্থান, ডিজাইনের লক্ষ্য, দৃশ্যমানতার প্রয়োজন এবং ইনস্টলেশনের পরিবেশের ওপর।",
    bottomLabel: "আলোয় ফুটিয়ে তুলুন আপনার ব্র্যান্ড",
  },
};

export default function LEDSignageOverview() {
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
    <section
      id="led-signage-details"
      className="relative overflow-hidden bg-[var(--background)] px-5 py-20 transition-colors duration-300 sm:px-8 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Introduction */}
        <motion.div
          key={`intro-${lang}`}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-[2px] w-9 bg-[var(--brand)]" />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand)]">
              {t.eyebrow}
            </span>

            <span className="h-[2px] w-9 bg-[var(--brand)]" />
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            {t.heading}
          </h2>

          <p className="mt-6 text-sm leading-8 text-[var(--muted)] sm:text-base">
            {t.description}
          </p>

          <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-3">
            <CheckCircle2 size={17} className="text-[var(--brand)]" />

            <span className="text-xs font-semibold text-[var(--foreground)] sm:text-sm">
              {t.introPoint}
            </span>
          </div>
        </motion.div>

        {/* Features */}
        <div className="mt-24">
          <motion.div
            key={`features-heading-${lang}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10 max-w-2xl"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand)]">
              01 / FEATURES
            </span>

            <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-[var(--foreground)] sm:text-3xl">
              {t.featuresHeading}
            </h3>

            <p className="mt-4 text-sm leading-7 text-[var(--muted)] sm:text-base">
              {t.featuresDescription}
            </p>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-3">
            {t.features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={`${lang}-${feature.title}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.12,
                  }}
                  className="group relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[var(--brand)]/40 hover:shadow-xl hover:shadow-black/[0.04]"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--background)] text-[var(--brand)] transition-colors duration-300 group-hover:bg-[var(--brand)] group-hover:text-white">
                      <Icon size={25} strokeWidth={1.8} />
                    </div>

                    <span className="text-sm font-bold tracking-widest text-[var(--muted)]">
                      {lang === "বাংলা"
                        ? ["০১", "০২", "০৩"][index]
                        : ["01", "02", "03"][index]}
                    </span>
                  </div>

                  <h4 className="mt-8 text-xl font-bold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)]">
                    {feature.title}
                  </h4>

                  <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                    {feature.description}
                  </p>

                  <div className="mt-7 h-[2px] w-10 bg-[var(--brand)] transition-all duration-500 group-hover:w-full" />

                  <ArrowUpRight
                    size={20}
                    className="absolute bottom-8 right-7 text-[var(--muted)] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--brand)]"
                  />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Applications */}
        <div className="mt-24">
          <motion.div
            key={`applications-heading-${lang}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-10 max-w-2xl"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand)]">
              02 / APPLICATIONS
            </span>

            <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-[var(--foreground)] sm:text-3xl">
              {t.applicationsHeading}
            </h3>

            <p className="mt-4 text-sm leading-7 text-[var(--muted)] sm:text-base">
              {t.applicationsDescription}
            </p>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-3">
            {t.applications.map((application, index) => {
              const Icon = application.icon;

              return (
                <motion.div
                  key={`${lang}-${application.title}`}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.12,
                  }}
                  className="group flex gap-5 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 transition-all duration-300 hover:border-[var(--brand)]/50 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--brand)] transition-colors duration-300 group-hover:bg-[var(--brand)] group-hover:text-white">
                    <Icon size={22} />
                  </div>

                  <div>
                    <h4 className="text-base font-bold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)]">
                      {application.title}
                    </h4>

                    <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                      {application.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Note */}
        <motion.div
          key={`bottom-${lang}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 flex flex-col gap-5 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--brand)]/10 text-[var(--brand)]">
              <Sparkles size={23} />
            </div>

            <div>
              <h4 className="text-sm font-bold text-[var(--foreground)]">
                {t.bottomLabel}
              </h4>

              <p className="mt-2 max-w-3xl text-sm leading-7 text-[var(--muted)]">
                {t.bottomNote}
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
