
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Images } from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const galleryImages = [
  "https://i.etsystatic.com/39263537/r/il/eac8a3/7669670842/il_fullxfull.7669670842_o6c8.jpg",
  "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/a44048141355355.62526b1b97dd9.jpg",
  "https://porgoservices.com/assets/enseignes-CDiK8L6C.jpg",
  "https://buddhiprint.lk/images/portfolio_signage2_1772708216901.png",
  "https://szledworld.com/wp-content/uploads/2023/10/LED-Advertising-Display-Featured.jpg",
];

const content = {
  EN: {
    eyebrow: "OUR VISUAL SHOWCASE",
    heading: "Ideas That Come",
    highlight: "Alive With Light.",
    description:
      "Explore different LED signage styles and visual possibilities for business spaces and brand identities.",
    gallery: [
      {
        title: "LED Channel Letter Sign",
        category: "CHANNEL LETTER",
        image: galleryImages[0],
        size: "large",
      },
      {
        title: "Illuminated Light Box",
        category: "LIGHT BOX",
        image: galleryImages[1],
        size: "small",
      },
      {
        title: "Modern Storefront Sign",
        category: "STOREFRONT",
        image: galleryImages[2],
        size: "small",
      },
      {
        title: "Corporate LED Branding",
        category: "CORPORATE",
        image: galleryImages[3],
        size: "small",
      },
      {
        title: "Creative LED Display",
        category: "LED DISPLAY",
        image: galleryImages[4],
        size: "large",
      },
    ],
    bottomTitle: "Have a Design in Mind?",
    bottomDescription:
      "Let's discuss your requirements and explore a suitable LED signage concept for your business.",
    button: "START YOUR PROJECT",
  },

  বাংলা: {
    eyebrow: "আমাদের ভিজ্যুয়াল প্রদর্শনী",
    heading: "আলোর ছোঁয়ায় জীবন্ত",
    highlight: "নতুন সব ধারণা।",
    description:
      "ব্যবসায়িক প্রতিষ্ঠান ও ব্র্যান্ড পরিচিতির জন্য বিভিন্ন ধরনের LED Signage ডিজাইন ও সম্ভাবনা দেখুন।",
    gallery: [
      {
        title: "LED চ্যানেল লেটার সাইন",
        category: "চ্যানেল লেটার",
        image: galleryImages[0],
        size: "large",
      },
      {
        title: "আলোকিত লাইট বক্স",
        category: "লাইট বক্স",
        image: galleryImages[1],
        size: "small",
      },
      {
        title: "আধুনিক স্টোরফ্রন্ট সাইন",
        category: "স্টোরফ্রন্ট",
        image: galleryImages[2],
        size: "small",
      },
      {
        title: "কর্পোরেট LED ব্র্যান্ডিং",
        category: "কর্পোরেট",
        image: galleryImages[3],
        size: "small",
      },
      {
        title: "ক্রিয়েটিভ LED ডিসপ্লে",
        category: "LED ডিসপ্লে",
        image: galleryImages[4],
        size: "large",
      },
    ],
    bottomTitle: "আপনার কি কোনো ডিজাইন পরিকল্পনা আছে?",
    bottomDescription:
      "আপনার প্রয়োজন নিয়ে আলোচনা করুন এবং ব্যবসার জন্য উপযুক্ত LED Signage ডিজাইন নির্বাচন করুন।",
    button: "প্রজেক্ট শুরু করুন",
  },
};

function GalleryCard({ item, index, lang }) {
  const [imageError, setImageError] = useState(false);

  return (
    <motion.div
      key={`${lang}-${index}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.6,
        delay: index * 0.08,
      }}
      className={`group relative isolate overflow-hidden rounded-3xl bg-[#1d1d1d] ${
        item.size === "large" ? "lg:col-span-2" : "lg:col-span-1"
      }`}
    >
      {/* Image */}
      {!imageError && (
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          decoding="async"
          onError={() => setImageError(true)}
          className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      )}

      {/* Fallback Background */}
      {imageError && (
        <div className="absolute inset-0 -z-20 bg-gradient-to-br from-[#292929] via-[#1d1d1d] to-[#111111]" />
      )}

      {/* Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/90 via-black/20 to-black/10 transition-all duration-500 group-hover:from-black/95" />

      {/* Top Category */}
      <div className="absolute left-6 top-6">
        <span className="rounded-full border border-white/20 bg-black/20 px-4 py-2 text-[10px] font-bold tracking-[0.15em] text-white backdrop-blur-md">
          {item.category}
        </span>
      </div>

      {/* Content */}
      <div className="flex h-full flex-col justify-end p-6 sm:p-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h3 className="max-w-md text-xl font-bold text-white transition-colors duration-300 group-hover:text-[var(--brand)] sm:text-2xl">
              {item.title}
            </h3>

            <span className="mt-4 block h-[2px] w-10 bg-[var(--brand)] transition-all duration-500 group-hover:w-20" />
          </div>

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 text-white transition-all duration-300 group-hover:border-[var(--brand)] group-hover:bg-[var(--brand)]">
            <ArrowUpRight size={20} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function LEDSignageGallery() {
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
    <section className="overflow-hidden bg-[var(--surface)] px-5 py-20 transition-colors duration-300 sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          key={`heading-${lang}`}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-14 max-w-3xl text-center lg:mb-16"
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-[2px] w-9 bg-[var(--brand)]" />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand)]">
              {t.eyebrow}
            </span>

            <span className="h-[2px] w-9 bg-[var(--brand)]" />
          </div>

          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            {t.heading}
            <span className="mt-2 block text-[var(--brand)]">
              {t.highlight}
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[var(--muted)] sm:text-base">
            {t.description}
          </p>
        </motion.div>

        {/* Gallery */}
        <div className="grid auto-rows-[260px] grid-cols-1 gap-5 sm:grid-cols-2 lg:auto-rows-[300px] lg:grid-cols-3">
          {t.gallery.map((item, index) => (
            <GalleryCard
              key={`${item.category}-${index}`}
              item={item}
              index={index}
              lang={lang}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          key={`bottom-${lang}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-12 flex flex-col gap-5 rounded-3xl border border-[var(--border)] bg-[var(--background)] p-7 sm:flex-row sm:items-center sm:p-9"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--brand)]/10 text-[var(--brand)]">
            <Images size={23} />
          </div>

          <div>
            <h3 className="text-base font-bold text-[var(--foreground)]">
              {t.bottomTitle}
            </h3>

            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
              {t.bottomDescription}
            </p>
          </div>

          <a
            href="/get-a-quote"
            className="inline-flex shrink-0 items-center gap-2 text-xs font-bold tracking-wider text-[var(--brand)] transition-all hover:gap-4 sm:ml-auto"
          >
            {t.button}
            <ArrowUpRight size={17} />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
