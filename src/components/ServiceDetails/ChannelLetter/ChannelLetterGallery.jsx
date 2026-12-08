
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Images } from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "OUR VISUAL INSPIRATION",
    heading: "A Closer Look at Dimensional Signage.",
    description:
      "Explore different styles, finishes and visual possibilities of 3D channel letter signage.",
    viewLabel: "SIGNAGE DESIGN",
    bottomTitle: "Have a design in mind?",
    bottomDescription:
      "Let's discuss your preferred style, materials and requirements to explore the right signage concept for your space.",
    cta: "Discuss your design",
    ideaLabel: "YOUR NEXT IDEA",
    items: [
      {
        title: "Illuminated Storefront",
        category: "FRONT-LIT LETTERS",
        image:
          "https://www.signsatelier.com/wp-content/uploads/2024/02/frontlit-storefront-sign.webp",
        className: "lg:col-span-2 lg:row-span-2",
      },
      {
        title: "Premium Letter Finish",
        category: "METAL FINISH",
        image:
          "https://sunsignus.com/cdn/shop/files/55_f1fc5ad0-3975-4750-b30e-47da818f8f2c_1024x1024.jpg?v=1741338865",
        className: "",
      },
      {
        title: "Backlit Brand Identity",
        category: "HALO-LIT LETTERS",
        image:
          "https://neonwill.com/cdn/shop/files/front-back-lit-channel-letters-fr_3.jpg?v=1744879424&width=1024",
        className: "",
      },
      {
        title: "Modern Retail Signage",
        category: "RETAIL SIGNAGE",
        image:
          "https://static.wixstatic.com/media/ead029_ca8cc488167d459ba5a1565701f81da7~mv2.jpg/v1/fill/w_800%2Ch_800%2Cal_c%2Cq_85%2Cenc_avif%2Cquality_auto/ead029_ca8cc488167d459ba5a1565701f81da7~mv2.jpg",
        className: "",
      },
      {
        title: "Dimensional Office Sign",
        category: "CORPORATE SIGNAGE",
        image:
          "https://static.wixstatic.com/media/ead029_ca8cc488167d459ba5a1565701f81da7~mv2.jpg/v1/fill/w_800%2Ch_800%2Cal_c%2Cq_85%2Cenc_avif%2Cquality_auto/ead029_ca8cc488167d459ba5a1565701f81da7~mv2.jpg",
        className: "lg:col-span-2",
      },
    ],
  },

  বাংলা: {
    eyebrow: "আমাদের ভিজ্যুয়াল অনুপ্রেরণা",
    heading: "থ্রিডি সাইনেজের কিছু ডিজাইন দেখুন।",
    description:
      "3D Channel Letter Signage-এর বিভিন্ন স্টাইল, ফিনিশিং এবং ডিজাইনের সম্ভাবনা ঘুরে দেখুন।",
    viewLabel: "সাইনেজ ডিজাইন",
    bottomTitle: "আপনার কি কোনো ডিজাইন ভাবনায় আছে?",
    bottomDescription:
      "আপনার পছন্দের স্টাইল, উপকরণ ও প্রয়োজন নিয়ে আলোচনা করে উপযুক্ত সাইনেজের ধারণা তৈরি করি।",
    cta: "ডিজাইন নিয়ে আলোচনা করুন",
    ideaLabel: "আপনার পরবর্তী আইডিয়া",
    items: [
      {
        title: "আলোকিত স্টোরফ্রন্ট",
        category: "ফ্রন্ট-লিট লেটার",
        image:
          "https://www.signsatelier.com/wp-content/uploads/2024/02/frontlit-storefront-sign.webp",
        className: "lg:col-span-2 lg:row-span-2",
      },
      {
        title: "প্রিমিয়াম লেটার ফিনিশ",
        category: "মেটাল ফিনিশ",
        image:
          "https://sunsignus.com/cdn/shop/files/55_f1fc5ad0-3975-4750-b30e-47da818f8f2c_1024x1024.jpg?v=1741338865",
        className: "",
      },
      {
        title: "ব্যাকলিট ব্র্যান্ড পরিচিতি",
        category: "হ্যালো-লিট লেটার",
        image:
          "https://neonwill.com/cdn/shop/files/front-back-lit-channel-letters-fr_3.jpg?v=1744879424&width=1024",
        className: "",
      },
      {
        title: "আধুনিক রিটেইল সাইনেজ",
        category: "রিটেইল সাইনেজ",
        image:
          "https://static.wixstatic.com/media/ead029_ca8cc488167d459ba5a1565701f81da7~mv2.jpg/v1/fill/w_800%2Ch_800%2Cal_c%2Cq_85%2Cenc_avif%2Cquality_auto/ead029_ca8cc488167d459ba5a1565701f81da7~mv2.jpg",
        className: "",
      },
      {
        title: "থ্রিডি অফিস সাইন",
        category: "কর্পোরেট সাইনেজ",
        image:
          "https://static.wixstatic.com/media/ead029_ca8cc488167d459ba5a1565701f81da7~mv2.jpg/v1/fill/w_800%2Ch_800%2Cal_c%2Cq_85%2Cenc_avif%2Cquality_auto/ead029_ca8cc488167d459ba5a1565701f81da7~mv2.jpg",
        className: "lg:col-span-2",
      },
    ],
  },
};

