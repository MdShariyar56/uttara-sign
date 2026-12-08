
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Sun,
  Moon,
  Layers3,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const typeItems = [
  {
    number: "01",
    key: "front",
    icon: Sun,
    image: "https://i.etsystatic.com/35750865/r/il/c8a43e/7512021352/il_fullxfull.7512021352_g8bx.jpg",
    title: {
      EN: "Front-lit Channel Letters",
      বাংলা: "ফ্রন্ট-লিট চ্যানেল লেটার",
    },
    description: {
      EN: "Light shines through the front face of each letter, creating bright and easily noticeable signage.",
      বাংলা:
        "প্রতিটি অক্ষরের সামনের অংশ দিয়ে আলো বের হয়, যা সাইনেজকে উজ্জ্বল ও সহজে দৃশ্যমান করে।",
    },
    features: {
      EN: ["Illuminated front face", "Strong visual visibility", "Suitable for storefronts"],
      বাংলা: ["সামনের অংশ আলোকিত", "সহজে চোখে পড়ে", "দোকানের সাইনের জন্য উপযোগী"],
    },
    label: {
      EN: "BRIGHT & VISIBLE",
      বাংলা: "উজ্জ্বল ও দৃশ্যমান",
    },
  },
  {
    number: "02",
    key: "back",
    icon: Moon,
    image: "https://cdn.shopify.com/s/files/1/0688/6513/0541/files/Halo_Lit_Channel_Letters.png?v=1766131256&width=1800",
    title: {
      EN: "Back-lit Channel Letters",
      বাংলা: "ব্যাক-লিট চ্যানেল লেটার",
    },
    description: {
      EN: "Lighting is directed behind the letters, creating a soft halo effect against the mounting surface.",
      বাংলা:
        "অক্ষরের পেছনের দিকে আলো দেওয়া হয়, যা দেয়ালের ওপর একটি নরম আলোর আভা তৈরি করে।",
    },
    features: {
      EN: ["Soft halo lighting", "Elegant appearance", "Ideal for premium branding"],
      বাংলা: ["নরম আলোর আভা", "আকর্ষণীয় ডিজাইন", "প্রিমিয়াম ব্র্যান্ডিংয়ের জন্য উপযোগী"],
    },
    label: {
      EN: "SOFT & ELEGANT",
      বাংলা: "নরম ও আকর্ষণীয়",
    },
  },
  {
    number: "03",
    key: "non",
    icon: Layers3,
    image: "https://luxsignage.co/cdn/shop/collections/3d_non-illuminated.png?v=1759784353",
    title: {
      EN: "Non-illuminated Letters",
      বাংলা: "নন-ইলুমিনেটেড লেটার",
    },
    description: {
      EN: "Dimensional letters without internal lighting, using shape, material and finish to create a strong visual identity.",
      বাংলা:
        "ভেতরে লাইট ছাড়া তৈরি ত্রিমাত্রিক অক্ষর, যেখানে আকৃতি, উপকরণ ও ফিনিশিংয়ের মাধ্যমে ব্র্যান্ড পরিচিতি ফুটে ওঠে।",
    },
    features: {
      EN: ["No internal lighting", "Clean dimensional look", "Multiple finish options"],
      বাংলা: ["ভেতরে লাইট নেই", "পরিষ্কার ত্রিমাত্রিক লুক", "বিভিন্ন ফিনিশিংয়ের সুযোগ"],
    },
    label: {
      EN: "CLEAN & TIMELESS",
      বাংলা: "সাধারণ ও আকর্ষণীয়",
    },
  },
];

