
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Image as ImageIcon,
  Sparkles,
} from "lucide-react";

const galleryImages = [
  {
    title: "Modern Building Facade",
    category: "Exterior ACP Cladding",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    title: "Retail Storefront",
    category: "Commercial Branding",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=85",
    className: "",
  },
  {
    title: "Contemporary Office",
    category: "Corporate Space",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
    className: "",
  },
  {
    title: "Architectural Exterior",
    category: "Modern Facade",
    image:
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1000&q=85",
    className: "",
  },
  {
    title: "Premium Commercial Space",
    category: "Interior Branding",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=85",
    className: "",
  },
];

const content = {
  EN: {
    eyebrow: "OUR VISUAL SHOWCASE",
    heading: "Explore Our ACP Branding Gallery.",
    description:
      "Explore visual references of modern architectural surfaces, commercial spaces and contemporary branding ideas.",
    view: "Discuss Your Project",
    note: "Every project starts with an idea and thoughtful planning.",
    category: "ACP BRANDING",
  },
  বাংলা: {
    eyebrow: "আমাদের কাজের সংগ্রহ",
    heading: "দেখে নিন ACP Branding Gallery.",
    description:
      "আধুনিক আর্কিটেকচারাল সারফেস, কমার্শিয়াল স্পেস এবং সমসাময়িক ব্র্যান্ডিং আইডিয়ার কিছু ভিজ্যুয়াল রেফারেন্স দেখুন।",
    view: "আপনার প্রজেক্ট নিয়ে কথা বলুন",
    note: "প্রতিটি প্রজেক্ট শুরু হয় একটি আইডিয়া এবং পরিকল্পনার মাধ্যমে।",
    category: "ACP ব্র্যান্ডিং",
  },
};

export default function ACPBrandingGallery() {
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
    <section className="overflow-hidden bg-[var(--background)] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-4 flex items-center gap-2"
            >
              <span className="h-[2px] w-8 bg-[var(--brand)]" />
              <span className="text-[10px] font-semibold tracking-[0.16em] text-[var(--brand)] sm:text-[11px]">
                {t.eyebrow}
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl"
            >
              {t.heading}
            </motion.h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-[var(--muted)] sm:text-[15px] sm:leading-8">
              {t.description}
            </p>
          </div>

          <div className="flex items-center gap-3 text-sm text-[var(--muted)]">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)]">
              <ImageIcon size={19} />
            </div>
            <div>
              <p className="font-semibold text-[var(--foreground)]">
                05 Visual References
              </p>
              <p className="mt-1 text-xs">{t.category}</p>
            </div>
          </div>
        </div>

        <div className="grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-[240px] lg:grid-cols-3 lg:auto-rows-[260px]">
          {galleryImages.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className={`group relative overflow-hidden rounded-2xl bg-[var(--surface)] ${item.className}`}
            >
              {!failedImages.includes(index) ? (
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  onError={() =>
                    setFailedImages((prev) => [...prev, index])
                  }
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-[var(--surface)]">
                  <ImageIcon size={34} className="text-[var(--muted)]" />
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" />

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <span className="mb-2 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/75">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]" />
                  {item.category}
                </span>

                <div className="flex items-end justify-between gap-3">
                  <h3 className="text-lg font-semibold leading-snug text-white sm:text-xl">
                    {item.title}
                  </h3>

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-300 group-hover:border-[var(--brand)] group-hover:bg-[var(--brand)]">
                    <ArrowUpRight size={17} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 flex flex-col items-center justify-between gap-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:flex-row sm:p-8"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--brand)]/10 text-[var(--brand)]">
              <Sparkles size={20} />
            </div>

            <div>
              <h3 className="text-base font-semibold text-[var(--foreground)] sm:text-lg">
                {t.note}
              </h3>
              <p className="mt-2 text-sm text-[var(--muted)]">
                {t.category}
              </p>
            </div>
          </div>

          <Link
            href="/get-a-quote"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-6 py-3 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#cf2937] sm:w-auto sm:text-sm"
          >
            {t.view}
            <ArrowUpRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
