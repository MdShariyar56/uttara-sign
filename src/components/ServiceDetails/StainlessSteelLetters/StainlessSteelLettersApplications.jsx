
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Store,
  Building2,
  BriefcaseBusiness,
  ShoppingBag,
  Hotel,
  Utensils,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "WHERE STAINLESS STEEL LETTERS FIT",
    heading: "Designed for Spaces That Deserve a Premium Look.",
    description:
      "From business entrances to professional interiors, stainless steel letters can create a distinctive visual identity across different environments.",
    cards: [
      {
        title: "Retail & Storefronts",
        description:
          "Give your storefront a refined identity with dimensional metallic lettering.",
        icon: Store,
        image:
          "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=85",
        alt: "Modern retail storefront",
      },
      {
        title: "Commercial Buildings",
        description:
          "Present building names and exterior branding with a professional appearance.",
        icon: Building2,
        image:
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85",
        alt: "Modern commercial building exterior",
      },
      {
        title: "Corporate Offices",
        description:
          "Create a polished brand presence in reception areas and office interiors.",
        icon: BriefcaseBusiness,
        image:
          "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
        alt: "Contemporary corporate office",
      },
      {
        title: "Shopping Centers",
        description:
          "Make store identities stand out within busy commercial environments.",
        icon: ShoppingBag,
        image:
          "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&w=1000&q=85",
        alt: "Shopping center interior",
      },
      {
        title: "Hotels & Hospitality",
        description:
          "Add a sophisticated visual touch to hotel entrances and guest areas.",
        icon: Hotel,
        image:
          "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=85",
        alt: "Modern hotel exterior",
      },
      {
        title: "Restaurants & Cafés",
        description:
          "Create memorable business signage for restaurants, cafés and dining spaces.",
        icon: Utensils,
        image:
          "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=85",
        alt: "Contemporary restaurant interior",
      },
    ],
    bottomTitle: "Have a Space in Mind?",
    bottomDescription:
      "Tell us about your location and signage idea. We can discuss a suitable design direction for your project.",
    button: "Discuss Your Project",
  },
  বাংলা: {
    eyebrow: "স্টেইনলেস স্টিল লেটারের ব্যবহার",
    heading: "প্রিমিয়াম লুকের জন্য উপযোগী বিভিন্ন স্থান।",
    description:
      "ব্যবসার প্রবেশদ্বার থেকে পেশাদার ইন্টেরিয়র—বিভিন্ন পরিবেশে স্টেইনলেস স্টিল লেটার তৈরি করতে পারে স্বতন্ত্র ভিজ্যুয়াল পরিচিতি।",
    cards: [
      {
        title: "রিটেইল ও স্টোরফ্রন্ট",
        description:
          "ত্রিমাত্রিক মেটাল লেটারের মাধ্যমে দোকানের সামনে তৈরি করুন মার্জিত পরিচিতি।",
        icon: Store,
        image:
          "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=85",
        alt: "আধুনিক রিটেইল স্টোরফ্রন্ট",
      },
      {
        title: "বাণিজ্যিক ভবন",
        description:
          "ভবনের নাম ও বাইরের ব্র্যান্ডিংকে দিন পেশাদার উপস্থাপনা।",
        icon: Building2,
        image:
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85",
        alt: "আধুনিক বাণিজ্যিক ভবন",
      },
      {
        title: "কর্পোরেট অফিস",
        description:
          "রিসেপশন ও অফিসের অভ্যন্তরে তৈরি করুন পরিপাটি ব্র্যান্ড পরিচিতি।",
        icon: BriefcaseBusiness,
        image:
          "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
        alt: "আধুনিক কর্পোরেট অফিস",
      },
      {
        title: "শপিং সেন্টার",
        description:
          "ব্যস্ত বাণিজ্যিক পরিবেশে দোকানের পরিচিতিকে আরও দৃশ্যমান করে তুলুন।",
        icon: ShoppingBag,
        image:
          "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&w=1000&q=85",
        alt: "শপিং সেন্টারের অভ্যন্তর",
      },
      {
        title: "হোটেল ও হসপিটালিটি",
        description:
          "হোটেলের প্রবেশদ্বার ও অতিথিদের ব্যবহারের জায়গায় যোগ করুন মার্জিত সৌন্দর্য।",
        icon: Hotel,
        image:
          "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=85",
        alt: "আধুনিক হোটেল",
      },
      {
        title: "রেস্টুরেন্ট ও ক্যাফে",
        description:
          "রেস্টুরেন্ট, ক্যাফে ও ডাইনিং স্পেসের জন্য তৈরি করুন স্মরণীয় সাইনেজ।",
        icon: Utensils,
        image:
          "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=85",
        alt: "আধুনিক রেস্টুরেন্ট",
      },
    ],
    bottomTitle: "আপনার পছন্দের জায়গাটি কি ঠিক করেছেন?",
    bottomDescription:
      "আপনার লোকেশন ও সাইনেজের ধারণা আমাদের জানান। আপনার প্রজেক্টের জন্য উপযুক্ত ডিজাইন নিয়ে আলোচনা করা যাবে।",
    button: "প্রজেক্ট নিয়ে আলোচনা করুন",
  },
};

export default function StainlessSteelLettersApplications() {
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
    <section className="bg-[var(--background)] px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[10px] font-semibold tracking-[0.18em] text-[var(--brand)] sm:text-[11px]"
          >
            {t.eyebrow}
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl"
          >
            {t.heading}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-[15px] sm:leading-8"
          >
            {t.description}
          </motion.p>
        </div>

        {/* Application Cards */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.cards.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)]/40 hover:shadow-xl"
              >
                {/* Image */}
                <div className="relative aspect-[5/4] overflow-hidden bg-[var(--surface)]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                  <div className="absolute bottom-5 left-5 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#1D1D1D] shadow-lg transition-colors duration-300">
                    <Icon size={21} strokeWidth={1.7} />
                  </div>

                  <div className="absolute bottom-6 right-5">
                    <ArrowUpRight
                      size={22}
                      className="text-white transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-7">
                  <h3 className="text-lg font-bold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)] sm:text-xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                    {item.description}
                  </p>

                  <div className="mt-6 flex items-center gap-3 border-t border-[var(--border)] pt-5">
                    <span className="h-px w-8 bg-[var(--brand)] transition-all duration-300 group-hover:w-12" />
                    <span className="text-[10px] font-semibold tracking-[0.15em] text-[var(--muted)]">
                      UTTARA SIGN
                    </span>
                  </div>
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
          className="mt-14 flex flex-col justify-between gap-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 sm:flex-row sm:items-center sm:p-9"
        >
          <div className="max-w-2xl">
            <h3 className="text-xl font-bold text-[var(--foreground)] sm:text-2xl">
              {t.bottomTitle}
            </h3>

            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              {t.bottomDescription}
            </p>
          </div>

          <a
            href="/get-a-quote"
            className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-6 py-3.5 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#c92f3b] sm:text-sm"
          >
            {t.button}
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
