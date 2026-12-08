
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Store,
  Building2,
  BriefcaseBusiness,
  ShoppingBag,
  Hotel,
  Utensils,
  ArrowUpRight,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "WHERE IT WORKS",
    heading: "Designed for Every Business Space.",
    description:
      "From storefronts to corporate spaces, 3D channel letters help businesses create a clear and memorable visual identity.",
    explore: "Explore possibilities",
    applications: [
      {
        number: "01",
        title: "Retail & Storefronts",
        description:
          "Make your shop or retail outlet easier to recognize with distinctive dimensional signage.",
        image:
          "https://cdn.bannerbuzz.com/media/catalog/product/l/e/led-acrylic-letters-letters-lifestyle-image-albllnled02_1_us.jpg",
        icon: Store,
      },
      {
        number: "02",
        title: "Commercial Buildings",
        description:
          "Create a professional exterior identity for offices, business centers and commercial properties.",
        image:
          "https://www.hilton.com/im/en/BJSWAWA/10748387/this-distinctive-hotel-is-in-the-heart-of-the-wangfujing-area.jpg?ch=2674&cw=4028&gravity=NorthWest&impolicy=crop&rh=510&rw=768&xposition=0&yposition=326",
        icon: Building2,
      },
      {
        number: "03",
        title: "Corporate Offices",
        description:
          "Bring your brand identity into reception areas, office entrances and professional environments.",
        image:
          "https://buddhiprint.lk/images/portfolio_signage2_1772708216901.png",
        icon: BriefcaseBusiness,
      },
      {
        number: "04",
        title: "Shopping Centers",
        description:
          "Give individual brands and retail spaces a distinctive presence within busy shopping environments.",
        image:
          "https://dg2csu64c0iba.cloudfront.net/locations/main_image/RqqxrMmIYLnNMhfXL4JeEwlR5cQ3NYeKSARUjqWJ.png",
        icon: ShoppingBag,
      },
      {
        number: "05",
        title: "Hotels & Hospitality",
        description:
          "Create a welcoming and recognizable identity for hotels, resorts and hospitality spaces.",
        image:
          "https://static.wixstatic.com/media/a7d241_34b0ba6338114d548a0629e16e2b64fe~mv2_d_2200_1535_s_2.jpg/v1/fill/w_1547%2Ch_1080%2Cfp_0.50_0.50%2Cq_90/a7d241_34b0ba6338114d548a0629e16e2b64fe~mv2_d_2200_1535_s_2.jpg",
        icon: Hotel,
      },
      {
        number: "06",
        title: "Restaurants & Cafés",
        description:
          "Make your restaurant or café stand out with signage that reflects its brand personality.",
        image:
          "https://img.naisoh-kenchiku.com/work/17130/1408/1052/17130.jpg",
        icon: Utensils,
      },
    ],
    bottomLabel: "YOUR BRAND, YOUR SPACE",
    bottomText:
      "Every space has a different purpose. We help you explore signage concepts that suit your brand and location.",
    cta: "Discuss your project",
  },

  বাংলা: {
    eyebrow: "যেখানে ব্যবহার করা যায়",
    heading: "প্রতিটি ব্যবসার জন্য উপযোগী ডিজাইন।",
    description:
      "দোকানের সামনের অংশ থেকে কর্পোরেট অফিস পর্যন্ত, 3D Channel Letter Signs আপনার ব্যবসার পরিচিতিকে আরও আকর্ষণীয় করে তুলতে পারে।",
    explore: "ব্যবহারের ক্ষেত্র দেখুন",
    applications: [
      {
        number: "০১",
        title: "রিটেইল ও স্টোরফ্রন্ট",
        description:
          "আকর্ষণীয় থ্রিডি সাইনেজের মাধ্যমে আপনার দোকান বা শোরুমকে সহজে পরিচিত করে তুলুন।",
        image:
          "https://cdn.bannerbuzz.com/media/catalog/product/l/e/led-acrylic-letters-letters-lifestyle-image-albllnled02_1_us.jpg",
        icon: Store,
      },
      {
        number: "০২",
        title: "কমার্শিয়াল বিল্ডিং",
        description:
          "অফিস, বিজনেস সেন্টার এবং বাণিজ্যিক ভবনের জন্য তৈরি করুন পেশাদার ভিজ্যুয়াল পরিচিতি।",
        image:
          "https://www.hilton.com/im/en/BJSWAWA/10748387/this-distinctive-hotel-is-in-the-heart-of-the-wangfujing-area.jpg?ch=2674&cw=4028&gravity=NorthWest&impolicy=crop&rh=510&rw=768&xposition=0&yposition=326",
        icon: Building2,
      },
      {
        number: "০৩",
        title: "কর্পোরেট অফিস",
        description:
          "রিসেপশন, অফিসের প্রবেশপথ এবং কর্মক্ষেত্রে আপনার ব্র্যান্ড পরিচিতিকে তুলে ধরুন।",
        image:
          "https://buddhiprint.lk/images/portfolio_signage2_1772708216901.png",
        icon: BriefcaseBusiness,
      },
      {
        number: "০৪",
        title: "শপিং সেন্টার",
        description:
          "ব্যস্ত শপিং পরিবেশে প্রতিটি ব্র্যান্ড ও রিটেইল স্পেসকে আলাদা পরিচিতি দিতে সাহায্য করে।",
        image:
          "https://dg2csu64c0iba.cloudfront.net/locations/main_image/RqqxrMmIYLnNMhfXL4JeEwlR5cQ3NYeKSARUjqWJ.png",
        icon: ShoppingBag,
      },
      {
        number: "০৫",
        title: "হোটেল ও হসপিটালিটি",
        description:
          "হোটেল, রিসোর্ট এবং হসপিটালিটি স্পেসের জন্য তৈরি করুন আকর্ষণীয় ও পরিচিতিমূলক সাইনেজ।",
        image:
          "https://static.wixstatic.com/media/a7d241_34b0ba6338114d548a0629e16e2b64fe~mv2_d_2200_1535_s_2.jpg/v1/fill/w_1547%2Ch_1080%2Cfp_0.50_0.50%2Cq_90/a7d241_34b0ba6338114d548a0629e16e2b64fe~mv2_d_2200_1535_s_2.jpg",
        icon: Hotel,
      },
      {
        number: "০৬",
        title: "রেস্টুরেন্ট ও ক্যাফে",
        description:
          "আপনার রেস্টুরেন্ট বা ক্যাফের ব্র্যান্ডের সঙ্গে মানানসই সাইনেজের মাধ্যমে আলাদা উপস্থিতি তৈরি করুন।",
        image:
          "https://img.naisoh-kenchiku.com/work/17130/1408/1052/17130.jpg",
        icon: Utensils,
      },
    ],
    bottomLabel: "আপনার ব্র্যান্ড, আপনার জায়গা",
    bottomText:
      "প্রতিটি জায়গার প্রয়োজন আলাদা। আপনার ব্র্যান্ড ও লোকেশন অনুযায়ী উপযুক্ত সাইনেজের ধারণা তৈরি করতে আমরা সাহায্য করি।",
    cta: "আপনার প্রজেক্ট নিয়ে কথা বলুন",
  },
};

