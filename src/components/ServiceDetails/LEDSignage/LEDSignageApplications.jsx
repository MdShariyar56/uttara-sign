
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

const applications = [
  {
    icon: Store,
    number: "01",
    numberBN: "০১",
    title: "Retail & Storefronts",
    titleBN: "রিটেইল ও স্টোরফ্রন্ট",
    description:
      "Create an attractive storefront identity that helps your business get noticed.",
    descriptionBN:
      "আকর্ষণীয় স্টোরফ্রন্ট পরিচিতির মাধ্যমে আপনার ব্যবসাকে সবার নজরে আনুন।",
    image:
      "https://cdn.bannerbuzz.com/media/catalog/product/l/e/led-acrylic-letters-letters-lifestyle-image-albllnled02_1_us.jpg",
  },
  {
    icon: Building2,
    number: "02",
    numberBN: "০২",
    title: "Commercial Buildings",
    titleBN: "বাণিজ্যিক ভবন",
    description:
      "Make building names and business identities more visible with illuminated signage.",
    descriptionBN:
      "আলোকিত সাইনেজের মাধ্যমে ভবনের নাম ও ব্যবসায়িক পরিচিতি আরও দৃশ্যমান করুন।",
    image:
      "https://www.theconstructionindex.co.uk/assets/news_articles/2019/02/1549263704_colmore-tang.jpg",
  },
  {
    icon: BriefcaseBusiness,
    number: "03",
    numberBN: "০৩",
    title: "Corporate Offices",
    titleBN: "কর্পোরেট অফিস",
    description:
      "Give office entrances and reception spaces a professional branded appearance.",
    descriptionBN:
      "অফিসের প্রবেশপথ ও রিসেপশনকে দিন একটি পেশাদার ব্র্যান্ডেড লুক।",
    image:
      "https://buddhiprint.lk/images/portfolio_signage2_1772708216901.png",
  },
  {
    icon: ShoppingBag,
    number: "04",
    numberBN: "০৪",
    title: "Shopping Centers",
    titleBN: "শপিং সেন্টার",
    description:
      "Help shops and commercial spaces maintain a clear and recognizable identity.",
    descriptionBN:
      "দোকান ও বাণিজ্যিক জায়গার পরিচিতি আরও পরিষ্কার ও সহজে চেনার উপযোগী করুন।",
    image:
      "https://s.yimg.com/ny/api/res/1.2/KV7zJOfNBFhY.87Xj1kEoA--/YXBwaWQ9aGlnaGxhbmRlcjt3PTEyMDA7aD02NzU-/https%3A/media.zenfs.com/en/retail_insight_network_724/81fd6eccc94e2dd4336679347667e0c3",
  },
  {
    icon: Hotel,
    number: "05",
    numberBN: "০৫",
    title: "Hotels & Hospitality",
    titleBN: "হোটেল ও হসপিটালিটি",
    description:
      "Create welcoming illuminated signs for hotels and hospitality businesses.",
    descriptionBN:
      "হোটেল ও হসপিটালিটি প্রতিষ্ঠানের জন্য তৈরি করুন স্বাগতপূর্ণ আলোকিত সাইনেজ।",
    image:
      "https://cdn.bannerbuzz.ca/media/catalog/product/h/a/halo-lit-brass-letters-lifestyle-image-albllnled05_1_us.jpg",
  },
  {
    icon: Utensils,
    number: "06",
    numberBN: "০৬",
    title: "Restaurants & Cafés",
    titleBN: "রেস্টুরেন্ট ও ক্যাফে",
    description:
      "Make restaurant and café branding stand out with distinctive LED signage.",
    descriptionBN:
      "আকর্ষণীয় LED Signage দিয়ে রেস্টুরেন্ট ও ক্যাফের ব্র্যান্ড পরিচিতিকে আলাদা করে তুলুন।",
    image:
      "https://livedoor.sp.blogimg.jp/ikemen7373/imgs/9/1/91c68801.jpg",
  },
];

