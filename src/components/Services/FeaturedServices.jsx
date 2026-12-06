"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";
const FALLBACK_IMAGE = "/images/services/services-hero.jpg";

const content = {
  EN: {
    eyebrow: "WHAT WE DO BEST",
    headingStart: "Crafted to Make",
    headingHighlight: " Your Brand ",
    headingEnd: "Unforgettable.",
    description:
      "Explore some of our key signage solutions, thoughtfully designed around your brand identity and visual communication needs.",
    exploreLabel: "Explore Service",
    services: [
      {
        number: "01",
        category: "DIMENSIONAL SIGNAGE",
        title: "3D & Channel Letter Signs",
        description:
          "Create a strong visual identity with dimensional lettering and custom sign solutions designed to make your brand stand out.",
        image: "https://imglink.cc/cdn/iP6_njTpGp.jpg",
        features: [
          "Custom lettering and designs",
          "Premium finishing options",
          "Indoor and outdoor applications",
        ],
        href: "/services/3d-channel-letter-signs",
      },
      {
        number: "02",
        category: "ILLUMINATED SIGNAGE",
        title: "LED & Illuminated Signs",
        description:
          "Bring your brand into focus with illuminated signage that adds visibility and creates a memorable impression.",
        image: "https://imglink.cc/cdn/l5Y6kd127w.jpg",
        features: [
          "LED illuminated designs",
          "Custom lighting concepts",
          "Different sizes and finishes",
        ],
        href: "/services/led-illuminated-signs",
      },
      {
        number: "03",
        category: "PRINT & BRAND GRAPHICS",
        title: "Digital Printing & Graphics",
        description:
          "Turn your creative ideas into impactful visual graphics for branding, promotions and business environments.",
        image: "https://imglink.cc/cdn/Oge5H7DdLU.jpg",
        features: [
          "Custom graphic designs",
          "Large-format print solutions",
          "Business branding materials",
        ],
        href: "/services/digital-printing",
      },
    ],
  },
  বাংলা: {
    eyebrow: "আমাদের সেরা সেবাসমূহ",
    headingStart: "আপনার ব্র্যান্ডকে করে তুলতে",
    headingHighlight: " অবিস্মরণীয় ",
    headingEnd: "যত্নে তৈরি।",
    description:
      "আপনার ব্র্যান্ড পরিচয় ও ভিজ্যুয়াল যোগাযোগের চাহিদা অনুযায়ী সুচিন্তিতভাবে তৈরি আমাদের প্রধান সাইনেজ সলিউশনগুলো ঘুরে দেখুন।",
    exploreLabel: "বিস্তারিত দেখুন",
    services: [
      {
        number: "০১",
        category: "ডাইমেনশনাল সাইনেজ",
        title: "থ্রিডি ও চ্যানেল লেটার সাইনস",
        description:
          "আপনার ব্র্যান্ডকে আলাদাভাবে ফুটিয়ে তুলতে তৈরি ডাইমেনশনাল লেটারিং এবং কাস্টম সাইন সলিউশনের মাধ্যমে গড়ে তুলুন শক্তিশালী ভিজ্যুয়াল পরিচয়।",
        image: "https://imglink.cc/cdn/iP6_njTpGp.jpg",
        features: [
          "কাস্টম লেটারিং ও ইউনিক ডিজাইন",
          "প্রিমিয়াম ফিনিশিং অপশন",
          "ইনডোর ও আউটডোর উভয় ক্ষেত্রে ব্যবহারযোগ্য",
        ],
        href: "/services/3d-channel-letter-signs",
      },
      {
        number: "০২",
        category: "ইলুমিনেটেড সাইনেজ",
        title: "এলইডি ও আলোকিত সাইনস",
        description:
          "উজ্জ্বল ও আকর্ষণীয় আলোকিত সাইনেজের মাধ্যমে আপনার ব্র্যান্ডকে সবার নজরে আনুন এবং তৈরি করুন দীর্ঘস্থায়ী ছাপ।",
        image: "https://imglink.cc/cdn/l5Y6kd127w.jpg",
        features: [
          "আধুনিক এলইডি ইলুমিনেটেড ডিজাইন",
          "কাস্টম লাইটিং কনসেপ্ট",
          "বিভিন্ন সাইজ ও ফিনিশিংয়ের সুবিধা",
        ],
        href: "/services/led-illuminated-signs",
      },
      {
        number: "০৩",
        category: "প্রিন্ট ও ব্র্যান্ড গ্রাফিক্স",
        title: "ডিজিটাল প্রিন্টিং ও গ্রাফিক্স",
        description:
          "ব্র্যান্ডিং, প্রমোশন এবং ব্যবসায়িক পরিবেশের জন্য আপনার সৃজনশীল ভাবনাকে রূপ দিন কার্যকর ও দৃষ্টিনন্দন ভিজ্যুয়াল গ্রাফিক্সে।",
        image: "https://imglink.cc/cdn/Oge5H7DdLU.jpg",
        features: [
          "কাস্টম গ্রাফিক ডিজাইন",
          "লার্জ-ফরম্যাট প্রিন্ট সলিউশন",
          "সম্পূর্ণ বিজনেস ব্র্যান্ডিং ম্যাটেরিয়াল",
        ],
        href: "/services/digital-printing",
      },
    ],
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

function FeaturedServiceImage({ src, alt }) {
  const [imgSrc, setImgSrc] = useState(src);

  useEffect(() => {
    setImgSrc(src);
  }, [src]);

  return (
    <Image
      src={imgSrc}
      alt={alt}
      fill
      sizes="(max-width: 1024px) 100vw, 50vw"
      onError={() => {
        if (imgSrc !== FALLBACK_IMAGE) {
          setImgSrc(FALLBACK_IMAGE);
        }
      }}
      className="object-cover transition-transform duration-700 group-hover:scale-105"
    />
  );
}

export default function FeaturedServices() {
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
    <section className="relative overflow-hidden bg-[var(--background)] py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <motion.div
          key={`header-${lang}`}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="mb-14 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span className="mb-5 inline-flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-[var(--brand)]">
              <span className="h-px w-8 bg-[var(--brand)]" />
              {t.eyebrow}
            </span>

            <h2 className="text-3xl font-bold leading-[1.2] tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-[46px]">
              {t.headingStart}
              <span className="text-[var(--brand)]">{t.headingHighlight}</span>
              {t.headingEnd}
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[var(--muted)] sm:text-base sm:leading-8">
            {t.description}
          </p>
        </motion.div>

        {/* Featured Services */}
        <div className="space-y-8 lg:space-y-12">
          {t.services.map((service, index) => (
            <motion.article
              key={`${lang}-${service.number}`}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className={`group grid overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] lg:min-h-[440px] lg:grid-cols-2 ${
                index % 2 !== 0 ? "lg:[&>div:first-child]:order-2" : ""
              }`}
            >
              {/* Image */}
              <div className="relative min-h-[270px] overflow-hidden bg-black/5 sm:min-h-[350px] lg:min-h-full">
                <FeaturedServiceImage
                  src={service.image}
                  alt={service.title}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                <span className="absolute bottom-6 left-6 text-5xl font-bold tracking-tight text-white/90 sm:text-6xl">
                  {service.number}
                </span>
              </div>

              {/* Content */}
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12 xl:p-14">
                <span className="mb-4 text-[11px] font-bold tracking-[0.2em] text-[var(--brand)] sm:text-xs">
                  {service.category}
                </span>

                <h3 className="max-w-lg text-2xl font-bold leading-snug tracking-tight text-[var(--foreground)] sm:text-3xl lg:text-[34px]">
                  {service.title}
                </h3>

                <p className="mt-5 max-w-lg text-sm leading-7 text-[var(--muted)] sm:text-base sm:leading-8">
                  {service.description}
                </p>

                <div className="my-7 h-px w-full bg-[var(--border)]" />

                <ul className="space-y-3">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3 text-sm text-[var(--foreground)]"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--brand)]/10 text-[var(--brand)]">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-9">
                  <Link
                    href={service.href}
                    className="group/link inline-flex items-center gap-3 text-sm font-bold text-[var(--foreground)] transition-colors hover:text-[var(--brand)]"
                  >
                    {t.exploreLabel}
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] transition-all duration-300 group-hover/link:border-[var(--brand)] group-hover/link:bg-[var(--brand)] group-hover/link:text-white">
                      <ArrowUpRight size={18} />
                    </span>
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}