
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Store,
  CalendarDays,
  Building2,
  Megaphone,
  ShoppingBag,
  Presentation,
  ArrowUpRight,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "PRINTING APPLICATIONS",
    heading: "One Printing Solution. Many Possibilities.",
    description:
      "Printed graphics can support different business environments. Explore how banners, posters, and custom visuals can be used across different spaces.",
    items: [
      {
        icon: Store,
        title: "Retail & Storefronts",
        description:
          "Promotional graphics, window displays, and printed branding for retail spaces.",
        image:
          "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1100&q=85",
        tag: "RETAIL",
      },
      {
        icon: CalendarDays,
        title: "Events & Exhibitions",
        description:
          "Banners, backdrops, and visual materials for exhibitions and special events.",
        image:
          "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1100&q=85",
        tag: "EVENTS",
      },
      {
        icon: Building2,
        title: "Corporate Branding",
        description:
          "Printed brand visuals for offices, business spaces, and corporate environments.",
        image:
          "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1100&q=85",
        tag: "CORPORATE",
      },
      {
        icon: Megaphone,
        title: "Advertising Campaigns",
        description:
          "Promotional banners and graphics to communicate campaign messages clearly.",
        image:
          "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1100&q=85",
        tag: "ADVERTISING",
      },
      {
        icon: ShoppingBag,
        title: "Product Promotion",
        description:
          "Printed product visuals, promotional labels, and display graphics for businesses.",
        image:
          "https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=1100&q=85",
        tag: "PRODUCTS",
      },
      {
        icon: Presentation,
        title: "Indoor & Outdoor Displays",
        description:
          "Visual communication materials for indoor spaces and outdoor promotional areas.",
        image:
          "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1100&q=85",
        tag: "DISPLAYS",
      },
    ],
    bottomLabel: "HAVE A PRINTING PROJECT IN MIND?",
    bottomHeading: "Let's find the right print solution for your space.",
    button: "Discuss Your Project",
  },

  "বাংলা": {
    eyebrow: "প্রিন্টিংয়ের ব্যবহারক্ষেত্র",
    heading: "একটি প্রিন্টিং সলিউশন, ব্যবহারের নানা সুযোগ।",
    description:
      "বিভিন্ন ব্যবসায়িক পরিবেশে প্রিন্টেড গ্রাফিক্স গুরুত্বপূর্ণ ভূমিকা রাখতে পারে। বিভিন্ন জায়গায় ব্যানার, পোস্টার এবং কাস্টম ভিজ্যুয়ালের ব্যবহার দেখুন।",
    items: [
      {
        icon: Store,
        title: "রিটেইল ও স্টোরফ্রন্ট",
        description:
          "দোকানের প্রচারণা, জানালার ডিসপ্লে এবং রিটেইল স্পেসের জন্য প্রিন্টেড ব্র্যান্ডিং।",
        image:
          "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1100&q=85",
        tag: "রিটেইল",
      },
      {
        icon: CalendarDays,
        title: "ইভেন্ট ও প্রদর্শনী",
        description:
          "প্রদর্শনী ও বিশেষ আয়োজনের জন্য ব্যানার, ব্যাকড্রপ এবং ভিজ্যুয়াল ম্যাটেরিয়াল।",
        image:
          "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1100&q=85",
        tag: "ইভেন্ট",
      },
      {
        icon: Building2,
        title: "কর্পোরেট ব্র্যান্ডিং",
        description:
          "অফিস, ব্যবসায়িক প্রতিষ্ঠান এবং কর্পোরেট পরিবেশের জন্য প্রিন্টেড ব্র্যান্ড ভিজ্যুয়াল।",
        image:
          "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1100&q=85",
        tag: "কর্পোরেট",
      },
      {
        icon: Megaphone,
        title: "বিজ্ঞাপন ও প্রচারণা",
        description:
          "প্রচারণার বার্তা স্পষ্টভাবে তুলে ধরতে প্রমোশনাল ব্যানার ও গ্রাফিক্স।",
        image:
          "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1100&q=85",
        tag: "বিজ্ঞাপন",
      },
      {
        icon: ShoppingBag,
        title: "পণ্যের প্রচারণা",
        description:
          "ব্যবসার জন্য প্রিন্টেড প্রোডাক্ট ভিজ্যুয়াল, প্রমোশনাল লেবেল এবং ডিসপ্লে গ্রাফিক্স।",
        image:
          "https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&w=1100&q=85",
        tag: "পণ্য",
      },
      {
        icon: Presentation,
        title: "ইনডোর ও আউটডোর ডিসপ্লে",
        description:
          "অভ্যন্তরীণ স্থান এবং বাইরের প্রচারণামূলক জায়গার জন্য ভিজ্যুয়াল কমিউনিকেশন ম্যাটেরিয়াল।",
        image:
          "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1100&q=85",
        tag: "ডিসপ্লে",
      },
    ],
    bottomLabel: "আপনার কি কোনো প্রিন্টিং প্রজেক্টের পরিকল্পনা আছে?",
    bottomHeading: "আপনার জায়গার জন্য উপযুক্ত প্রিন্টিং সলিউশন খুঁজে নিই।",
    button: "প্রজেক্ট নিয়ে আলোচনা করুন",
  },
};

