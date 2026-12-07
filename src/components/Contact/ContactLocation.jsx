
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  MapPin,
  Navigation,
  ArrowUpRight,
  MapPinned,
  Building2,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "FIND OUR LOCATION",
    heading: "Come Visit",
    highlight: "Our Office.",
    description:
      "Want to discuss your signage project in person? We'd be happy to connect with you. Find our location and plan your visit.",
    locationLabel: "OUR OFFICE",
    locationTitle: "Uttara, Dhaka",
    address: "Uttara Sector 15, Near Metro Center, Dhaka, Bangladesh",
    locationNote: "Find our office location on Google Maps.",
    button: "Get Directions",
    mapLabel: "EXPLORE OUR LOCATION",
    mapTitle: "Visit Uttara Sign",
  },
  বাংলা: {
    eyebrow: "আমাদের অবস্থান খুঁজুন",
    heading: "চলে আসুন",
    highlight: "আমাদের অফিসে।",
    description:
      "সরাসরি এসে আপনার সাইনেজ প্রজেক্ট নিয়ে আলোচনা করতে চান? আমরা আপনার সাথে দেখা করতে আগ্রহী। আমাদের অবস্থান দেখে আপনার ভিজিট পরিকল্পনা করুন।",
    locationLabel: "আমাদের অফিস",
    locationTitle: "উত্তরা, ঢাকা",
    address: "উত্তরা সেক্টর ১৫, মেট্রো সেন্টারের কাছে, ঢাকা, বাংলাদেশ",
    locationNote: "Google Maps-এ আমাদের অফিসের অবস্থান দেখুন।",
    button: "দিকনির্দেশনা দেখুন",
    mapLabel: "আমাদের অবস্থান দেখুন",
    mapTitle: "উত্তরা সাইন ভিজিট করুন",
  },
};
const MAP_URL = "https://maps.app.goo.gl/cHaSk2bxEJRmfike7";

const MAP_EMBED_URL =
  "https://maps.google.com/maps?q=Uttara%20Sector%2015%2C%20Dhaka%2C%20Bangladesh&t=&z=14&ie=UTF8&iwloc=&output=embed";

export default function ContactLocation() {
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
    <section className="relative overflow-hidden bg-[var(--background)] px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          key={lang}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <span className="text-xs font-bold tracking-[0.2em] text-[#E63946]">
            {t.eyebrow}
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            {t.heading}

            <span className="block text-[#E63946]">
              {t.highlight}
            </span>
          </h2>

          <p className="mt-5 text-sm leading-8 text-[var(--muted)] sm:text-base">
            {t.description}
          </p>
        </motion.div>

        {/* Location Layout */}
        <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
          {/* Location Information */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#1D1D1D] p-7 sm:p-10"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/[0.07]" />

            <div className="relative z-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E63946]/15 text-[#E63946]">
                <MapPinned size={26} />
              </div>

              <span className="mt-9 block text-[11px] font-bold tracking-[0.2em] text-white/45">
                {t.locationLabel}
              </span>

              <h3 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
                {t.locationTitle}
              </h3>

              <div className="mt-7 flex items-start gap-4 border-t border-white/10 pt-7">
                <MapPin
                  size={21}
                  className="mt-1 shrink-0 text-[#E63946]"
                />

                <p className="text-sm leading-8 text-white/65">
                  {t.address}
                </p>
              </div>

              <div className="mt-5 flex items-start gap-4">
                <Building2
                  size={21}
                  className="mt-1 shrink-0 text-[#E63946]"
                />

                <p className="text-sm leading-7 text-white/65">
                  {t.locationNote}
                </p>
              </div>
            </div>

            <div className="relative z-10 mt-12">
              <Link
                href={MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#E63946] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#d72e3b] hover:shadow-xl hover:shadow-red-500/20"
              >
                <Navigation size={17} />

                {t.button}

                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>
          </motion.div>

          {/* Google Map */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative min-h-[380px] overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] sm:min-h-[480px]"
          >
            <div className="absolute left-5 top-5 z-10 flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--background)]/95 px-4 py-3 shadow-lg backdrop-blur-md sm:left-7 sm:top-7">
              <span className="h-2 w-2 rounded-full bg-[#E63946]" />

              <span className="text-xs font-bold text-[var(--foreground)]">
                {t.mapLabel}
              </span>
            </div>

            <iframe
              title={t.mapTitle}
              src={MAP_EMBED_URL}
              width="100%"
              height="100%"
              style={{
                border: 0,
                position: "absolute",
                inset: 0,
                filter: "grayscale(0.15)",
              }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