function ApplicationCard({ item, index, lang }) {
  const [imageError, setImageError] = useState(false);
  const Icon = item.icon;

  const title = lang === "বাংলা" ? item.titleBN : item.title;
  const description =
    lang === "বাংলা" ? item.descriptionBN : item.description;
  const number = lang === "বাংলা" ? item.numberBN : item.number;

  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.6,
        delay: (index % 3) * 0.1,
      }}
      className="group relative isolate min-h-[390px] overflow-hidden rounded-3xl bg-[#1d1d1d] shadow-sm"
    >
      {/* Background Image */}
      {!imageError && (
        <img
          src={item.image}
          alt={title}
          loading="lazy"
          decoding="async"
          onError={() => setImageError(true)}
          className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      )}

      {/* Fallback Background */}
      {imageError && (
        <div className="absolute inset-0 -z-20 bg-gradient-to-br from-[#343434] via-[#202020] to-[#111111]" />
      )}

      {/* Dark Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/55 to-black/10 transition-opacity duration-500 group-hover:opacity-90" />

      {/* Number */}
      <div className="absolute right-6 top-6">
        <span className="text-sm font-bold tracking-widest text-white/75">
          {number}
        </span>
      </div>

      {/* Content */}
      <div className="flex min-h-[390px] h-full flex-col justify-end p-6 sm:p-7">
        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-white backdrop-blur-md transition-colors duration-300 group-hover:bg-[var(--brand)]">
          <Icon size={25} strokeWidth={1.8} />
        </div>

        <h3 className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-[var(--brand)] sm:text-2xl">
          {title}
        </h3>

        <p className="mt-3 max-w-sm text-sm leading-7 text-white/75">
          {description}
        </p>

        {/* Bottom Accent */}
        <div className="mt-6 flex items-center justify-between">
          <span className="h-[2px] w-10 bg-[var(--brand)] transition-all duration-500 group-hover:w-20" />

          <ArrowUpRight
            size={20}
            className="text-white/70 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--brand)]"
          />
        </div>
      </div>
    </motion.div>
  );
}

export default function LEDSignageApplications() {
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

  const isBangla = lang === "বাংলা";

  return (
    <section className="overflow-hidden bg-[var(--surface)] px-5 py-20 transition-colors duration-300 sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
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
              {isBangla
                ? "যেখানে LED SIGNAGE ব্যবহার করা যায়"
                : "WHERE LED SIGNAGE WORKS"}
            </span>

            <span className="h-[2px] w-9 bg-[var(--brand)]" />
          </div>

          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            {isBangla ? "প্রতিটি ব্যবসার জন্য" : "Designed for Every"}
            <span className="mt-2 block text-[var(--brand)]">
              {isBangla ? "আকর্ষণীয় সমাধান।" : "Business Space."}
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[var(--muted)] sm:text-base">
            {isBangla
              ? "দোকানের সামনের অংশ থেকে শুরু করে বড় বাণিজ্যিক স্থাপনা পর্যন্ত LED Signage আপনার ব্যবসাকে আরও দৃশ্যমান ও আকর্ষণীয় করে তুলতে সাহায্য করে।"
              : "From storefronts to large commercial spaces, LED signage helps businesses create a more visible and memorable presence."}
          </p>
        </motion.div>

        {/* Application Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {applications.map((item, index) => (
            <ApplicationCard
              key={item.number}
              item={item}
              index={index}
              lang={lang}
            />
          ))}
        </div>

        {/* Bottom Note */}
        <motion.div
          key={`bottom-${lang}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-12 flex flex-col gap-5 rounded-3xl border border-[var(--border)] bg-[var(--background)] p-7 sm:flex-row sm:items-center sm:p-9"
        >
          <p className="max-w-3xl text-sm leading-8 text-[var(--muted)]">
            {isBangla
              ? "আপনার প্রয়োজন কি একটু ভিন্ন ধরনের? আপনার ব্যবসা ও প্রজেক্ট অনুযায়ী সাইনেজের ধারণা নিয়ে আমরা আলোচনা করতে পারি।"
              : "Have a different space in mind? We can discuss a signage concept based on your business and project requirements."}
          </p>

          <a
            href="/get-a-quote"
            className="inline-flex shrink-0 items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--brand)] transition-all hover:gap-4 sm:ml-auto"
          >
            {isBangla
              ? "আপনার প্রজেক্ট নিয়ে আলোচনা করুন"
              : "LET'S DISCUSS YOUR PROJECT"}
            <ArrowUpRight size={17} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
