
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Store,
  Building2,
  ShoppingBag,
  Hotel,
  Factory,
  CarFront,
  ArrowUpRight,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "WHERE IT WORKS",
    heading: "Outdoor Signage for Different Environments.",
    description:
      "From commercial entrances to roadside locations, outdoor signage can help businesses establish a clear and recognizable presence.",
    applications: [
      {
        title: "Retail & Showrooms",
        description:
          "Create a noticeable storefront identity and help customers recognize your business.",
        icon: Store,
        image:
          "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1100&q=85",
        tag: "RETAIL",
      },
      {
        title: "Commercial Buildings",
        description:
          "Present building names, business identities, and entrance information through outdoor signs.",
        icon: Building2,
        image:
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1100&q=85",
        tag: "CORPORATE",
      },
      {
        title: "Shopping Centers",
        description:
          "Help visitors identify commercial destinations and navigate larger shopping environments.",
        icon: ShoppingBag,
        image:
          "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&w=1100&q=85",
        tag: "SHOPPING",
      },
      {
        title: "Hotels & Hospitality",
        description:
          "Create a welcoming entrance identity and make hospitality locations easier to identify.",
        icon: Hotel,
        image:
          "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1100&q=85",
        tag: "HOSPITALITY",
      },
      {
        title: "Industrial Facilities",
        description:
          "Display facility names, entrance information, and directional signage across industrial sites.",
        icon: Factory,
        image:
          "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1100&q=85",
        tag: "INDUSTRIAL",
      },
      {
        title: "Roadside Businesses",
        description:
          "Improve location recognition and help passing visitors notice nearby businesses.",
        icon: CarFront,
        image:
          "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1100&q=85",
        tag: "ROADSIDE",
      },
    ],
    bottomTitle: "The Right Sign for the Right Location.",
    bottomDescription:
      "Each outdoor signage project should consider its surroundings, viewing distance, available space, and structural requirements.",
  },

  "বাংলা": {
    eyebrow: "কোথায় ব্যবহার করা যায়",
    heading: "বিভিন্ন পরিবেশের জন্য আউটডোর সাইনেজ।",
    description:
      "বাণিজ্যিক প্রতিষ্ঠানের প্রবেশপথ থেকে রাস্তার পাশের লোকেশন পর্যন্ত, আউটডোর সাইনেজ ব্যবসার পরিচিতি ও দৃশ্যমানতা বাড়াতে সাহায্য করে।",
    applications: [
      {
        title: "রিটেইল ও শোরুম",
        description:
          "আকর্ষণীয় স্টোরফ্রন্ট পরিচিতি তৈরি করুন, যাতে ক্রেতারা সহজেই আপনার ব্যবসা চিনতে পারেন।",
        icon: Store,
        image:
          "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1100&q=85",
        tag: "রিটেইল",
      },
      {
        title: "বাণিজ্যিক ভবন",
        description:
          "আউটডোর সাইনের মাধ্যমে ভবনের নাম, ব্যবসার পরিচিতি এবং প্রবেশপথের তথ্য তুলে ধরুন।",
        icon: Building2,
        image:
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1100&q=85",
        tag: "কর্পোরেট",
      },
      {
        title: "শপিং সেন্টার",
        description:
          "দর্শনার্থীদের বাণিজ্যিক স্থাপনা শনাক্ত করতে এবং বড় শপিং এরিয়ায় পথ খুঁজে পেতে সাহায্য করুন।",
        icon: ShoppingBag,
        image:
          "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&w=1100&q=85",
        tag: "শপিং",
      },
      {
        title: "হোটেল ও হসপিটালিটি",
        description:
          "আকর্ষণীয় প্রবেশপথের পরিচিতি তৈরি করুন এবং হোটেল বা হসপিটালিটি লোকেশন সহজে শনাক্ত করতে সাহায্য করুন।",
        icon: Hotel,
        image:
          "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1100&q=85",
        tag: "হসপিটালিটি",
      },
      {
        title: "শিল্প প্রতিষ্ঠান",
        description:
          "শিল্প এলাকায় প্রতিষ্ঠানের নাম, প্রবেশপথের তথ্য এবং দিকনির্দেশক সাইন প্রদর্শন করুন।",
        icon: Factory,
        image:
          "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1100&q=85",
        tag: "ইন্ডাস্ট্রিয়াল",
      },
      {
        title: "রাস্তার পাশের ব্যবসা",
        description:
          "লোকেশন সহজে শনাক্ত করতে এবং চলাচলকারী মানুষের নজরে আসতে সহায়তা করুন।",
        icon: CarFront,
        image:
          "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1100&q=85",
        tag: "রোডসাইড",
      },
    ],
    bottomTitle: "সঠিক লোকেশনের জন্য সঠিক সাইনেজ।",
    bottomDescription:
      "প্রতিটি আউটডোর সাইনেজ প্রজেক্টে আশপাশের পরিবেশ, দেখার দূরত্ব, উপলব্ধ জায়গা এবং কাঠামোগত প্রয়োজনীয়তা বিবেচনা করা উচিত।",
  },
};

export default function PylonOutdoorSignsApplications() {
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
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-12 max-w-2xl"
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

          <p className="mt-5 max-w-xl text-sm leading-7 text-[var(--muted)] sm:text-[15px]">
            {t.description}
          </p>
        </motion.div>

        {/* Application Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.applications.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--background)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)]/40 hover:shadow-xl"
              >
                {/* Image */}
                <div className="relative h-[220px] overflow-hidden sm:h-[240px]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

                  <span className="absolute left-5 top-5 rounded-full border border-white/25 bg-black/30 px-3 py-1.5 text-[9px] font-bold tracking-wider text-white backdrop-blur-md">
                    {item.tag}
                  </span>

                  <div className="absolute bottom-5 left-5 flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white backdrop-blur-md">
                    <Icon size={21} strokeWidth={1.7} />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-base font-bold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)] sm:text-lg">
                    {item.title}
                  </h3>

                  <p className="mt-3 min-h-[72px] text-xs leading-7 text-[var(--muted)] sm:text-sm">
                    {item.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4">
                    <span className="text-[9px] font-bold tracking-[0.15em] text-[var(--muted)]">
                      {language === "EN"
                        ? "OUTDOOR APPLICATION"
                        : "আউটডোর ব্যবহার"}
                    </span>

                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--foreground)] transition-all duration-300 group-hover:bg-[var(--brand)] group-hover:text-white">
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex flex-col gap-3 border-l-2 border-[var(--brand)] pl-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <h3 className="text-base font-bold text-[var(--foreground)] sm:text-lg">
            {t.bottomTitle}
          </h3>

          <p className="max-w-xl text-xs leading-6 text-[var(--muted)] sm:text-right sm:text-sm">
            {t.bottomDescription}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
