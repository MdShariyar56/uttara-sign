
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Layers3,
  Eye,
  ShieldCheck,
  Store,
  Building2,
  BriefcaseBusiness,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "ABOUT ACRYLIC SIGNAGE",
    heading: "What Is Acrylic Signage?",
    description:
      "Acrylic signage offers a clean, polished, and professional way to display your brand. Its smooth surface and versatile design possibilities make it suitable for a wide range of business environments.",
    featuresHeading: "Why Choose Acrylic Signage?",
    featuresDescription:
      "A combination of visual appeal, design flexibility, and a refined finish.",
    features: [
      {
        title: "Clean & Modern Appearance",
        description:
          "Smooth surfaces and a polished finish create a neat, contemporary visual impression.",
      },
      {
        title: "Flexible Design Options",
        description:
          "Available in different shapes, sizes, colors, and styles to suit your brand identity.",
      },
      {
        title: "Professional Brand Display",
        description:
          "A refined signage option that helps businesses present their identity clearly.",
      },
    ],
    applicationsHeading: "Where Can It Be Used?",
    applicationsDescription:
      "Acrylic signage can complement different types of commercial and professional spaces.",
    applications: [
      {
        title: "Retail Stores",
        description:
          "Display store names, logos, and promotional branding.",
      },
      {
        title: "Commercial Buildings",
        description:
          "Create clear and professional building identification.",
      },
      {
        title: "Offices & Corporate Spaces",
        description:
          "Enhance reception areas, meeting spaces, and office branding.",
      },
    ],
    bottomNote:
      "Thoughtfully designed signage helps your brand make a lasting impression.",
  },

  বাংলা: {
    eyebrow: "অ্যাক্রিলিক সাইনেজ সম্পর্কে",
    heading: "অ্যাক্রিলিক সাইনেজ কী?",
    description:
      "অ্যাক্রিলিক সাইনেজ আপনার ব্র্যান্ডকে পরিচিত করানোর একটি মার্জিত ও পেশাদার মাধ্যম। এর মসৃণ পৃষ্ঠ এবং বিভিন্ন ডিজাইনের সুবিধা একে বিভিন্ন ব্যবসায়িক পরিবেশের জন্য উপযোগী করে তোলে।",
    featuresHeading: "কেন অ্যাক্রিলিক সাইনেজ বেছে নেবেন?",
    featuresDescription:
      "আকর্ষণীয় ডিজাইন, নমনীয়তা এবং পরিপাটি ফিনিশের সমন্বয়।",
    features: [
      {
        title: "পরিপাটি ও আধুনিক লুক",
        description:
          "মসৃণ পৃষ্ঠ এবং সুন্দর ফিনিশ আপনার প্রতিষ্ঠানে আধুনিক ভিজ্যুয়াল পরিচিতি তৈরি করে।",
      },
      {
        title: "বিভিন্ন ডিজাইনের সুবিধা",
        description:
          "আপনার ব্র্যান্ডের সঙ্গে মানানসই বিভিন্ন আকার, রং ও স্টাইলে তৈরি করা যায়।",
      },
      {
        title: "পেশাদার ব্র্যান্ড পরিচিতি",
        description:
          "প্রতিষ্ঠানের পরিচয়কে স্পষ্ট ও আকর্ষণীয়ভাবে তুলে ধরতে সাহায্য করে।",
      },
    ],
    applicationsHeading: "কোথায় ব্যবহার করা যায়?",
    applicationsDescription:
      "বিভিন্ন ব্যবসায়িক ও পেশাদার জায়গায় অ্যাক্রিলিক সাইনেজ ব্যবহার করা যায়।",
    applications: [
      {
        title: "রিটেইল স্টোর",
        description:
          "দোকানের নাম, লোগো এবং প্রচারণামূলক ব্র্যান্ডিং প্রদর্শনে।",
      },
      {
        title: "বাণিজ্যিক ভবন",
        description:
          "ভবনের পরিচিতি স্পষ্ট ও পেশাদারভাবে তুলে ধরতে।",
      },
      {
        title: "অফিস ও কর্পোরেট স্পেস",
        description:
          "রিসেপশন, মিটিং স্পেস এবং অফিসের ব্র্যান্ডিং উন্নত করতে।",
      },
    ],
    bottomNote:
      "পরিকল্পিত সাইনেজ আপনার ব্র্যান্ডকে মানুষের মনে সুন্দরভাবে তুলে ধরে।",
  },
};

const featureIcons = [Sparkles, Layers3, Eye];

const applicationIcons = [Store, Building2, BriefcaseBusiness];

export default function AcrylicSignageOverview() {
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
      id="acrylic-signage-details"
      className="bg-[var(--background)] px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Introduction */}
        <motion.div
          key={`intro-${lang}`}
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

        {/* Features */}
        <div className="mt-16 lg:mt-20">

          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h3 className="text-xl font-bold text-[var(--foreground)] sm:text-2xl">
                {t.featuresHeading}
              </h3>

              <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                {t.featuresDescription}
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {t.features.map((item, index) => {
              const Icon = featureIcons[index];

              return (
                <motion.div
                  key={`${lang}-feature-${index}`}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                  className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)]/40 sm:p-8"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--brand)]/10 text-[var(--brand)] transition-colors duration-300">
                    <Icon size={23} strokeWidth={1.7} />
                  </div>

                  <h4 className="mt-7 text-base font-bold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)] sm:text-lg">
                    {item.title}
                  </h4>

                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                    {item.description}
                  </p>

                  <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[var(--brand)] transition-all duration-500 group-hover:w-full" />

                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Applications */}
        <div className="mt-20 lg:mt-24">

          <motion.div
            key={`applications-heading-${lang}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-9 max-w-2xl"
          >
            <h3 className="text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl">
              {t.applicationsHeading}
            </h3>

            <p className="mt-3 text-sm leading-7 text-[var(--muted)] sm:text-[15px]">
              {t.applicationsDescription}
            </p>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-3">
            {t.applications.map((item, index) => {
              const Icon = applicationIcons[index];

              return (
                <motion.div
                  key={`${lang}-application-${index}`}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                  className="group rounded-2xl border border-[var(--border)] bg-[var(--background)] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)]/40 hover:bg-[var(--surface)] sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)]">
                      <Icon size={22} strokeWidth={1.7} />
                    </div>

                    <ArrowUpRight
                      size={19}
                      className="text-[var(--muted)] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--brand)]"
                    />
                  </div>

                  <h4 className="mt-7 text-base font-bold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)] sm:text-lg">
                    {item.title}
                  </h4>

                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Note */}
        <motion.div
          key={`note-${lang}`}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 flex flex-col items-center justify-center gap-3 border-t border-[var(--border)] pt-8 text-center sm:flex-row"
        >
          <CheckCircle2
            size={18}
            className="shrink-0 text-[var(--brand)]"
          />

          <p className="text-sm font-medium leading-7 text-[var(--muted)]">
            {t.bottomNote}
          </p>
        </motion.div>

      </div>
    </section>
  );
}