export default function DigitalPrintingBannersApplications() {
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
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-12 max-w-2xl sm:mb-14"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-[2px] w-8 bg-[var(--brand)]" />
            <span className="text-[10px] font-bold tracking-[0.2em] text-[var(--brand)] sm:text-[11px]">
              {t.eyebrow}
            </span>
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            {t.heading}
          </h2>

          <p className="mt-5 text-sm leading-7 text-[var(--muted)] sm:text-[15px]">
            {t.description}
          </p>
        </motion.div>

        {/* Application Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: (index % 3) * 0.1 }}
                className="group relative isolate min-h-[340px] overflow-hidden rounded-2xl bg-[#242424] sm:min-h-[390px]"
              >
                {/* Background Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/55 to-black/5 transition-opacity duration-500 group-hover:opacity-90" />

                {/* Card Content */}
                <div className="flex h-full min-h-[340px] flex-col justify-between p-6 sm:min-h-[390px] sm:p-7">
                  <div className="flex items-start justify-between">
                    <span className="rounded-full border border-white/25 bg-black/20 px-3 py-2 text-[9px] font-bold tracking-[0.16em] text-white backdrop-blur-md sm:text-[10px]">
                      {item.tag}
                    </span>

                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:border-[var(--brand)] group-hover:bg-[var(--brand)]">
                      <Icon size={20} />
                    </div>
                  </div>

                  <div>
                    <h3 className="max-w-sm text-xl font-bold leading-snug text-white sm:text-2xl">
                      {item.title}
                    </h3>

                    <p className="mt-3 max-w-sm text-xs leading-6 text-white/75 sm:text-sm">
                      {item.description}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-white/25 pt-5">
                      <span className="text-[10px] font-semibold tracking-wide text-white/80 sm:text-xs">
                        UTTARA SIGN
                      </span>

                      <ArrowUpRight
                        size={19}
                        className="text-white transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                      />
                    </div>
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
          className="mt-12 flex flex-col gap-6 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
        >
          <div>
            <span className="text-[10px] font-bold tracking-[0.17em] text-[var(--brand)] sm:text-[11px]">
              {t.bottomLabel}
            </span>

            <h3 className="mt-3 max-w-2xl text-xl font-bold leading-snug text-[var(--foreground)] sm:text-2xl">
              {t.bottomHeading}
            </h3>
          </div>

          <a
            href="/get-a-quote"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-6 py-3 text-xs font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:text-sm"
          >
            {t.button}
            <ArrowUpRight size={17} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
