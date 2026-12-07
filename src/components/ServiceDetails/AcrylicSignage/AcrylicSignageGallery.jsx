
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Images } from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "OUR WORK GALLERY",
    heading: "Acrylic Signage in Focus",
    description:
      "Explore different acrylic signage styles, finishes, and design ideas for modern business spaces.",
    gallery: [
      {
        title: "3D Acrylic Letters",
        category: "Dimensional Signage",
        image: "/images/services/acrylic-signage/gallery-01.jpg",
        alt: "3D acrylic lettering signage",
        size: "large",
      },
      {
        title: "Reception Wall Branding",
        category: "Office Signage",
        image: "/images/services/acrylic-signage/gallery-02.jpg",
        alt: "Acrylic reception wall branding",
        size: "normal",
      },
      {
        title: "Illuminated Acrylic",
        category: "LED Signage",
        image: "/images/services/acrylic-signage/gallery-03.jpg",
        alt: "Illuminated acrylic sign",
        size: "normal",
      },
      {
        title: "Custom Acrylic Display",
        category: "Custom Design",
        image: "/images/services/acrylic-signage/gallery-04.jpg",
        alt: "Custom acrylic signage display",
        size: "normal",
      },
      {
        title: "Modern Wall Sign",
        category: "Interior Branding",
        image: "/images/services/acrylic-signage/gallery-05.jpg",
        alt: "Modern acrylic wall sign",
        size: "large",
      },
    ],
    bottomLabel: "HAVE A PROJECT IN MIND?",
    bottomHeading: "Let's Create a Sign That Represents Your Brand.",
    bottomDescription:
      "Share your ideas with us and let's discuss an acrylic signage solution for your space.",
    button: "Start Your Project",
  },

  বাংলা: {
    eyebrow: "আমাদের কাজের গ্যালারি",
    heading: "অ্যাক্রিলিক সাইনেজের কিছু ডিজাইন",
    description:
      "আধুনিক ব্যবসায়িক স্থানের জন্য বিভিন্ন ধরনের অ্যাক্রিলিক সাইনেজ, ফিনিশিং এবং ডিজাইন আইডিয়া দেখুন।",
    gallery: [
      {
        title: "থ্রিডি অ্যাক্রিলিক লেটার",
        category: "ডাইমেনশনাল সাইনেজ",
        image: "/images/services/acrylic-signage/gallery-01.jpg",
        alt: "থ্রিডি অ্যাক্রিলিক লেটার সাইনেজ",
        size: "large",
      },
      {
        title: "রিসেপশন ওয়াল ব্র্যান্ডিং",
        category: "অফিস সাইনেজ",
        image: "/images/services/acrylic-signage/gallery-02.jpg",
        alt: "অ্যাক্রিলিক রিসেপশন ওয়াল ব্র্যান্ডিং",
        size: "normal",
      },
      {
        title: "ইলুমিনেটেড অ্যাক্রিলিক",
        category: "এলইডি সাইনেজ",
        image: "/images/services/acrylic-signage/gallery-03.jpg",
        alt: "আলোকিত অ্যাক্রিলিক সাইন",
        size: "normal",
      },
      {
        title: "কাস্টম অ্যাক্রিলিক ডিসপ্লে",
        category: "কাস্টম ডিজাইন",
        image: "/images/services/acrylic-signage/gallery-04.jpg",
        alt: "কাস্টম অ্যাক্রিলিক সাইনেজ ডিসপ্লে",
        size: "normal",
      },
      {
        title: "মডার্ন ওয়াল সাইন",
        category: "ইন্টেরিয়র ব্র্যান্ডিং",
        image: "/images/services/acrylic-signage/gallery-05.jpg",
        alt: "মডার্ন অ্যাক্রিলিক ওয়াল সাইন",
        size: "large",
      },
    ],
    bottomLabel: "আপনার কি কোনো প্রজেক্টের পরিকল্পনা আছে?",
    bottomHeading: "আপনার ব্র্যান্ডের জন্য তৈরি হোক আলাদা একটি সাইন।",
    bottomDescription:
      "আপনার ধারণা আমাদের সঙ্গে শেয়ার করুন। আপনার জায়গার জন্য উপযুক্ত অ্যাক্রিলিক সাইনেজ নিয়ে আলোচনা করি।",
    button: "প্রজেক্ট শুরু করুন",
  },
};

export default function AcrylicSignageGallery() {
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
    <section className="overflow-hidden bg-[var(--surface)] px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          key={`heading-${lang}`}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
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

        {/* Gallery Grid */}
        <div className="mt-14 grid auto-rows-[240px] grid-cols-1 gap-4 sm:grid-cols-2 sm:auto-rows-[260px] lg:grid-cols-3 lg:auto-rows-[280px]">

          {t.gallery.map((item, index) => (
            <motion.div
              key={`${lang}-${index}`}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
              }}
              className={`group relative overflow-hidden rounded-2xl bg-[#1D1D1D] ${
                item.size === "large" ? "sm:col-span-2" : ""
              }`}
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-100"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />

              {/* Category */}
              <div className="absolute left-5 top-5">
                <span className="rounded-full border border-white/25 bg-black/25 px-3 py-1.5 text-[9px] font-semibold tracking-[0.12em] text-white backdrop-blur-md sm:text-[10px]">
                  {item.category}
                </span>
              </div>

              {/* Image Content */}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <div>
                  <h3 className="text-lg font-bold text-white sm:text-xl">
                    {item.title}
                  </h3>

                  <div className="mt-3 h-[2px] w-9 bg-[var(--brand)] transition-all duration-500 group-hover:w-16" />
                </div>

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 text-white transition-all duration-300 group-hover:border-[var(--brand)] group-hover:bg-[var(--brand)]">
                  <ArrowUpRight size={19} />
                </div>
              </div>
            </motion.div>
          ))}

        </div>

        {/* Bottom CTA */}
        <motion.div
          key={`bottom-${lang}`}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--background)] p-7 sm:p-10"
        >
          <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">

            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-[var(--brand)]">
                <Images size={17} />
                <span className="text-[10px] font-semibold tracking-[0.15em] sm:text-[11px]">
                  {t.bottomLabel}
                </span>
              </div>

              <h3 className="mt-4 text-xl font-bold leading-snug text-[var(--foreground)] sm:text-2xl">
                {t.bottomHeading}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[var(--muted)] sm:text-[15px]">
                {t.bottomDescription}
              </p>
            </div>

            <a
              href="/get-a-quote"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-6 py-3.5 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#c92f3b] sm:text-sm"
            >
              {t.button}
              <ArrowUpRight size={17} />
            </a>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
