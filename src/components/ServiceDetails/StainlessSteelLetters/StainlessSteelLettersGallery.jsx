
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Images } from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "OUR WORK GALLERY",
    heading: "Details That Make a Lasting Impression.",
    description:
      "Explore different visual styles and applications of stainless steel letter signage.",
    items: [
      { title: "Premium Metal Letters", category: "3D Stainless Steel" },
      { title: "Modern Storefront Signage", category: "Retail & Commercial" },
      { title: "Elegant Reception Branding", category: "Office Signage" },
      { title: "Illuminated Metal Letters", category: "LED Signage" },
      { title: "Architectural Signage", category: "Exterior Branding" },
    ],
    button: "Discuss Your Project",
    note: "Have an idea in mind? Let's create something distinctive.",
  },
  "বাংলা": {
    eyebrow: "আমাদের কাজের গ্যালারি",
    heading: "প্রতিটি বিবরণ তৈরি করে বিশেষ পরিচিতি।",
    description:
      "স্টেইনলেস স্টিল লেটার সাইনেজের বিভিন্ন ডিজাইন ও ব্যবহারের উদাহরণ দেখুন।",
    items: [
      { title: "প্রিমিয়াম মেটাল লেটার", category: "3D স্টেইনলেস স্টিল" },
      { title: "আধুনিক স্টোরফ্রন্ট সাইনেজ", category: "রিটেইল ও কমার্শিয়াল" },
      { title: "রিসেপশন ব্র্যান্ডিং", category: "অফিস সাইনেজ" },
      { title: "আলোকিত মেটাল লেটার", category: "LED সাইনেজ" },
      { title: "আর্কিটেকচারাল সাইনেজ", category: "এক্সটেরিয়র ব্র্যান্ডিং" },
    ],
    button: "প্রজেক্ট নিয়ে আলোচনা করুন",
    note: "আপনার কোনো পরিকল্পনা আছে? চলুন তৈরি করি বিশেষ কিছু।",
  },
};

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
    fallback:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85",
  },
  {
    src: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=85",
    fallback:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
  },
  {
    src: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85",
    fallback:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
  },
  {
    src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85",
    fallback:
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=85",
  },
  {
    src: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=85",
    fallback:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function StainlessSteelLettersGallery() {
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
      event.currentTarget.src = galleryImages[index].fallback;
    } else {
      event.currentTarget.style.display = "none";
    }
  };

  return (
    <section className="overflow-hidden bg-[var(--background)] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-2">
              <Images size={16} className="text-[var(--brand)]" />
              <span className="text-[10px] font-semibold tracking-[0.18em] text-[var(--brand)] sm:text-[11px]">
                {t.eyebrow}
              </span>
            </div>

            <h2 className="text-3xl font-bold leading-[1.2] tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
              {t.heading}
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[var(--muted)] sm:text-[15px] sm:leading-8">
            {t.description}
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {galleryImages.map((image, index) => {
            const item = t.items[index];

            const gridClasses = [
              "lg:col-span-3",
              "lg:col-span-3",
              "lg:col-span-2",
              "lg:col-span-2",
              "lg:col-span-2",
            ];

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className={`group relative h-[280px] overflow-hidden rounded-2xl bg-[var(--surface)] sm:h-[320px] ${gridClasses[index]}`}
              >
                <img
                  src={image.src}
                  alt={item.title}
                  loading="lazy"
                  onError={(event) => handleImageError(index, event)}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <span className="mb-2 inline-block text-[10px] font-semibold uppercase tracking-[0.15em] text-white/70">
                    {item.category}
                  </span>

                  <div className="flex items-end justify-between gap-3">
                    <h3 className="text-lg font-semibold leading-snug text-white transition-colors duration-300 group-hover:text-[#E63946] sm:text-xl">
                      {item.title}
                    </h3>

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-300 group-hover:border-[#E63946] group-hover:bg-[#E63946]">
                      <ArrowUpRight size={17} />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div>
            <h3 className="text-xl font-semibold text-[var(--foreground)] sm:text-2xl">
              {t.note}
            </h3>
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
