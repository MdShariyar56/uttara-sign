
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Eye,
  Building2,
  Navigation,
  ShieldCheck,
  Target,
  MapPin,
  Store,
  Hotel,
  Factory,
  ShoppingBag,
  CarFront,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "ABOUT PYLON & OUTDOOR SIGNS",
    heading: "Make Your Business Visible Beyond the Building.",
    description:
      "Pylon and outdoor signs help businesses create a recognizable presence from a distance. With distinctive structures and clear brand presentation, they can guide visitors and strengthen your business identity.",
    featuresTitle: "Why Outdoor Signage Matters",
    features: [
      {
        icon: Eye,
        title: "Better Visibility",
        description:
          "Help your business stand out and become easier to notice from nearby roads and surrounding areas.",
      },
      {
        icon: Target,
        title: "Strong Brand Presence",
        description:
          "Present your business identity through a consistent and recognizable outdoor display.",
      },
      {
        icon: Navigation,
        title: "Clear Direction",
        description:
          "Help visitors identify your location and find your business more easily.",
      },
    ],
    applicationsTitle: "Where Can These Signs Be Used?",
    applicationsDescription:
      "Outdoor signage can be adapted to different commercial environments and business requirements.",
    applications: [
      { icon: Store, title: "Retail & Showrooms" },
      { icon: Building2, title: "Commercial Buildings" },
      { icon: ShoppingBag, title: "Shopping Centers" },
      { icon: Hotel, title: "Hotels & Hospitality" },
      { icon: Factory, title: "Industrial Facilities" },
      { icon: CarFront, title: "Roadside Businesses" },
    ],
    note:
      "The suitable structure, placement, and design depend on the site conditions and project requirements.",
  },

  "বাংলা": {
    eyebrow: "পাইলন ও আউটডোর সাইন সম্পর্কে",
    heading: "আপনার ব্যবসার পরিচিতি ছড়িয়ে দিন ভবনের বাইরেও।",
    description:
      "পাইলন ও আউটডোর সাইন দূর থেকেই ব্যবসার পরিচিতি তুলে ধরতে সাহায্য করে। স্বতন্ত্র কাঠামো এবং পরিষ্কার ব্র্যান্ড প্রেজেন্টেশনের মাধ্যমে দর্শনার্থীদের পথ চিনতে ও আপনার ব্যবসাকে সহজে শনাক্ত করতে সহায়তা করে।",
    featuresTitle: "আউটডোর সাইনেজ কেন গুরুত্বপূর্ণ?",
    features: [
      {
        icon: Eye,
        title: "আরও বেশি দৃশ্যমানতা",
        description:
          "রাস্তা ও আশপাশের এলাকা থেকে আপনার ব্যবসাকে সহজে নজরে আসতে সাহায্য করে।",
      },
      {
        icon: Target,
        title: "ব্র্যান্ডের শক্তিশালী পরিচিতি",
        description:
          "আকর্ষণীয় ও সামঞ্জস্যপূর্ণ আউটডোর ডিজাইনের মাধ্যমে আপনার ব্যবসার পরিচয় তুলে ধরে।",
      },
      {
        icon: Navigation,
        title: "সহজ দিকনির্দেশনা",
        description:
          "দর্শনার্থীদের আপনার ব্যবসার অবস্থান শনাক্ত করতে এবং সহজে পৌঁছাতে সহায়তা করে।",
      },
    ],
    applicationsTitle: "কোথায় ব্যবহার করা যায়?",
    applicationsDescription:
      "বিভিন্ন বাণিজ্যিক পরিবেশ ও ব্যবসার প্রয়োজন অনুযায়ী আউটডোর সাইনেজ তৈরি করা যায়।",
    applications: [
      { icon: Store, title: "রিটেইল ও শোরুম" },
      { icon: Building2, title: "বাণিজ্যিক ভবন" },
      { icon: ShoppingBag, title: "শপিং সেন্টার" },
      { icon: Hotel, title: "হোটেল ও হসপিটালিটি" },
      { icon: Factory, title: "শিল্প প্রতিষ্ঠান" },
      { icon: CarFront, title: "রাস্তার পাশের ব্যবসা" },
    ],
    note:
      "উপযুক্ত কাঠামো, স্থাপনস্থল ও ডিজাইন নির্ভর করবে সাইটের অবস্থা এবং প্রজেক্টের প্রয়োজনীয়তার ওপর।",
  },
};

export default function PylonOutdoorSignsOverview() {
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
      id="pylon-outdoor-details"
      className="relative overflow-hidden bg-[var(--background)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Introduction */}
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[var(--brand)]" />

              <span className="text-[10px] font-bold tracking-[0.18em] text-[var(--brand)] sm:text-[11px]">
                {t.eyebrow}
              </span>
            </div>

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
              {t.heading}
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="relative"
          >
            <div className="absolute -left-5 top-0 h-full w-[2px] bg-[var(--brand)]/70" />

            <p className="pl-6 text-sm leading-8 text-[var(--muted)] sm:text-[15px]">
              {t.description}
            </p>

            <div className="mt-7 flex items-center gap-3 pl-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--brand)]/10 text-[var(--brand)]">
                <ShieldCheck size={21} />
              </div>

              <div>
                <p className="text-xs font-bold text-[var(--foreground)] sm:text-sm">
                  {language === "EN"
                    ? "Designed Around Your Location"
                    : "আপনার লোকেশন অনুযায়ী ডিজাইন"}
                </p>

                <p className="mt-1 text-[11px] text-[var(--muted)]">
                  {language === "EN"
                    ? "Every project starts with understanding the site."
                    : "প্রতিটি প্রজেক্ট শুরু হয় সাইটের অবস্থা বোঝার মাধ্যমে।"}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Features */}
        <div className="mt-20">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h3 className="text-xl font-bold text-[var(--foreground)] sm:text-2xl">
              {t.featuresTitle}
            </h3>

            <span className="text-xs text-[var(--muted)]">
              {language === "EN"
                ? "Built around your business identity"
                : "আপনার ব্যবসার পরিচয়কে কেন্দ্র করে"}
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {t.features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)]/40 sm:p-7"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--brand)]/10 text-[var(--brand)] transition-colors duration-300 group-hover:bg-[var(--brand)] group-hover:text-white">
                    <Icon size={23} strokeWidth={1.7} />
                  </div>

                  <h4 className="text-base font-bold text-[var(--foreground)]">
                    {feature.title}
                  </h4>

                  <p className="mt-3 text-xs leading-7 text-[var(--muted)] sm:text-sm">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Applications */}
        <div className="mt-20 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-9 lg:p-11">
          <div className="mb-9 max-w-2xl">
            <h3 className="text-2xl font-bold text-[var(--foreground)] sm:text-3xl">
              {t.applicationsTitle}
            </h3>

            <p className="mt-3 text-xs leading-7 text-[var(--muted)] sm:text-sm">
              {t.applicationsDescription}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {t.applications.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.07 }}
                  className="flex min-h-[135px] flex-col items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4 text-center transition-all duration-300 hover:border-[var(--brand)]/50"
                >
                  <Icon
                    size={25}
                    strokeWidth={1.6}
                    className="mb-4 text-[var(--brand)]"
                  />

                  <span className="text-xs font-semibold leading-5 text-[var(--foreground)]">
                    {item.title}
                  </span>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-7 flex items-start gap-3 border-t border-[var(--border)] pt-5">
            <MapPin
              size={17}
              className="mt-0.5 shrink-0 text-[var(--brand)]"
            />

            <p className="text-[11px] leading-6 text-[var(--muted)] sm:text-xs">
              {t.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
