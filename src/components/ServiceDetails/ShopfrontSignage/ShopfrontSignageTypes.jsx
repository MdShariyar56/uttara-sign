
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Lightbulb,
  Layers3,
  Store,
} from "lucide-react";

const content = {
  EN: {
    eyebrow: "SHOPFRONT SIGNAGE TYPES",
    heading: "Explore Different Shopfront Signage Styles.",
    description:
      "Choose a storefront presentation that reflects your business identity, space and visual direction.",
    cards: [
      {
        icon: Lightbulb,
        title: "Illuminated Shopfront Signs",
        description:
          "Make your storefront more noticeable with signage designed to stand out in different lighting conditions.",
        features: [
          "LED illuminated options",
          "Visible brand presentation",
          "Custom design possibilities",
        ],
        image:
          "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=85",
      },
      {
        icon: Layers3,
        title: "ACP Shopfront Signage",
        description:
          "Create a coordinated storefront appearance with ACP panels and complementary signage elements.",
        features: [
          "Modern panel finishes",
          "Custom color combinations",
          "Suitable signage integration",
        ],
        image:
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85",
      },
      {
        icon: Store,
        title: "3D Letter Shopfront Signs",
        description:
          "Give your business name a dimensional appearance with professionally arranged 3D lettering.",
        features: [
          "Dimensional letter designs",
          "Different finish options",
          "Distinctive brand identity",
        ],
        image:
          "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=85",
      },
    ],
    note: "The right signage style depends on your storefront, design preference and project requirements.",
    button: "Discuss Your Requirements",
  },

  বাংলা: {
    eyebrow: "শপফ্রন্ট সাইনেজের ধরন",
    heading: "দেখে নিন বিভিন্ন ধরনের Shopfront Signage।",
    description:
      "আপনার ব্যবসার পরিচয়, জায়গা এবং ডিজাইনের সঙ্গে মানানসই স্টোরফ্রন্ট সাইনেজ বেছে নিন।",
    cards: [
      {
        icon: Lightbulb,
        title: "ইলুমিনেটেড শপফ্রন্ট সাইন",
        description:
          "বিভিন্ন আলোর পরিবেশেও নজরকাড়া সাইনেজের মাধ্যমে আপনার স্টোরফ্রন্টকে আরও আকর্ষণীয় করুন।",
        features: [
          "LED আলোকিত ডিজাইনের অপশন",
          "স্পষ্ট ব্র্যান্ড উপস্থাপনা",
          "কাস্টম ডিজাইনের সুবিধা",
        ],
        image:
          "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=85",
      },
      {
        icon: Layers3,
        title: "ACP শপফ্রন্ট সাইনেজ",
        description:
          "ACP প্যানেল এবং মানানসই সাইনেজ উপাদানের মাধ্যমে তৈরি করুন সুন্দর স্টোরফ্রন্ট।",
        features: [
          "আধুনিক প্যানেল ফিনিশ",
          "কাস্টম রঙের সমন্বয়",
          "উপযুক্ত সাইনেজ সংযোজন",
        ],
        image:
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85",
      },
      {
        icon: Store,
        title: "3D লেটার শপফ্রন্ট সাইন",
        description:
          "আকর্ষণীয় থ্রিডি লেটার ডিজাইনের মাধ্যমে আপনার ব্যবসার নামকে দিন আলাদা মাত্রা।",
        features: [
          "থ্রিডি লেটার ডিজাইন",
          "বিভিন্ন ফিনিশের অপশন",
          "আলাদা ব্র্যান্ড পরিচিতি",
        ],
        image:
          "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=85",
      },
    ],
    note: "সঠিক সাইনেজ নির্বাচন নির্ভর করে আপনার স্টোরফ্রন্ট, ডিজাইনের পছন্দ এবং প্রজেক্টের প্রয়োজনের ওপর।",
    button: "আপনার প্রয়োজন নিয়ে কথা বলুন",
  },
};

export default function ShopfrontSignageTypes() {
  const [language, setLanguage] = useState("EN");
  const [failedImages, setFailedImages] = useState([]);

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
    <section className="overflow-hidden bg-[var(--surface)] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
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

        {/* Cards */}
        <div className="grid gap-6 lg:grid-cols-3">
          {t.cards.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--background)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)]/40"
              >
                {/* Image */}
                <div className="relative h-60 overflow-hidden bg-[var(--surface)] sm:h-64">
                  {!failedImages.includes(index) ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      onError={() =>
                        setFailedImages((prev) => [...prev, index])
                      }
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-[var(--muted)]">
                      <Icon size={40} />
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                  <div className="absolute bottom-5 left-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#1D1D1D] shadow-lg">
                    <Icon size={23} />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-7">
                  <h3 className="text-xl font-semibold leading-snug text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                    {item.description}
                  </p>

                  <div className="my-6 h-px w-full bg-[var(--border)]" />

                  <ul className="space-y-3">
                    {item.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-[var(--foreground)]"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--brand)]/10 text-[var(--brand)]">
                          <Check size={12} />
                        </span>
                        <span className="leading-6">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/get-a-quote"
                    className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand)] transition-all duration-300 hover:gap-3"
                  >
                    {t.button}
                    <ArrowUpRight size={17} />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-10 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 sm:p-8"
        >
          <p className="text-center text-sm leading-7 text-[var(--muted)] sm:text-[15px]">
            {t.note}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