const content = {
  EN: {
    eyebrow: "SIGNAGE STYLES",
    heading: "Different Styles. Distinctive Impressions.",
    description:
      "Channel letter signs can be designed in different lighting styles and finishes. Explore these common options to understand which direction may suit your brand.",
    featureLabel: "KEY CHARACTERISTICS",
    bottomLabel: "FIND YOUR SIGNAGE STYLE",
    bottomText:
      "The right style depends on your brand identity, location and lighting preference.",
  },

  বাংলা: {
    eyebrow: "সাইনেজের ধরন",
    heading: "বিভিন্ন ডিজাইন। স্বতন্ত্র উপস্থিতি।",
    description:
      "চ্যানেল লেটার সাইন বিভিন্ন ধরনের লাইটিং ও ফিনিশিংয়ের মাধ্যমে তৈরি করা যায়। আপনার ব্র্যান্ডের সঙ্গে কোন ডিজাইন মানানসই হতে পারে, তা দেখে নিন।",
    featureLabel: "মূল বৈশিষ্ট্য",
    bottomLabel: "আপনার পছন্দের সাইনেজ বেছে নিন",
    bottomText:
      "সঠিক ডিজাইন নির্ভর করে আপনার ব্র্যান্ড, লোকেশন এবং লাইটিংয়ের পছন্দের ওপর।",
  },
};

export default function ChannelLetterTypes() {
  const [lang, setLang] = useState("EN");

  useEffect(() => {
    const updateLanguage = () => {
      const savedLang = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      setLang(savedLang === "বাংলা" ? "বাংলা" : "EN");
    };

    updateLanguage();

    window.addEventListener("uttara-language-change", updateLanguage);
    window.addEventListener("storage", updateLanguage);

    return () => {
      window.removeEventListener("uttara-language-change", updateLanguage);
      window.removeEventListener("storage", updateLanguage);
    };
  }, []);

  const t = content[lang] || content.EN;

  return (
    <section className="relative overflow-hidden bg-[var(--background)] py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[var(--brand)] opacity-[0.04] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Heading */}
        <motion.div
          key={`heading-${lang}`}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-3xl"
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

        {/* Type Cards */}
        <div className="grid gap-6 lg:grid-cols-3">
          {typeItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={`${lang}-${item.key}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.12 }}
                className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-all duration-500 hover:-translate-y-2 hover:border-[var(--brand)]"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden bg-[#222]">
                  <img
  src={item.image}
  alt={item.title[lang] || item.title.EN}
  loading="lazy"
  onError={(e) => {
    e.currentTarget.style.display = "none";
  }}
  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
/>

                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

                  <span className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/20 text-sm font-bold text-white backdrop-blur-md">
  {lang === "বাংলা"
    ? ["০১", "০২", "০৩"][index]
    : ["01", "02", "03"][index]}
</span>

                  
                  <div className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--brand)] text-white">
                    <Icon size={23} />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-7">
                  <h3 className="text-xl font-bold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)]">
                    {item.title[lang] || item.title.EN}
                  </h3>

                  <p className="mt-3 min-h-[84px] text-sm leading-7 text-[var(--muted)]">
                    {item.description[lang] || item.description.EN}
                  </p>

                  <div className="mt-6 border-t border-[var(--border)] pt-5">
                    <span className="text-[10px] font-bold tracking-[0.16em] text-[var(--brand)]">
                      {t.featureLabel}
                    </span>

                    <div className="mt-4 space-y-3">
                      {item.features[lang].map((feature) => (
                        <div
                          key={feature}
                          className="flex items-center gap-2 text-sm text-[var(--muted)]"
                        >
                          <CheckCircle2
                            size={16}
                            className="shrink-0 text-[var(--brand)]"
                          />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex justify-end">
                    <ArrowUpRight
                      size={21}
                      className="text-[var(--brand)] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>
                </div>

                <div className="h-1 w-0 bg-[var(--brand)] transition-all duration-500 group-hover:w-full" />
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 flex flex-col justify-between gap-5 border-t border-[var(--border)] pt-7 sm:flex-row sm:items-center"
        >
          <div>
            <span className="text-[10px] font-bold tracking-[0.2em] text-[var(--brand)]">
              {t.bottomLabel}
            </span>

            <p className="mt-2 text-lg font-semibold text-[var(--foreground)] sm:text-xl">
              {t.bottomText}
            </p>
          </div>

          <ArrowUpRight size={28} className="text-[var(--brand)]" />
        </motion.div>
      </div>
    </section>
  );
}
