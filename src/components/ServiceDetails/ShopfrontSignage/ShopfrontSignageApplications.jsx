
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Store,
  Building2,
  ShoppingBag,
  Utensils,
  Hotel,
  BriefcaseBusiness,
  ArrowUpRight,
} from "lucide-react";

const content = {
  EN: {
    eyebrow: "WHERE IT WORKS",
    heading: "Designed for Every Kind of Business.",
    description:
      "From retail storefronts to hospitality spaces, thoughtful signage helps businesses create a clear and recognizable presence.",
    applications: [
      {
        title: "Retail & Storefronts",
        description:
          "Create an inviting storefront that helps customers recognize your business.",
        image:
          "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=85",
        icon: Store,
      },
      {
        title: "Commercial Buildings",
        description:
          "Present your business identity with coordinated exterior signage.",
        image:
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85",
        icon: Building2,
      },
      {
        title: "Shopping Centers",
        description:
          "Make individual stores easier to identify within busy shopping spaces.",
        image:
          "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&w=1000&q=85",
        icon: ShoppingBag,
      },
      {
        title: "Restaurants & Cafés",
        description:
          "Give your restaurant or café a distinctive and welcoming storefront.",
        image:
          "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=85",
        icon: Utensils,
      },
      {
        title: "Hotels & Hospitality",
        description:
          "Support a professional first impression with clear exterior branding.",
        image:
          "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=85",
        icon: Hotel,
      },
      {
        title: "Corporate Offices",
        description:
          "Bring your company identity to the entrance and exterior of your workplace.",
        image:
          "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
        icon: BriefcaseBusiness,
      },
    ],
    bottomTitle: "Your Business Deserves a Clear Identity.",
    bottomText:
      "Choose a signage approach that complements your storefront, brand and business environment.",
    action: "Discuss Your Project",
  },

  বাংলা: {
    eyebrow: "ব্যবহারের ক্ষেত্র",
    heading: "প্রতিটি ব্যবসার জন্য উপযুক্ত ডিজাইন।",
    description:
      "রিটেইল স্টোর থেকে হসপিটালিটি স্পেস—সঠিক সাইনেজ একটি ব্যবসাকে সহজে চেনার মতো পরিচিতি তৈরি করতে সাহায্য করে।",
    applications: [
      {
        title: "রিটেইল ও স্টোরফ্রন্ট",
        description:
          "আকর্ষণীয় স্টোরফ্রন্টের মাধ্যমে গ্রাহকদের কাছে আপনার ব্যবসাকে পরিচিত করে তুলুন।",
        image:
          "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=85",
        icon: Store,
      },
      {
        title: "কমার্শিয়াল বিল্ডিং",
        description:
          "সমন্বিত এক্সটেরিয়র সাইনেজের মাধ্যমে ব্যবসার পরিচিতি তুলে ধরুন।",
        image:
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85",
        icon: Building2,
      },
      {
        title: "শপিং সেন্টার",
        description:
          "ব্যস্ত শপিং স্পেসের মধ্যে প্রতিটি স্টোরকে সহজে শনাক্ত করতে সাহায্য করুন।",
        image:
          "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&w=1000&q=85",
        icon: ShoppingBag,
      },
      {
        title: "রেস্টুরেন্ট ও ক্যাফে",
        description:
          "আপনার রেস্টুরেন্ট বা ক্যাফের জন্য তৈরি করুন আলাদা ও স্বাগতপূর্ণ স্টোরফ্রন্ট।",
        image:
          "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=85",
        icon: Utensils,
      },
      {
        title: "হোটেল ও হসপিটালিটি",
        description:
          "পরিষ্কার এক্সটেরিয়র ব্র্যান্ডিংয়ের মাধ্যমে তৈরি করুন পেশাদার প্রথম পরিচিতি।",
        image:
          "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=85",
        icon: Hotel,
      },
      {
        title: "কর্পোরেট অফিস",
        description:
          "আপনার কর্মস্থলের প্রবেশপথ ও বাইরের অংশে তুলে ধরুন প্রতিষ্ঠানের পরিচিতি।",
        image:
          "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
        icon: BriefcaseBusiness,
      },
    ],
    bottomTitle: "আপনার ব্যবসার পরিচিতি হোক স্পষ্ট।",
    bottomText:
      "আপনার স্টোরফ্রন্ট, ব্র্যান্ড এবং ব্যবসার পরিবেশের সঙ্গে মানানসই সাইনেজ বেছে নিন।",
    action: "প্রজেক্ট নিয়ে আলোচনা করুন",
  },
};

export default function ShopfrontSignageApplications() {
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
    <section className="overflow-hidden bg-[var(--background)] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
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

          <p className="mt-5 text-sm leading-7 text-[var(--muted)] sm:text-[15px] sm:leading-8">
            {t.description}
          </p>
        </div>

        {/* Application Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.applications.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)]/40"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden sm:h-64">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  <div className="absolute bottom-4 left-5 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#E63946] shadow-lg transition-colors duration-300">
                    <Icon size={21} />
                  </div>

                  <span className="absolute right-5 top-5 rounded-full border border-white/30 bg-black/30 px-3 py-1.5 text-[10px] font-semibold tracking-wider text-white backdrop-blur-md">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)]">
                      {item.title}
                    </h3>

                    <ArrowUpRight
                      size={19}
                      className="mt-1 shrink-0 text-[var(--muted)] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--brand)]"
                    />
                  </div>

                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                    {item.description}
                  </p>

                  <div className="mt-6 h-[2px] w-10 bg-[var(--brand)] transition-all duration-500 group-hover:w-full" />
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
          transition={{ duration: 0.55 }}
          className="mt-12 flex flex-col justify-between gap-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div className="max-w-2xl">
            <h3 className="text-xl font-semibold text-[var(--foreground)] sm:text-2xl">
              {t.bottomTitle}
            </h3>

            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              {t.bottomText}
            </p>
          </div>

          <a
            href="/get-a-quote"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-6 py-3.5 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#d52f3d] sm:text-sm"
          >
            {t.action}
            <ArrowUpRight size={17} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