function ApplicationCard({ item, index, explore }) {
  const Icon = item.icon;
  const [imageError, setImageError] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay: (index % 3) * 0.1,
      }}
      className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden bg-gradient-to-br from-[var(--surface)] to-[var(--background)] sm:h-60">
        {!imageError && (
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            decoding="async"
            onError={() => setImageError(true)}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        )}

        {/* Image overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/10 transition-opacity duration-300 group-hover:from-black/90" />

        <span className="absolute left-5 top-5 rounded-full border border-white/30 bg-black/25 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
          {item.number}
        </span>

        <div className="absolute bottom-5 left-5 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/25 bg-white/15 text-white backdrop-blur-md">
            <Icon size={21} strokeWidth={1.7} />
          </span>

          <h3 className="text-xl font-bold text-white">
            {item.title}
          </h3>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <p className="text-sm leading-7 text-[var(--muted)]">
          {item.description}
        </p>

        <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-4">
          <span className="text-xs font-semibold text-[var(--muted)]">
            {explore}
          </span>

          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--foreground)] transition-all duration-300 group-hover:border-[var(--brand)] group-hover:bg-[var(--brand)] group-hover:text-white">
            <ArrowUpRight size={17} />
          </span>
        </div>
      </div>
    </motion.article>
  );
}

export default function ChannelLetterApplications() {
  const [lang, setLang] = useState("EN");

  useEffect(() => {
    const updateLanguage = () => {
      const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      setLang(saved === "বাংলা" ? "বাংলা" : "EN");
    };

    updateLanguage();

    window.addEventListener("uttara-language-change", updateLanguage);
    window.addEventListener("storage", updateLanguage);

    return () => {
      window.removeEventListener("uttara-language-change", updateLanguage);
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

        {/* Application Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.applications.map((item, index) => (
            <ApplicationCard
              key={item.number}
              item={item}
              index={index}
              explore={t.explore}
            />
          ))}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-col gap-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 md:mt-16 md:flex-row md:items-center md:justify-between md:p-8"
        >
          <div className="max-w-2xl">
            <span className="mb-3 block text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand)]">
              {t.bottomLabel}
            </span>

            <p className="text-sm leading-7 text-[var(--muted)] md:text-base">
              {t.bottomText}
            </p>
          </div>

          <a
            href="/get-a-quote"
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[var(--brand)] px-6 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-red-500/20"
          >
            {t.cta}
            <ArrowUpRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