export default function ChannelLetterGallery() {
  const [lang, setLang] = useState("EN");

  useEffect(() => {
    const updateLanguage = () => {
      const savedLanguage = localStorage.getItem(
        LANGUAGE_STORAGE_KEY
      );

      setLang(savedLanguage === "বাংলা" ? "বাংলা" : "EN");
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

  const t = content[lang];

  return (
    <section className="relative overflow-hidden bg-[var(--background)] py-20 transition-colors duration-300 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-5 flex items-center gap-3"
            >
              <span className="h-[2px] w-8 bg-[var(--brand)]" />

              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--brand)]">
                {t.eyebrow}
              </span>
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
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="max-w-md text-sm leading-7 text-[var(--muted)] md:text-base"
          >
            {t.description}
          </motion.p>
        </div>

        {/* Gallery Grid */}
        <div className="grid auto-rows-[250px] grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[260px] lg:grid-cols-4">
          {t.items.map((item, index) => (
            <motion.article
              key={`${item.title}-${index}`}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: (index % 3) * 0.1,
              }}
              className={`group relative overflow-hidden rounded-2xl bg-[var(--surface)] ${item.className}`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent transition-opacity duration-300 group-hover:from-black/90" />

              {/* Category */}
              <div className="absolute left-5 top-5">
                <span className="rounded-full border border-white/30 bg-black/20 px-3 py-1.5 text-[10px] font-bold tracking-[0.15em] text-white backdrop-blur-md">
                  {item.category}
                </span>
              </div>

              {/* Card Content */}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 sm:p-6">
                <div>
                  <span className="mb-2 block text-[10px] font-semibold tracking-[0.18em] text-white/65">
                    {t.viewLabel} / 0{index + 1}
                  </span>

                  <h3 className="text-lg font-bold text-white transition-colors duration-300 group-hover:text-[var(--brand)] sm:text-xl">
                    {item.title}
                  </h3>
                </div>

                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-300 group-hover:border-[var(--brand)] group-hover:bg-[var(--brand)]">
                  <ArrowUpRight size={19} />
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex flex-col gap-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 md:mt-16 md:flex-row md:items-center md:justify-between md:p-9"
        >
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-2 text-[var(--brand)]">
              <Images size={19} />

              <span className="text-xs font-bold uppercase tracking-[0.16em]">
                {t.ideaLabel}
              </span>
            </div>

            <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">
              {t.bottomTitle}
            </h3>

            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              {t.bottomDescription}
            </p>
          </div>

          <Link
            href="/get-a-quote"
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[var(--brand)] px-6 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-red-500/20"
          >
            {t.cta}
            <ArrowUpRight size={18} />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
