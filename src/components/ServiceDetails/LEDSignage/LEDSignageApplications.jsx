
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
    eyebrow: "WHERE LED SIGNAGE WORKS",
    heading: "Designed for Every",
    highlight: "Business Space.",
    description:
      "From storefronts to large commercial spaces, LED signage helps businesses create a more visible and memorable presence.",
    applications: [
      {
        icon: Store,
        number: "01",
        title: "Retail & Storefronts",
        description:
          "Create an attractive storefront identity that helps your business get noticed.",
        image: "/images/services/led-signage/retail-storefront.jpg",
      },
      {
        icon: Building2,
        number: "02",
        title: "Commercial Buildings",
        description:
          "Make building names and business identities more visible with illuminated signage.",
        image: "/images/services/led-signage/commercial-building.jpg",
      },
      {
        icon: BriefcaseBusiness,
        number: "03",
        title: "Corporate Offices",
        description:
          "Give office entrances and reception spaces a professional branded appearance.",
        image: "/images/services/led-signage/corporate-office.jpg",
      },
      {
        icon: ShoppingBag,
        number: "04",
        title: "Shopping Centers",
        description:
          "Help shops and commercial spaces maintain a clear and recognizable identity.",
        image: "/images/services/led-signage/shopping-center.jpg",
      },
      {
        icon: Hotel,
        number: "05",
        title: "Hotels & Hospitality",
        description:
          "Create welcoming illuminated signs for hotels and hospitality businesses.",
        image: "/images/services/led-signage/hotel.jpg",
      },
      {
        icon: Utensils,
        number: "06",
        title: "Restaurants & Cafés",
        description:
          "Make restaurant and café branding stand out with distinctive LED signage.",
        image: "/images/services/led-signage/restaurant.jpg",
      },
    ],
    bottomText:
      "Have a different space in mind? We can discuss a signage concept based on your business and project requirements.",
    bottomLink: "LET'S DISCUSS YOUR PROJECT",
  },

  বাংলা: {
    eyebrow: "যেখানে LED SIGNAGE ব্যবহার করা যায়",
    heading: "প্রতিটি ব্যবসার জন্য",
    highlight: "আকর্ষণীয় সমাধান।",
    description:
      "দোকানের সামনের অংশ থেকে শুরু করে বড় বাণিজ্যিক স্থাপনা পর্যন্ত LED Signage আপনার ব্যবসাকে আরও দৃশ্যমান ও আকর্ষণীয় করে তুলতে সাহায্য করে।",
    applications: [
      {
        icon: Store,
        number: "০১",
        title: "রিটেইল ও স্টোরফ্রন্ট",
        description:
          "আকর্ষণীয় স্টোরফ্রন্ট পরিচিতির মাধ্যমে আপনার ব্যবসাকে সবার নজরে আনুন।",
        image: "/images/services/led-signage/retail-storefront.jpg",
      },
      {
        icon: Building2,
        number: "০২",
        title: "বাণিজ্যিক ভবন",
        description:
          "আলোকিত সাইনেজের মাধ্যমে ভবনের নাম ও ব্যবসায়িক পরিচিতি আরও দৃশ্যমান করুন।",
        image: "/images/services/led-signage/commercial-building.jpg",
      },
      {
        icon: BriefcaseBusiness,
        number: "০৩",
        title: "কর্পোরেট অফিস",
        description:
          "অফিসের প্রবেশপথ ও রিসেপশনকে দিন একটি পেশাদার ব্র্যান্ডেড লুক।",
        image: "/images/services/led-signage/corporate-office.jpg",
      },
      {
        icon: ShoppingBag,
        number: "০৪",
        title: "শপিং সেন্টার",
        description:
          "দোকান ও বাণিজ্যিক জায়গার পরিচিতি আরও পরিষ্কার ও সহজে চেনার উপযোগী করুন।",
        image: "/images/services/led-signage/shopping-center.jpg",
      },
      {
        icon: Hotel,
        number: "০৫",
        title: "হোটেল ও হসপিটালিটি",
        description:
          "হোটেল ও হসপিটালিটি প্রতিষ্ঠানের জন্য তৈরি করুন স্বাগতপূর্ণ আলোকিত সাইনেজ।",
        image: "/images/services/led-signage/hotel.jpg",
      },
      {
        icon: Utensils,
        number: "০৬",
        title: "রেস্টুরেন্ট ও ক্যাফে",
        description:
          "আকর্ষণীয় LED Signage দিয়ে রেস্টুরেন্ট ও ক্যাফের ব্র্যান্ড পরিচিতিকে আলাদা করে তুলুন।",
        image: "/images/services/led-signage/restaurant.jpg",
      },
    ],
    bottomText:
      "আপনার প্রয়োজন কি একটু ভিন্ন ধরনের? আপনার ব্যবসা ও প্রজেক্ট অনুযায়ী সাইনেজের ধারণা নিয়ে আমরা আলোচনা করতে পারি।",
    bottomLink: "আপনার প্রজেক্ট নিয়ে আলোচনা করুন",
  },
};

export default function LEDSignageApplications() {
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

        {/* Application Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.applications.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={`${lang}-${item.number}`}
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
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/55 to-black/10 transition-opacity duration-500 group-hover:opacity-90" />

                {/* Number */}
                <div className="absolute right-6 top-6">
                  <span className="text-sm font-bold tracking-widest text-white/75">
                    {item.number}
                  </span>
                </div>

                {/* Content */}
                <div className="flex h-full min-h-[390px] flex-col justify-end p-6 sm:p-7">

                  {/* Icon */}
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-white backdrop-blur-md transition-colors duration-300">
                    <Icon size={25} strokeWidth={1.8} />
                  </div>

                  <h3 className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-[var(--brand)] sm:text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 max-w-sm text-sm leading-7 text-white/75">
                    {item.description}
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
          })}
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
            {t.bottomText}
          </p>

          <a
            href="/get-a-quote"
            className="inline-flex shrink-0 items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--brand)] transition-all hover:gap-4 sm:ml-auto"
          >
            {t.bottomLink}
            <ArrowUpRight size={17} />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
