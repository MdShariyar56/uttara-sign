
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Building2,
  BriefcaseBusiness,
  Users,
  Store,
  Hotel,
  Building,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "WHERE IT WORKS",
    heading: "Designed for Every Professional Space.",
    description:
      "From welcoming reception areas to modern workspaces, the right signage helps create a consistent and professional brand experience.",
    cards: [
      {
        title: "Office Reception",
        description:
          "Create a welcoming first impression with branded reception logos and wall signs.",
        tag: "FIRST IMPRESSIONS",
        image:
          "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=85",
      },
      {
        title: "Corporate Offices",
        description:
          "Bring brand identity into your workspace with professional office signage.",
        tag: "BRAND IDENTITY",
        image:
          "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
      },
      {
        title: "Meeting Rooms",
        description:
          "Make meeting spaces easier to identify with clean and coordinated signs.",
        tag: "CLEAR NAVIGATION",
        image:
          "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=85",
      },
      {
        title: "Retail Showrooms",
        description:
          "Highlight your brand and organize customer-facing spaces with attractive signage.",
        tag: "CUSTOMER EXPERIENCE",
        image:
          "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=85",
      },
      {
        title: "Hotels & Hospitality",
        description:
          "Add a refined visual identity to reception desks and indoor guest areas.",
        tag: "HOSPITALITY",
        image:
          "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=85",
      },
      {
        title: "Commercial Spaces",
        description:
          "Support navigation and branding across shared and professional environments.",
        tag: "PROFESSIONAL SPACES",
        image:
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85",
      },
    ],
  },

  "বাংলা": {
    eyebrow: "যেখানে ব্যবহার করা যায়",
    heading: "প্রতিটি পেশাদার পরিবেশের জন্য উপযোগী ডিজাইন।",
    description:
      "আকর্ষণীয় রিসেপশন থেকে আধুনিক কর্মক্ষেত্র—সঠিক সাইনেজ আপনার প্রতিষ্ঠানের পরিচয়কে আরও সুসংগঠিত ও পেশাদারভাবে তুলে ধরে।",
    cards: [
      {
        title: "অফিস রিসেপশন",
        description:
          "ব্র্যান্ডেড রিসেপশন লোগো ও ওয়াল সাইনের মাধ্যমে তৈরি করুন সুন্দর প্রথম অভিজ্ঞতা।",
        tag: "প্রথম পরিচয়",
        image:
          "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=85",
      },
      {
        title: "কর্পোরেট অফিস",
        description:
          "পেশাদার অফিস সাইনেজের মাধ্যমে কর্মক্ষেত্রের প্রতিটি অংশে ফুটিয়ে তুলুন ব্র্যান্ড পরিচয়।",
        tag: "ব্র্যান্ড পরিচিতি",
        image:
          "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
      },
      {
        title: "মিটিং রুম",
        description:
          "পরিচ্ছন্ন ও সামঞ্জস্যপূর্ণ সাইনের মাধ্যমে মিটিং রুম সহজে চিহ্নিত করার ব্যবস্থা করুন।",
        tag: "সহজ দিকনির্দেশনা",
        image:
          "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=85",
      },
      {
        title: "রিটেইল শোরুম",
        description:
          "আকর্ষণীয় সাইনেজের মাধ্যমে ব্র্যান্ডকে তুলে ধরুন এবং ক্রেতাদের জন্য সাজিয়ে তুলুন আপনার স্পেস।",
        tag: "ক্রেতার অভিজ্ঞতা",
        image:
          "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=85",
      },
      {
        title: "হোটেল ও হসপিটালিটি",
        description:
          "রিসেপশন ডেস্ক ও অতিথিদের ব্যবহারের জায়গায় যোগ করুন পরিমার্জিত ভিজ্যুয়াল পরিচয়।",
        tag: "আতিথেয়তা",
        image:
          "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=85",
      },
      {
        title: "কমার্শিয়াল স্পেস",
        description:
          "বিভিন্ন শেয়ার্ড ও পেশাদার পরিবেশে ব্র্যান্ডিং এবং দিকনির্দেশনা সহজ করতে ব্যবহার করুন সাইনেজ।",
        tag: "পেশাদার পরিবেশ",
        image:
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85",
      },
    ],
  },
};

const icons = [
  Building2,
  BriefcaseBusiness,
  Users,
  Store,
  Hotel,
  Building,
];

export default function OfficeReceptionSignsApplications() {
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
    <section className="overflow-hidden bg-[var(--background)] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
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
            <Sparkles size={14} />
            {t.eyebrow}
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-[1.3] tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            {t.heading}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-[15px] sm:leading-8">
            {t.description}
          </p>
        </motion.div>

        {/* Application Cards */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.cards.map((item, index) => {
            const Icon = icons[index];

            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.55,
                  delay: (index % 3) * 0.1,
                }}
                className="group relative isolate min-h-[340px] overflow-hidden rounded-3xl bg-[var(--surface)] sm:min-h-[370px]"
              >
                {/* Background Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/55 to-black/5" />

                {/* Top Label */}
                <div className="absolute left-5 right-5 top-5 flex items-center justify-between gap-3 sm:left-6 sm:right-6 sm:top-6">
                  <span className="rounded-full border border-white/25 bg-black/20 px-3 py-2 text-[9px] font-bold tracking-[0.12em] text-white backdrop-blur-md sm:text-[10px]">
                    {item.tag}
                  </span>

                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/20 text-white backdrop-blur-md">
                    <Icon size={18} />
                  </span>
                </div>

                {/* Card Content */}
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <div className="mb-3 flex items-center gap-2 text-white/70">
                    <span className="h-px w-7 bg-[var(--brand)]" />
                    <span className="text-[10px] font-semibold tracking-[0.14em]">
                      0{index + 1} / 06
                    </span>
                  </div>

                  <h3 className="text-xl font-bold leading-snug text-white sm:text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 max-w-sm text-sm leading-7 text-white/75">
                    {item.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-white/20 pt-4">
                    <span className="text-[10px] font-semibold tracking-[0.14em] text-white/65">
                      UTTARA SIGN
                    </span>

                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white transition-all duration-300 group-hover:border-[var(--brand)] group-hover:bg-[var(--brand)]">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-8 text-center text-xs leading-6 text-[var(--muted)] sm:text-sm"
        >
          {language === "বাংলা"
            ? "ছবিগুলো ব্যবহারক্ষেত্র বোঝানোর জন্য উদাহরণ হিসেবে দেওয়া হয়েছে।"
            : "Images are illustrative references to demonstrate possible applications."}
        </motion.p>

      </div>
    </section>
  );
}
