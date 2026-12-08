
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Image as ImageIcon,
  Layers3,
  Sticker,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "OUR PRINTING SOLUTIONS",
    heading: "Printing Options for Every Message.",
    description:
      "From large promotional banners to detailed graphics, explore print formats that help present your business and brand.",
    viewLabel: "Explore solution",
    items: [
      {
        number: "01",
        icon: Layers3,
        title: "Banners & Flex Prints",
        description:
          "Promotional banners and flex prints for advertising, events, storefronts, and outdoor displays.",
        image:
          "https://images.unsplash.com/photo-1504270997636-07ddfbd48945?auto=format&fit=crop&w=1100&q=85",
        tag: "PROMOTIONAL PRINT",
      },
      {
        number: "02",
        icon: ImageIcon,
        title: "Posters & Promotional Graphics",
        description:
          "Printed posters and promotional visuals for campaigns, product announcements, and business communication.",
        image:
          "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1100&q=85",
        tag: "VISUAL COMMUNICATION",
      },
      {
        number: "03",
        icon: Sticker,
        title: "Stickers & Vinyl Graphics",
        description:
          "Custom printed graphics for branding, windows, product presentation, and decorative applications.",
        image:
          "https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=1100&q=85",
        tag: "CUSTOM GRAPHICS",
      },
    ],
    bottomText:
      "Not sure which print format is right for your project?",
    bottomLink: "Discuss your requirements",
  },

  "বাংলা": {
    eyebrow: "আমাদের প্রিন্টিং সলিউশন",
    heading: "প্রতিটি বার্তার জন্য উপযুক্ত প্রিন্টিং।",
    description:
      "বড় প্রচারণামূলক ব্যানার থেকে শুরু করে বিভিন্ন ধরনের গ্রাফিক্স—আপনার ব্যবসা ও ব্র্যান্ডকে সুন্দরভাবে উপস্থাপনের জন্য রয়েছে বিভিন্ন প্রিন্টিং ফরম্যাট।",
    viewLabel: "বিস্তারিত দেখুন",
    items: [
      {
        number: "০১",
        icon: Layers3,
        title: "ব্যানার ও ফ্লেক্স প্রিন্ট",
        description:
          "বিজ্ঞাপন, ইভেন্ট, দোকানের প্রচারণা এবং আউটডোর ডিসপ্লের জন্য ব্যানার ও ফ্লেক্স প্রিন্ট।",
        image:
          "https://images.unsplash.com/photo-1504270997636-07ddfbd48945?auto=format&fit=crop&w=1100&q=85",
        tag: "প্রমোশনাল প্রিন্ট",
      },
      {
        number: "০২",
        icon: ImageIcon,
        title: "পোস্টার ও প্রমোশনাল গ্রাফিক্স",
        description:
          "প্রচারাভিযান, পণ্যের ঘোষণা এবং ব্যবসায়িক যোগাযোগের জন্য পোস্টার ও প্রমোশনাল ভিজ্যুয়াল।",
        image:
          "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1100&q=85",
        tag: "ভিজ্যুয়াল কমিউনিকেশন",
      },
      {
        number: "০৩",
        icon: Sticker,
        title: "স্টিকার ও ভিনাইল গ্রাফিক্স",
        description:
          "ব্র্যান্ডিং, জানালা, পণ্যের উপস্থাপনা এবং ডেকোরেশনের জন্য কাস্টম প্রিন্টেড গ্রাফিক্স।",
        image:
          "https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=1100&q=85",
        tag: "কাস্টম গ্রাফিক্স",
      },
    ],
    bottomText:
      "আপনার প্রজেক্টের জন্য কোন প্রিন্ট ফরম্যাটটি উপযুক্ত বুঝতে পারছেন না?",
    bottomLink: "আপনার প্রয়োজন নিয়ে আলোচনা করুন",
  },
};

export default function DigitalPrintingBannersTypes() {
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
    <section className="relative overflow-hidden bg-[var(--surface)] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col justify-between gap-5 lg:mb-14 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[var(--brand)]" />
              <span className="text-[10px] font-bold tracking-[0.2em] text-[var(--brand)] sm:text-[11px]">
                {t.eyebrow}
              </span>
            </div>

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
              {t.heading}
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[var(--muted)] sm:text-[15px]">
            {t.description}
          </p>
        </motion.div>

        {/* Service Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {t.items.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: index * 0.12 }}
                className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--background)] transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden sm:h-72">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

                  <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/20 bg-black/35 px-3 py-2 backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]" />
                    <span className="text-[9px] font-bold tracking-[0.16em] text-white sm:text-[10px]">
                      {item.tag}
                    </span>
                  </div>

                  <span className="absolute bottom-5 right-5 text-4xl font-bold text-white/70">
                    {item.number}
                  </span>
                </div>

                {/* Card Content */}
                <div className="p-6 sm:p-7">
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--brand)]/10 text-[var(--brand)] transition-colors duration-300 group-hover:bg-[var(--brand)] group-hover:text-white">
                    <Icon size={21} />
                  </div>

                  <h3 className="text-lg font-bold text-[var(--foreground)] sm:text-xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 min-h-[72px] text-xs leading-6 text-[var(--muted)] sm:text-sm">
                    {item.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-5">
                    <span className="text-xs font-semibold text-[var(--foreground)]">
                      {t.viewLabel}
                    </span>

                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--foreground)] transition-all duration-300 group-hover:border-[var(--brand)] group-hover:bg-[var(--brand)] group-hover:text-white">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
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
          className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 sm:flex-row sm:items-center sm:px-8"
        >
          <p className="max-w-xl text-sm font-medium leading-7 text-[var(--foreground)]">
            {t.bottomText}
          </p>

          <a
            href="/get-a-quote"
            className="inline-flex shrink-0 items-center gap-2 text-xs font-bold text-[var(--brand)] transition-all hover:gap-3 sm:text-sm"
          >
            {t.bottomLink}
            <ArrowUpRight size={17} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
