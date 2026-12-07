
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const contactItems = [
  {
    key: "phone",
    number: "01",
    icon: Phone,
    title: {
      EN: "Give Us a Call",
      বাংলা: "ফোন করুন",
    },
    description: {
      EN: "Have a quick question? Call our team directly.",
      বাংলা: "কোনো প্রশ্ন আছে? সরাসরি আমাদের টিমকে ফোন করুন।",
    },
    value: "01781681828",
    href: "tel:+8801781681828",
    action: {
      EN: "Call Now",
      বাংলা: "ফোন করুন",
    },
  },
  {
    key: "email",
    number: "02",
    icon: Mail,
    title: {
      EN: "Send an Email",
      বাংলা: "ইমেইল করুন",
    },
    description: {
      EN: "Share your ideas or project requirements with us.",
      বাংলা: "আপনার আইডিয়া কিংবা প্রজেক্টের বিস্তারিত আমাদের জানান।",
    },
    value: "uttarasignbd@gmail.com",
    href: "mailto:uttarasignbd@gmail.com",
    action: {
      EN: "Send Email",
      বাংলা: "ইমেইল পাঠান",
    },
  },
  {
    key: "address",
    number: "03",
    icon: MapPin,
    title: {
      EN: "Visit Our Office",
      বাংলা: "আমাদের অফিসে আসুন",
    },
    description: {
      EN: "Find us at our office in Uttara, Dhaka.",
      বাংলা: "ঢাকার উত্তরায় আমাদের অফিসে চলে আসুন।",
    },
    value: "Uttara Sector 15, Near Metro Center, Dhaka, Bangladesh",
    href: "https://www.google.com/maps/search/?api=1&query=Uttara+Sector+15+Dhaka+Bangladesh",
    action: {
      EN: "Get Directions",
      বাংলা: "ঠিকানা দেখুন",
    },
  },
  {
    key: "whatsapp",
    number: "04",
    icon: MessageCircle,
    title: {
      EN: "Chat on WhatsApp",
      বাংলা: "হোয়াটসঅ্যাপে কথা বলুন",
    },
    description: {
      EN: "Message us for a quick discussion about your project.",
      বাংলা: "আপনার প্রজেক্ট নিয়ে দ্রুত আলোচনার জন্য মেসেজ করুন।",
    },
    value: "+880 1781-681828",
    href: "https://wa.me/8801781681828",
    action: {
      EN: "Start Chat",
      বাংলা: "চ্যাট শুরু করুন",
    },
  },
];

const content = {
  EN: {
    eyebrow: "CONTACT INFORMATION",
    heading: "We're Just a Message Away.",
    description:
      "Whether you prefer a phone call, an email, or a quick message, we're here to help you move your ideas forward.",
    bottomLabel: "LET'S START A CONVERSATION",
    bottomText: "Your next idea could start with a simple conversation.",
  },

  বাংলা: {
    eyebrow: "যোগাযোগের তথ্য",
    heading: "আমরা আছি আপনার একটু কাছেই।",
    description:
      "ফোন, ইমেইল কিংবা একটি ছোট মেসেজ—যেভাবেই যোগাযোগ করতে স্বাচ্ছন্দ্যবোধ করেন, আমরা আপনার পাশে আছি।",
    bottomLabel: "চলুন শুরু করি কথা বলা",
    bottomText: "একটি ছোট কথোপকথন থেকেই শুরু হতে পারে আপনার পরবর্তী পরিকল্পনা।",
  },
};

export default function ContactInformation() {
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
    <section
      id="contact-information"
      className="relative overflow-hidden bg-[var(--surface)] py-20 sm:py-24 lg:py-28"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-[var(--brand)] opacity-[0.05] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <motion.div
          key={`heading-${lang}`}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[var(--brand)]">
            <span className="h-2 w-2 rounded-full bg-[var(--brand)]" />
            {t.eyebrow}
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            {t.heading}
          </h2>

          <p className="mt-5 text-sm leading-8 text-[var(--muted)] sm:text-base">
            {t.description}
          </p>
        </motion.div>

        {/* Contact Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {contactItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={`${lang}-${item.key}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                className="group relative flex min-h-[320px] flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-[var(--brand)] sm:p-7"
              >
                {/* Number & Icon */}
                <div className="flex items-start justify-between">
                  <span className="text-xs font-bold tracking-widest text-[var(--muted)]">
                    {item.number}
                  </span>

                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--brand)] transition-all duration-500 group-hover:bg-[var(--brand)] group-hover:text-white">
                    <Icon size={23} strokeWidth={1.7} />
                  </span>
                </div>

                {/* Content */}
                <div className="mt-auto pt-10">
                  <h3 className="text-xl font-bold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)]">
                    {item.title[lang] || item.title.EN}
                  </h3>

                  <p className="mt-3 min-h-[56px] text-sm leading-7 text-[var(--muted)]">
                    {item.description[lang] || item.description.EN}
                  </p>

                  <p className="mt-4 break-words text-sm font-semibold leading-6 text-[var(--foreground)]">
                    {item.value}
                  </p>

                  {/* Action Link */}
                  <Link
                    href={item.href}
                    target={
                      item.key === "address" || item.key === "whatsapp"
                        ? "_blank"
                        : undefined
                    }
                    rel={
                      item.key === "address" || item.key === "whatsapp"
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[var(--brand)]"
                  >
                    {item.action[lang] || item.action.EN}

                    <ArrowUpRight
                      size={17}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </Link>
                </div>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-[var(--brand)] transition-all duration-500 group-hover:w-full" />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex flex-col justify-between gap-5 border-t border-[var(--border)] pt-7 sm:flex-row sm:items-center"
        >
          <div>
            <span className="text-[10px] font-bold tracking-[0.2em] text-[var(--brand)]">
              {t.bottomLabel}
            </span>

            <p className="mt-2 text-lg font-semibold text-[var(--foreground)] sm:text-xl">
              {t.bottomText}
            </p>
          </div>

          <ArrowUpRight
            size={28}
            className="text-[var(--brand)]"
          />
        </motion.div>
      </div>
    </section>
  );
}
