"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "What We Offer",
    headingLine1: "Explore Our",
    headingHighlight: "Signage Services.",
    description:
      "Discover signage solutions designed to bring your brand to life, improve visibility, and create a lasting impression.",
    countNumber: "06",
    countLabel: "Service Categories",
    exploreLabel: "Explore Service",
    services: [
      {
        number: "01",
        title: "3D & Channel Letter Signs",
        description:
          "Custom dimensional lettering designed to give your brand a bold and professional presence.",
        image: "https://imglink.cc/cdn/Bya9fUH0Wq.jpg",
        tag: "Dimensional Signage",
        href: "/services/3d-channel-letter-signs",
      },
      {
        number: "02",
        title: "LED & Illuminated Signs",
        description:
          "Eye-catching illuminated signage that helps your business stand out during the day and night.",
        image: "https://imglink.cc/cdn/aAB2qKentF.jpg",
        tag: "Illuminated Signage",
        href: "/services/led-illuminated-signs",
      },
      {
        number: "03",
        title: "Outdoor & Indoor Signs",
        description:
          "Functional and attractive signage solutions for storefronts, offices, and commercial spaces.",
        image: "https://imglink.cc/cdn/2Utpe6v_fA.jpg",
        tag: "Commercial Signage",
        href: "/services/indoor-outdoor-signs",
      },
      {
        number: "04",
        title: "Acrylic & Glass Signs",
        description:
          "Modern acrylic and glass signage with clean finishes for a refined brand presentation.",
        image: "https://imglink.cc/cdn/CRSfAv0mBE.jpg",
        tag: "Premium Finishing",
        href: "/services/acrylic-glass-signs",
      },
      {
        number: "05",
        title: "Digital Printing & Graphics",
        description:
          "Creative printed graphics and visual displays for promotions, branding, and business communication.",
        image: "https://imglink.cc/cdn/5aNKZbEzBS.jpg",
        tag: "Print Solutions",
        href: "/services/digital-printing",
      },
      {
        number: "06",
        title: "Custom Signage Solutions",
        description:
          "Made-to-order signage designed around your unique space, requirements, and brand identity.",
        image: "https://imglink.cc/cdn/3hhbD97k4E.jpg",
        tag: "Made For Your Brand",
        href: "/services/custom-signage",
      },
    ],
  },
  বাংলা: {
    eyebrow: "আমাদের সেবাসমূহ",
    headingLine1: "আমাদের সাইনেজ",
    headingHighlight: "সেবাগুলো দেখুন।",
    description:
      "আপনার ব্র্যান্ডকে প্রাণবন্ত করে তুলতে, দৃশ্যমানতা বাড়াতে এবং দীর্ঘস্থায়ী ছাপ রাখতে তৈরি আমাদের সাইনেজ সলিউশনগুলো ঘুরে দেখুন।",
    countNumber: "০৬",
    countLabel: "সেবার ক্যাটাগরি",
    exploreLabel: "বিস্তারিত দেখুন",
    services: [
      {
        number: "০১",
        title: "থ্রিডি ও চ্যানেল লেটার সাইনস",
        description:
          "আপনার ব্র্যান্ডকে সাহসী ও প্রফেশনাল উপস্থিতি দিতে তৈরি কাস্টম ডাইমেনশনাল লেটারিং সাইন।",
        image: "https://imglink.cc/cdn/Bya9fUH0Wq.jpg",
        tag: "ডাইমেনশনাল সাইনেজ",
        href: "/services/3d-channel-letter-signs",
      },
      {
        number: "০২",
        title: "এলইডি ও আলোকিত সাইনস",
        description:
          "চোখধাঁধানো আলোকিত সাইনেজ, যা দিন ও রাত—উভয় সময়েই আপনার ব্যবসাকে আলাদাভাবে ফুটিয়ে তোলে।",
        image: "https://imglink.cc/cdn/aAB2qKentF.jpg",
        tag: "ইলুমিনেটেড সাইনেজ",
        href: "/services/led-illuminated-signs",
      },
      {
        number: "০৩",
        title: "আউটডোর ও ইনডোর সাইনস",
        description:
          "শপফ্রন্ট, অফিস ও বাণিজ্যিক স্থানের জন্য কার্যকর এবং দৃষ্টিনন্দন সাইনেজ সলিউশন।",
        image: "https://imglink.cc/cdn/2Utpe6v_fA.jpg",
        tag: "কমার্শিয়াল সাইনেজ",
        href: "/services/indoor-outdoor-signs",
      },
      {
        number: "০৪",
        title: "অ্যাক্রিলিক ও গ্লাস সাইনস",
        description:
          "মার্জিত ব্র্যান্ড উপস্থাপনার জন্য নিখুঁত ফিনিশিংযুক্ত আধুনিক অ্যাক্রিলিক ও গ্লাস সাইনেজ।",
        image: "https://imglink.cc/cdn/CRSfAv0mBE.jpg",
        tag: "প্রিমিয়াম ফিনিশিং",
        href: "/services/acrylic-glass-signs",
      },
      {
        number: "০৫",
        title: "ডিজিটাল প্রিন্টিং ও গ্রাফিক্স",
        description:
          "প্রমোশন, ব্র্যান্ডিং ও ব্যবসায়িক যোগাযোগের জন্য সৃজনশীল প্রিন্টেড গ্রাফিক্স ও ভিজ্যুয়াল ডিসপ্লে।",
        image: "https://imglink.cc/cdn/5aNKZbEzBS.jpg",
        tag: "প্রিন্ট সলিউশন",
        href: "/services/digital-printing",
      },
      {
        number: "০৬",
        title: "কাস্টম সাইনেজ সলিউশন",
        description:
          "আপনার নির্ধারিত জায়গা, চাহিদা ও ব্র্যান্ড পরিচয় অনুযায়ী বিশেষভাবে তৈরি মেড-টু-অর্ডার সাইনেজ।",
        image: "https://imglink.cc/cdn/3hhbD97k4E.jpg",
        tag: "আপনার ব্র্যান্ডের জন্য তৈরি",
        href: "/services/custom-signage",
      },
    ],
  },
};

