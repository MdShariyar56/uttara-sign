
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Layers3,
  Palette,
  ShieldCheck,
  Store,
  Building2,
  BriefcaseBusiness,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "ABOUT ACP BRANDING",
    heading: "What Is ACP Branding?",
    description:
      "ACP (Aluminium Composite Panel) branding uses lightweight composite panels to create clean, modern surfaces for commercial spaces, building exteriors and business identities. It offers flexibility in design, color and finish.",
    featuresTitle: "Why Choose ACP Branding?",
    features: [
      {
        icon: Layers3,
        title: "Modern Appearance",
        description:
          "Create a clean and contemporary look for storefronts, facades and commercial spaces.",
      },
      {
        icon: Palette,
        title: "Flexible Design Options",
        description:
          "Explore different colors, layouts and finishes to complement your brand identity.",
      },
      {
        icon: ShieldCheck,
        title: "Practical Surface Solution",
        description:
          "A versatile panel solution for selected interior and exterior architectural applications.",
      },
    ],
    applicationsTitle: "Where Can ACP Branding Be Used?",
    applicationsDescription:
      "ACP panels can support a variety of commercial and architectural branding applications.",
    applications: [
      {
        icon: Store,
        title: "Retail & Storefronts",
        description:
          "Create a consistent and modern exterior appearance for shops and retail outlets.",
      },
      {
        icon: Building2,
        title: "Commercial Buildings",
        description:
          "Enhance selected building facades with contemporary panel designs.",
      },
      {
        icon: BriefcaseBusiness,
        title: "Corporate Spaces",
        description:
          "Develop a polished visual identity for offices and business environments.",
      },
    ],
    bottomNote:
      "The right panel design starts with understanding your space and brand.",
  },

  "বাংলা": {
    eyebrow: "ACP ব্র্যান্ডিং সম্পর্কে",
    heading: "ACP ব্র্যান্ডিং কী?",
    description:
      "ACP (Aluminium Composite Panel) ব্র্যান্ডিং হলো হালকা কম্পোজিট প্যানেল ব্যবহার করে ব্যবসায়িক স্থান, ভবনের বাইরের অংশ এবং ব্র্যান্ড পরিচিতির জন্য আধুনিক সারফেস তৈরি করার একটি পদ্ধতি। এতে ডিজাইন, রং ও ফিনিশিংয়ের বিভিন্ন সুযোগ রয়েছে।",
    featuresTitle: "কেন ACP ব্র্যান্ডিং বেছে নেবেন?",
    features: [
      {
        icon: Layers3,
        title: "আধুনিক লুক",
        description:
          "স্টোরফ্রন্ট, ভবনের ফ্যাসাড এবং কমার্শিয়াল স্পেসে পরিচ্ছন্ন ও আধুনিক লুক তৈরি করে।",
      },
      {
        icon: Palette,
        title: "বিভিন্ন ডিজাইন অপশন",
        description:
          "আপনার ব্র্যান্ডের সঙ্গে মানানসই বিভিন্ন রং, লেআউট ও ফিনিশিং বেছে নেওয়ার সুযোগ।",
      },
      {
        icon: ShieldCheck,
        title: "ব্যবহারিক সারফেস সমাধান",
        description:
          "নির্বাচিত ইনডোর ও আউটডোর আর্কিটেকচারাল কাজে ব্যবহারযোগ্য একটি বহুমুখী প্যানেল সমাধান।",
      },
    ],
    applicationsTitle: "কোথায় ACP ব্র্যান্ডিং ব্যবহার করা যায়?",
    applicationsDescription:
      "বিভিন্ন ব্যবসায়িক ও আর্কিটেকচারাল ব্র্যান্ডিংয়ের কাজে ACP প্যানেল ব্যবহার করা যায়।",
    applications: [
      {
        icon: Store,
        title: "রিটেইল ও স্টোরফ্রন্ট",
        description:
          "দোকান ও রিটেইল আউটলেটের জন্য তৈরি করুন পরিচ্ছন্ন ও আধুনিক বাহ্যিক লুক।",
      },
      {
        icon: Building2,
        title: "কমার্শিয়াল বিল্ডিং",
        description:
          "আধুনিক প্যানেল ডিজাইনের মাধ্যমে ভবনের নির্বাচিত ফ্যাসাড আরও আকর্ষণীয় করুন।",
      },
      {
        icon: BriefcaseBusiness,
        title: "কর্পোরেট স্পেস",
        description:
          "অফিস ও ব্যবসায়িক পরিবেশের জন্য তৈরি করুন পরিপাটি ভিজ্যুয়াল পরিচিতি।",
      },
    ],
    bottomNote:
      "সঠিক প্যানেল ডিজাইন শুরু হয় আপনার স্পেস ও ব্র্যান্ডকে বোঝার মাধ্যমে।",
  },
};

export default function ACPBrandingOverview() {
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
      id="acp-branding-details"
      className="bg-[var(--surface)] px-4 py-20 sm:px-6 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-4 flex items-center justify-center gap-2">
            <Sparkles size={15} className="text-[var(--brand)]" />
            <span className="text-[10px] font-semibold tracking-[0.18em] text-[var(--brand)] sm:text-[11px]">
              {t.eyebrow}
            </span>
          </div>

          <h2 className="text-3xl font-bold leading-[1.2] tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            {t.heading}
          </h2>

          <p className="mt-6 text-sm leading-7 text-[var(--muted)] sm:text-[15px] sm:leading-8">
            {t.description}
          </p>
        </motion.div>

        {/* Features */}
        <div className="mt-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-7"
          >
            <h3 className="text-xl font-semibold text-[var(--foreground)] sm:text-2xl">
              {t.featuresTitle}
            </h3>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-3">
            {t.features.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -6 }}
                  className="group rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 transition-colors duration-300 hover:border-[var(--brand)]/40 sm:p-7"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--brand)] transition-colors duration-300 group-hover:bg-[var(--brand)] group-hover:text-white">
                    <Icon size={22} />
                  </div>

                  <h4 className="text-lg font-semibold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)]">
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

        {/* Applications */}
        <div className="mt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-8 max-w-2xl"
          >
            <h3 className="text-2xl font-bold text-[var(--foreground)] sm:text-3xl">
              {t.applicationsTitle}
            </h3>

            <p className="mt-3 text-sm leading-7 text-[var(--muted)] sm:text-[15px]">
              {t.applicationsDescription}
            </p>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-3">
            {t.applications.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="group rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 transition-all duration-300 hover:border-[var(--brand)]/40 sm:p-7"
                >
                  <div className="mb-7 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--brand)]">
                      <Icon size={22} />
                    </div>

                    <ArrowUpRight
                      size={19}
                      className="text-[var(--muted)] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--brand)]"
                    />
                  </div>

                  <h4 className="text-lg font-semibold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)]">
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
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 flex items-center gap-3 border-t border-[var(--border)] pt-7"
        >
          <span className="h-8 w-1 shrink-0 rounded-full bg-[var(--brand)]" />

          <p className="text-sm font-medium leading-7 text-[var(--foreground)]">
            {t.bottomNote}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
