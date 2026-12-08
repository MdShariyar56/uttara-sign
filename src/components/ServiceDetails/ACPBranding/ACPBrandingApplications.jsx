
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Store,
  Building2,
  BriefcaseBusiness,
  ShoppingBag,
  Hotel,
  Utensils,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "WHERE ACP BRANDING WORKS",
    heading: "Designed for Different Spaces.",
    description:
      "Explore how ACP panels can create a clean, modern and coordinated appearance across different commercial environments.",
    items: [
      {
        icon: Store,
        title: "Retail & Storefronts",
        description:
          "Create a distinctive storefront appearance with coordinated panels and branding elements.",
        category: "RETAIL",
      },
      {
        icon: Building2,
        title: "Commercial Buildings",
        description:
          "Give selected building facades a contemporary appearance with planned panel designs.",
        category: "ARCHITECTURE",
      },
      {
        icon: BriefcaseBusiness,
        title: "Corporate Offices",
        description:
          "Develop a polished and professional visual environment for your business.",
        category: "CORPORATE",
      },
      {
        icon: ShoppingBag,
        title: "Shopping Centers",
        description:
          "Create coordinated visual elements for retail spaces and commercial surroundings.",
        category: "COMMERCIAL",
      },
      {
        icon: Hotel,
        title: "Hotels & Hospitality",
        description:
          "Add a refined architectural touch to selected hospitality and reception spaces.",
        category: "HOSPITALITY",
      },
      {
        icon: Utensils,
        title: "Restaurants & Cafés",
        description:
          "Build a recognizable exterior identity for restaurants, cafés and dining spaces.",
        category: "FOOD & DINING",
      },
    ],
    bottomTitle: "Have a Space in Mind?",
    bottomDescription:
      "Tell us about your location and design ideas. We can discuss an ACP branding approach suited to your project.",
    button: "Discuss Your Project",
  },

  "বাংলা": {
    eyebrow: "ACP ব্র্যান্ডিংয়ের ব্যবহার",
    heading: "বিভিন্ন স্পেসের জন্য পরিকল্পিত ডিজাইন।",
    description:
      "বিভিন্ন কমার্শিয়াল পরিবেশে ACP প্যানেলের মাধ্যমে কীভাবে পরিচ্ছন্ন, আধুনিক ও সমন্বিত লুক তৈরি করা যায় তা দেখুন।",
    items: [
      {
        icon: Store,
        title: "রিটেইল ও স্টোরফ্রন্ট",
        description:
          "সমন্বিত প্যানেল ও ব্র্যান্ডিংয়ের মাধ্যমে দোকানের জন্য তৈরি করুন আলাদা পরিচিতি।",
        category: "রিটেইল",
      },
      {
        icon: Building2,
        title: "কমার্শিয়াল বিল্ডিং",
        description:
          "পরিকল্পিত প্যানেল ডিজাইনের মাধ্যমে ভবনের নির্বাচিত ফ্যাসাডে আধুনিক লুক আনুন।",
        category: "আর্কিটেকচার",
      },
      {
        icon: BriefcaseBusiness,
        title: "কর্পোরেট অফিস",
        description:
          "আপনার ব্যবসার জন্য তৈরি করুন পরিপাটি ও প্রফেশনাল ভিজ্যুয়াল পরিবেশ।",
        category: "কর্পোরেট",
      },
      {
        icon: ShoppingBag,
        title: "শপিং সেন্টার",
        description:
          "রিটেইল স্পেস ও কমার্শিয়াল পরিবেশে তৈরি করুন সমন্বিত ভিজ্যুয়াল ডিজাইন।",
        category: "কমার্শিয়াল",
      },
      {
        icon: Hotel,
        title: "হোটেল ও হসপিটালিটি",
        description:
          "হোটেল ও রিসেপশন স্পেসে যোগ করুন পরিমার্জিত আর্কিটেকচারাল লুক।",
        category: "হসপিটালিটি",
      },
      {
        icon: Utensils,
        title: "রেস্টুরেন্ট ও ক্যাফে",
        description:
          "রেস্টুরেন্ট, ক্যাফে ও ডাইনিং স্পেসের জন্য তৈরি করুন পরিচিতিমূলক বাহ্যিক ডিজাইন।",
        category: "ফুড ও ডাইনিং",
      },
    ],
    bottomTitle: "আপনার কি কোনো নির্দিষ্ট স্পেস আছে?",
    bottomDescription:
      "আপনার লোকেশন ও ডিজাইনের পরিকল্পনা আমাদের জানান। আপনার প্রজেক্ট অনুযায়ী ACP ব্র্যান্ডিং নিয়ে আলোচনা করা যাবে।",
    button: "প্রজেক্ট নিয়ে আলোচনা করুন",
  },
};

const images = [
  {
    src: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=85",
    fallback:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=85",
  },
  {
    src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85",
    fallback:
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1000&q=85",
  },
  {
    src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
    fallback:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=85",
  },
  {
    src: "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&w=1000&q=85",
    fallback:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85",
  },
  {
    src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=85",
    fallback:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85",
  },
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=85",
    fallback:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=85",
  },
];

export default function ACPBrandingApplications() {
  const [language, setLanguage] = useState("EN");
  const [failedImages, setFailedImages] = useState({});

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

  const handleImageError = (index, event) => {
    if (!failedImages[index]) {
      setFailedImages((prev) => ({ ...prev, [index]: true }));
      event.currentTarget.src = images[index].fallback;
    } else {
      event.currentTarget.style.display = "none";
    }
  };

  return (
    <section className="bg-[var(--surface)] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 max-w-3xl"
        >
          <div className="mb-4 flex items-center gap-2">
            <Sparkles size={16} className="text-[var(--brand)]" />

            <span className="text-[10px] font-semibold tracking-[0.18em] text-[var(--brand)] sm:text-[11px]">
              {t.eyebrow}
            </span>
          </div>

          <h2 className="text-3xl font-bold leading-[1.2] tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            {t.heading}
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-[15px] sm:leading-8">
            {t.description}
          </p>
        </motion.div>

        {/* Application Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -6 }}
                className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--background)] transition-all duration-300 hover:border-[var(--brand)]/40 hover:shadow-xl"
              >
                {/* Image */}
                <div className="relative h-[235px] overflow-hidden bg-[var(--surface)] sm:h-[255px]">
                  <img
                    src={images[index].src}
                    alt={item.title}
                    loading="lazy"
                    onError={(event) => handleImageError(index, event)}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                  <span className="absolute bottom-5 left-5 rounded-full border border-white/30 bg-black/20 px-3 py-1.5 text-[10px] font-semibold tracking-[0.12em] text-white backdrop-blur-md">
                    {item.category}
                  </span>
                </div>

                {/* Card Content */}
                <div className="p-6 sm:p-7">
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--brand)]">
                      <Icon size={22} />
                    </div>

                    <ArrowUpRight
                      size={19}
                      className="text-[var(--muted)] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--brand)]"
                    />
                  </div>

                  <h3 className="text-lg font-semibold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)] sm:text-xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div className="max-w-2xl">
            <h3 className="text-xl font-semibold text-[var(--foreground)] sm:text-2xl">
              {t.bottomTitle}
            </h3>

            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              {t.bottomDescription}
            </p>
          </div>

          <Link
            href="/get-a-quote"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[var(--brand)] px-6 py-3 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#c92f3b] sm:text-sm"
          >
            {t.button}
            <ArrowUpRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