export default function ServiceCategories() {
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
      id="service-categories"
      className="relative overflow-hidden py-20 sm:py-24 lg:py-32"
      style={{
        background: "var(--surface)",
        color: "var(--foreground)",
      }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <motion.div
          key={`header-${lang}`}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col justify-between gap-6 lg:mb-16 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#E63946]" />

              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#E63946]">
                {t.eyebrow}
              </span>
            </div>

            <h2 className="text-3xl font-extrabold leading-[1.2] tracking-tight sm:text-4xl lg:text-[46px]">
              {t.headingLine1}
              <span className="mt-1.5 block text-[#E63946]">
                {t.headingHighlight}
              </span>
            </h2>

            <p
              className="mt-5 max-w-xl text-sm leading-7 sm:text-base sm:leading-8"
              style={{ color: "var(--muted)" }}
            >
              {t.description}
            </p>
          </div>

          <div
            className="hidden shrink-0 text-right lg:block"
            style={{ color: "var(--muted)" }}
          >
            <p className="text-4xl font-extrabold text-[#E63946]">
              {t.countNumber}
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-widest">
              {t.countLabel}
            </p>
          </div>
        </motion.div>

        {/* Service Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.map((service, index) => (
            <motion.div
              key={`${lang}-${service.number}`}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: (index % 3) * 0.1,
              }}
              className="group"
            >
              <Link
                href={service.href}
                className="block h-full overflow-hidden rounded-3xl border transition-all duration-500 hover:-translate-y-2 hover:border-[#E63946]/50 hover:shadow-xl hover:shadow-black/[0.05]"
                style={{
                  background: "var(--background)",
                  borderColor: "var(--border)",
                }}
              >
                {/* Image */}
                <div className="relative aspect-[5/3.5] overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80" />

                  {/* Number */}
                  <span className="absolute left-5 top-5 rounded-full border border-white/30 bg-black/20 px-3 py-1.5 text-xs font-bold tracking-widest text-white backdrop-blur-md">
                    {service.number}
                  </span>

                  {/* Category Tag */}
                  <span className="absolute bottom-5 left-5 rounded-full bg-white/90 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[#1D1D1D]">
                    {service.tag}
                  </span>

                  {/* Arrow */}
                  <div className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#1D1D1D] transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#E63946] group-hover:text-white">
                    <ArrowUpRight size={19} />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-7">
                  <h3 className="text-lg font-bold leading-snug transition-colors duration-300 group-hover:text-[#E63946] sm:text-xl">
                    {service.title}
                  </h3>

                  <p
                    className="mt-3 text-sm leading-7"
                    style={{ color: "var(--muted)" }}
                  >
                    {service.description}
                  </p>

                  <div
                    className="mt-6 flex items-center justify-between border-t pt-5"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <span className="text-xs font-bold uppercase tracking-wider text-[#E63946]">
                      {t.exploreLabel}
                    </span>

                    <ArrowUpRight
                      size={18}
                      className="text-[#E63946] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}