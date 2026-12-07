
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  MapPin,
  Building2,
  Map,
  Navigation,
  ArrowUpRight,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const coverageItems = [
  {
    key: "uttara",
    number: "01",
    icon: Building2,
    title: {
      EN: "Uttara & Nearby",
      বাংলা: "উত্তরা ও আশেপাশে",
    },
    description: {
      EN: "Planning a signage project around Uttara? Share your requirements and let us discuss the possibilities.",
      বাংলা:
        "উত্তরা বা আশেপাশে সাইনেজ প্রজেক্ট করার পরিকল্পনা করছেন? আপনার প্রয়োজন আমাদের জানান।",
    },
    value: "Uttara, Dhaka",
    action: {
      EN: "Check Availability",
      বাংলা: "সার্ভিসের সুযোগ জানুন",
    },
  },
  {
    key: "dhaka",
    number: "02",
    icon: Map,
    title: {
      EN: "Across Dhaka",
      বাংলা: "ঢাকার বিভিন্ন এলাকায়",
    },
    description: {
      EN: "Have a business or commercial project elsewhere in Dhaka? Contact us to discuss your location.",
      বাংলা:
        "ঢাকার অন্য কোনো এলাকায় আপনার ব্যবসা বা কমার্শিয়াল প্রজেক্ট আছে? লোকেশন নিয়ে আমাদের সঙ্গে কথা বলুন।",
    },
    value: "Dhaka, Bangladesh",
    action: {
      EN: "Discuss Your Project",
      বাংলা: "প্রজেক্ট নিয়ে কথা বলুন",
    },
  },
  {
    key: "outside",
    number: "03",
    icon: Navigation,
    title: {
      EN: "Outside Dhaka",
      বাংলা: "ঢাকার বাইরে",
    },
    description: {
      EN: "Located outside Dhaka? Tell us about your project so our team can review the location and requirements.",
      বাংলা:
        "ঢাকার বাইরে আপনার কোনো প্রজেক্ট আছে? লোকেশন ও প্রয়োজনীয় তথ্য জানালে আমরা বিষয়টি পর্যালোচনা করতে পারব।",
    },
    value: "Across Bangladesh",
    action: {
      EN: "Contact Our Team",
      বাংলা: "যোগাযোগ করুন",
    },
  },
];

const content = {
  EN: {
    eyebrow: "OUR SERVICE AREAS",
    heading: "Wherever Your Project Takes You.",
    description:
      "Every location has different requirements. Tell us where your project is based, and we'll help you explore the available signage solutions.",
    bottomLabel: "NOT SURE IF WE COVER YOUR AREA?",
    bottomText:
      "Share your project location with us. We'll discuss the possibilities together.",
  },

  বাংলা: {
    eyebrow: "আমাদের সার্ভিস এরিয়া",
    heading: "আপনার প্রজেক্ট যেখানেই হোক।",
    description:
      "প্রতিটি লোকেশনের প্রয়োজন আলাদা। আপনার প্রজেক্ট কোথায় তা আমাদের জানান, আমরা সম্ভাব্য সাইনেজ সমাধান নিয়ে আলোচনা করব।",
    bottomLabel: "আপনার এলাকায় সার্ভিস পাওয়া যাবে কি না নিশ্চিত নন?",
    bottomText:
      "আপনার প্রজেক্টের লোকেশন আমাদের জানান। আমরা একসঙ্গে সম্ভাব্য সমাধান নিয়ে আলোচনা করব।",
  },
};

export default function ServiceAreasCoverage() {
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

    window.addEventListener(
      "uttara-language-change",
      handleLangChange
    );

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener(
        "uttara-language-change",
        handleLangChange
      );

      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const t = content[lang] || content.EN;

  return (
    <section
      id="service-coverage"
      className="relative overflow-hidden bg-[var(--surface)] py-20 sm:py-24 lg:py-28"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-[var(--brand)] opacity-[0.05] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <motion.div
          key={`heading-${lang}`}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-2xl"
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

        {/* Coverage Cards */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {coverageItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={`${lang}-${item.key}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="group relative flex min-h-[340px] flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-[var(--brand)] sm:p-7"
              >
                {/* Number & Icon */}
                <div className="flex items-start justify-between">
                  <span className="text-xs font-bold tracking-widest text-[var(--muted)]">
                    {item.number}
                  </span>

                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--brand)] transition-all duration-500 group-hover:bg-[var(--brand)] group-hover:text-white">
                    <Icon size={23} strokeWidth={1.7} />
                  </span>
                </div>

                {/* Content */}
                <div className="mt-auto pt-12">
                  <h3 className="text-xl font-bold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)]">
                    {item.title[lang] || item.title.EN}
                  </h3>

                  <p className="mt-3 min-h-[84px] text-sm leading-7 text-[var(--muted)]">
                    {item.description[lang] || item.description.EN}
                  </p>

                  <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-[var(--foreground)]">
                    <MapPin
                      size={16}
                      className="shrink-0 text-[var(--brand)]"
                    />
                    {item.value}
                  </p>

                  {/* Action Link */}
                  <Link
                    href="/contact"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[var(--brand)]"
                  >
                    {item.action[lang] || item.action.EN}

                    <ArrowUpRight
                      size={17}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </Link>
                </div>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-[var(--brand)] transition-all duration-500 group-hover:w-full" />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex flex-col justify-between gap-5 border-t border-[var(--border)] pt-7 sm:flex-row sm:items-center"
        >
          <div>
            <span className="text-[10px] font-bold tracking-[0.2em] text-[var(--brand)]">
              {t.bottomLabel}
            </span>

            <p className="mt-2 text-lg font-semibold text-[var(--foreground)] sm:text-xl">
              {t.bottomText}
            </p>
          </div>

          <ArrowUpRight
            size={28}
            className="text-[var(--brand)]"
          />
        </motion.div>
      </div>
    </section>
  );
}
