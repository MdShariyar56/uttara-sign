
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Building2,
  Sparkles,
  Eye,
  BriefcaseBusiness,
  Store,
  Hotel,
  ShoppingBag,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "OFFICE & RECEPTION SIGNAGE",
    heading: "Make Your Workspace Speak Your Brand.",
    description:
      "Office and reception signs help create a professional environment while making your business identity clear to visitors, clients, and employees.",
    featuresTitle: "Why Office Signage Matters",
    features: [
      {
        title: "Professional First Impression",
        description:
          "Create a welcoming and professional experience for every visitor.",
      },
      {
        title: "Stronger Brand Identity",
        description:
          "Bring your brand colors, style, and identity into your workspace.",
      },
      {
        title: "Clear Navigation",
        description:
          "Help visitors identify rooms, departments, and important areas.",
      },
    ],
    applicationsTitle: "Where These Signs Work Best",
    applicationsDescription:
      "Thoughtfully designed signage can enhance different spaces throughout your workplace.",
    applications: [
      "Office Reception",
      "Corporate Offices",
      "Meeting Rooms",
      "Retail Showrooms",
      "Hotels & Hospitality",
      "Commercial Spaces",
    ],
    note: "Every workspace has a different identity. Signage can be planned around your interior and branding requirements.",
    noteLabel: "DESIGNED FOR YOUR SPACE",
  },

  "বাংলা": {
    eyebrow: "অফিস ও রিসেপশন সাইনেজ",
    heading: "আপনার কর্মস্থলেই ফুটে উঠুক ব্র্যান্ডের পরিচয়।",
    description:
      "অফিস ও রিসেপশন সাইন আপনার প্রতিষ্ঠানে তৈরি করে পেশাদার পরিবেশ। একইসাথে দর্শনার্থী, ক্লায়েন্ট ও কর্মীদের কাছে প্রতিষ্ঠানের পরিচয় তুলে ধরে।",
    featuresTitle: "অফিস সাইনেজ কেন গুরুত্বপূর্ণ",
    features: [
      {
        title: "পেশাদার প্রথম অভিজ্ঞতা",
        description:
          "প্রতিটি দর্শনার্থীর জন্য তৈরি করুন সুন্দর ও স্বাগতপূর্ণ পরিবেশ।",
      },
      {
        title: "ব্র্যান্ডের পরিচিতি",
        description:
          "আপনার ব্র্যান্ডের রং, ডিজাইন ও পরিচয় কর্মস্থলের সাথে যুক্ত করুন।",
      },
      {
        title: "সহজ দিকনির্দেশনা",
        description:
          "রুম, বিভাগ এবং গুরুত্বপূর্ণ স্থান সহজে খুঁজে পেতে সাহায্য করুন।",
      },
    ],
    applicationsTitle: "যেসব স্থানে ব্যবহার করা যায়",
    applicationsDescription:
      "পরিকল্পিত সাইনেজ আপনার কর্মস্থলের বিভিন্ন স্থানকে আরও সুন্দর ও পরিচ্ছন্ন করে তুলতে পারে।",
    applications: [
      "অফিস রিসেপশন",
      "কর্পোরেট অফিস",
      "মিটিং রুম",
      "রিটেইল শোরুম",
      "হোটেল ও হসপিটালিটি",
      "কমার্শিয়াল স্পেস",
    ],
    note: "প্রতিটি কর্মস্থলের নিজস্ব পরিচয় রয়েছে। আপনার ইন্টেরিয়র ও ব্র্যান্ডিংয়ের চাহিদা অনুযায়ী সাইনেজ পরিকল্পনা করা যায়।",
    noteLabel: "আপনার স্পেসের জন্য পরিকল্পিত",
  },
};

const featureIcons = [
  Sparkles,
  Building2,
  Eye,
];

const applicationIcons = [
  Building2,
  BriefcaseBusiness,
  BriefcaseBusiness,
  Store,
  Hotel,
  ShoppingBag,
];

export default function OfficeReceptionSignsOverview() {
  const [language, setLanguage] = useState("EN");

  useEffect(() => {
    const updateLanguage = () => {
      const savedLanguage = localStorage.getItem(
        LANGUAGE_STORAGE_KEY
      );

      setLanguage(savedLanguage === "বাংলা" ? "বাংলা" : "EN");
    };

    updateLanguage();

    window.addEventListener(
      "uttara-language-change",
      updateLanguage
    );

    window.addEventListener("storage", updateLanguage);

    return () => {
      window.removeEventListener(
        "uttara-language-change",
        updateLanguage
      );

      window.removeEventListener("storage", updateLanguage);
    };
  }, []);

  const t = content[language];

  return (
    <section
      id="office-reception-details"
      className="relative overflow-hidden bg-[var(--surface)] px-4 py-20 sm:px-6 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.18em] text-[var(--brand)] sm:text-[11px]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]" />
            {t.eyebrow}
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-[1.3] tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            {t.heading}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-[15px] sm:leading-8">
            {t.description}
          </p>
        </motion.div>

        {/* Features */}
        <div className="mt-16 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">

          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--brand)]/10 text-[var(--brand)]">
              <Building2 size={27} />
            </div>

            <h3 className="max-w-sm text-2xl font-bold leading-snug text-[var(--foreground)] sm:text-3xl">
              {t.featuresTitle}
            </h3>

            <div className="mt-7 h-1 w-16 rounded-full bg-[var(--brand)]" />

            <div className="mt-7 space-y-6">
              {t.features.map((feature, index) => {
                const Icon = featureIcons[index];

                return (
                  <div
                    key={feature.title}
                    className="flex gap-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--brand)]">
                      <Icon size={19} />
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-[var(--foreground)]">
                        {feature.title}
                      </h4>

                      <p className="mt-1 text-xs leading-6 text-[var(--muted)] sm:text-sm">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Application Cards */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl border border-[var(--border)] bg-[var(--background)] p-6 sm:p-8 lg:p-10"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-[var(--foreground)] sm:text-2xl">
                  {t.applicationsTitle}
                </h3>

                <p className="mt-2 text-xs leading-6 text-[var(--muted)] sm:text-sm">
                  {t.applicationsDescription}
                </p>
              </div>

              <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--brand)]/10 text-[var(--brand)] sm:flex">
                <ArrowUpRight size={21} />
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {t.applications.map((item, index) => {
                const Icon = applicationIcons[index];

                return (
                  <div
                    key={item}
                    className="group flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)]/40"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--background)] text-[var(--brand)] transition-colors duration-300 group-hover:bg-[var(--brand)] group-hover:text-white">
                      <Icon size={19} />
                    </div>

                    <span className="text-sm font-semibold text-[var(--foreground)]">
                      {item}
                    </span>

                    <CheckCircle2
                      size={16}
                      className="ml-auto shrink-0 text-[var(--muted)] transition-colors duration-300 group-hover:text-[var(--brand)]"
                    />
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex flex-col gap-4 rounded-2xl border border-[var(--brand)]/15 bg-[var(--brand)]/[0.04] p-5 sm:flex-row sm:items-center sm:p-6"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--brand)] text-white">
            <Sparkles size={20} />
          </div>

          <div>
            <p className="text-[10px] font-bold tracking-[0.16em] text-[var(--brand)] sm:text-[11px]">
              {t.noteLabel}
            </p>

            <p className="mt-1 text-sm leading-7 text-[var(--foreground)]">
              {t.note}
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
