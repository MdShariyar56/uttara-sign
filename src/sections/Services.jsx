"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  MoveUpRight,
} from "lucide-react";

const content = {
  EN: {
    eyebrow: "What We Do",
    headingLine1: "Signage Solutions",
    headingHighlight: "for Every Business.",
    description:
      "From dimensional letters to complete outdoor branding, explore signage solutions designed around your business and its identity.",
    exploreAll: "Explore All Services",
    serviceLabel: "SERVICE",
    ctaTitle: "Have a signage project in mind?",
    ctaDescription:
      "Tell us about your project. Let's discuss the right solution.",
    ctaButton: "Discuss Your Project",
    services: [
      {
        id: "01",
        title: "3D Channel Letters",
        description:
          "Dimensional lettering for shops, showrooms and restaurants that want a distinctive brand presence.",
        image: "https://imglink.cc/cdn/Bya9fUH0Wq.jpg",
        slug: "3d-channel-letter-signs",
        featured: true,
      },
      {
        id: "02",
        title: "LED Signage",
        description:
          "Illuminated signage solutions, LED boards and lightboxes for business visibility.",
        image: "https://imglink.cc/cdn/aAB2qKentF.jpg",
        slug: "led-signage",
      },
      {
        id: "03",
        title: "Acrylic Signage",
        description:
          "Clean acrylic letters and signs for offices, shops and institutions.",
        image: "https://imglink.cc/cdn/CRSfAv0mBE.jpg",
        slug: "acrylic-signage",
      },
      {
        id: "04",
        title: "Stainless Steel Letters",
        description:
          "Premium metal lettering for corporate offices and commercial spaces.",
        image: "https://imglink.cc/cdn/4JRuyV7QbE.jpg",
        slug: "stainless-steel-letters",
      },
      {
        id: "05",
        title: "ACP Branding",
        description:
          "Exterior branding solutions for commercial buildings and storefronts.",
        image: "https://imglink.cc/cdn/2Utpe6v_fA.jpg",
        slug: "acp-branding",
      },
      {
        id: "06",
        title: "Shopfront Signage",
        description:
          "Distinctive shopfront signage for new and existing shops, showrooms and restaurants.",
        image: "https://imglink.cc/cdn/_uQK8MGdtH.jpg",
        slug: "shopfront-signage",
      },
      {
        id: "07",
        title: "Office & Reception Signs",
        description:
          "Professional signage for corporate offices and reception spaces.",
        image: "https://imglink.cc/cdn/5aNKZbEzBS.jpg",
        slug: "office-reception-signs",
      },
      {
        id: "08",
        title: "Digital Printing & Banners",
        description:
          "Printed banners and promotional graphics for businesses and organizations.",
        image: "https://imglink.cc/cdn/3hhbD97k4E.jpg",
        slug: "digital-printing-banners",
      },
      {
        id: "09",
        title: "Pylon & Outdoor Signs",
        description:
          "Outdoor signage for developers, commercial properties and roadside businesses.",
        image: "https://imglink.cc/cdn/Bo35FF68Cb.jpg",
        slug: "pylon-outdoor-signs",
      },
    ],
  },
  বাংলা: {
    eyebrow: "আমাদের সেবাসমূহ",
    headingLine1: "প্রতিটি ব্যবসার জন্য",
    headingHighlight: "সাইনএজ সলিউশনস।",
    description:
      "থ্রিডি লেটার থেকে শুরু করে সম্পূর্ণ আউটডোর ব্র্যান্ডিং—আপনার ব্যবসা ও ব্র্যান্ড পরিচয়ের সাথে মানানসই সাইনেজ সমাধান খুঁজে নিন।",
    exploreAll: "সব সেবা দেখুন",
    serviceLabel: "সার্ভিস",
    ctaTitle: "আপনার কি কোনো সাইনেজ প্রজেক্টের পরিকল্পনা আছে?",
    ctaDescription:
      "আপনার প্রজেক্ট সম্পর্কে আমাদের জানান। সঠিক সমাধান নিয়ে কথা বলি।",
    ctaButton: "প্রজেক্ট নিয়ে কথা বলুন",
    services: [
      {
        id: "০১",
        title: "থ্রিডি চ্যানেল লেটারস",
        description:
          "দোকান, শোরুম ও রেস্টুরেন্টের স্বতন্ত্র ব্র্যান্ড উপস্থিতির জন্য আকর্ষণীয় থ্রিডি ডাইমেনশনাল লেটারিং।",
        image: "https://imglink.cc/cdn/Bya9fUH0Wq.jpg",
        slug: "3d-channel-letters",
        featured: true,
      },
      {
        id: "০২",
        title: "এলইডি সাইনেজ",
        description:
          "ব্যবসার দৃশ্যমানতা বাড়াতে আলোকিত সাইনেজ সলিউশন, এলইডি বোর্ড ও লাইটবক্স।",
        image: "https://imglink.cc/cdn/aAB2qKentF.jpg",
        slug: "led-signage",
      },
      {
        id: "০৩",
        title: "অ্যাক্রিলিক সাইনেজ",
        description:
          "অফিস, দোকান ও বিভিন্ন প্রতিষ্ঠানের জন্য নিখুঁত ও পরিচ্ছন্ন অ্যাক্রিলিক লেটার ও সাইন।",
        image: "https://imglink.cc/cdn/CRSfAv0mBE.jpg",
        slug: "acrylic-signage",
      },
      {
        id: "০৪",
        title: "স্টেইনলেস স্টিল লেটারস",
        description:
          "কর্পোরেট অফিস ও বাণিজ্যিক স্পেসের জন্য প্রিমিয়াম মেটাল লেটারিং।",
        image: "https://imglink.cc/cdn/4JRuyV7QbE.jpg",
        slug: "stainless-steel-letters",
      },
      {
        id: "০৫",
        title: "এসিপি ব্র্যান্ডিং",
        description:
          "বাণিজ্যিক ভবন ও শোরুমের সামনের অংশের জন্য টেকসই এক্সটেরিয়র ব্র্যান্ডিং সমাধান।",
        image: "https://imglink.cc/cdn/2Utpe6v_fA.jpg",
        slug: "acp-branding",
      },
      {
        id: "০৬",
        title: "শপফ্রন্ট সাইনেজ",
        description:
          "নতুন ও পুরনো দোকান, শোরুম এবং রেস্টুরেন্টের জন্য নজরকাড়া শপফ্রন্ট সাইনেজ।",
        image: "https://imglink.cc/cdn/_uQK8MGdtH.jpg",
        slug: "shopfront-signage",
      },
      {
        id: "০৭",
        title: "অফিস ও রিসিপশন সাইনস",
        description:
          "কর্পোরেট অফিস ও রিসিপশন এরিয়ার জন্য মানসম্মত ও প্রফেশনাল সাইনেজ।",
        image: "https://imglink.cc/cdn/5aNKZbEzBS.jpg",
        slug: "office-reception-signs",
      },
      {
        id: "০৮",
        title: "ডিজিটাল প্রিন্টিং ও ব্যানার",
        description:
          "ব্যবসা ও বিভিন্ন প্রতিষ্ঠানের জন্য প্রিন্টেড ব্যানার ও প্রমোশনাল গ্রাফিক্স।",
        image: "https://imglink.cc/cdn/3hhbD97k4E.jpg",
        slug: "digital-printing-banners",
      },
      {
        id: "০৯",
        title: "পাইলন ও আউটডোর সাইনস",
        description:
          "ডেভেলপার, কমার্শিয়াল প্রপার্টি ও রোডসাইড ব্যবসার জন্য আউটডোর সাইনেজ।",
        image: "https://imglink.cc/cdn/Bo35FF68Cb.jpg",
        slug: "pylon-outdoor-signs",
      },
    ],
  },
};

function ServiceCard({ service, index, serviceLabel, lang }) {
  return (
    <motion.article
      key={`${lang}-${service.slug}`}
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay: (index % 3) * 0.08,
      }}
      className={`service-card group relative overflow-hidden rounded-xl border ${
        service.featured ? "md:col-span-2 md:row-span-2" : ""
      }`}
      style={{
        background: "var(--surface)",
        borderColor: "var(--border)",
      }}
    >
      {/* Image */}
      <div
        className={`relative overflow-hidden ${
          service.featured
            ? "aspect-[16/9] md:aspect-auto md:h-full md:min-h-[510px]"
            : "aspect-[16/10]"
        }`}
      >
        <Image
          src={service.image}
          alt={`${service.title} signage`}
          fill
          sizes={
            service.featured
              ? "(max-width: 768px) 100vw, 66vw"
              : "(max-width: 768px) 100vw, 33vw"
          }
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Image Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />

        {/* Service Number */}
        <span className="absolute left-5 top-5 rounded-full border border-white/30 bg-black/30 px-3 py-1.5 text-xs font-semibold tracking-widest text-white backdrop-blur-md">
          {serviceLabel} {service.id}
        </span>

        {/* Content */}
        <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-5 sm:p-7">
          <div className="flex items-end justify-between gap-3">
            <div className="max-w-[460px]">
              <h3
                className={`font-bold leading-tight text-white ${
                  service.featured
                    ? "text-2xl sm:text-4xl lg:text-5xl"
                    : "text-xl sm:text-2xl"
                }`}
              >
                {service.title}
              </h3>

              <p className="mt-3 max-w-[420px] text-sm leading-6 text-white/80">
                {service.description}
              </p>
            </div>

            {/* View Service */}
            <Link
              href={`/services/${service.slug}`}
              aria-label={`View ${service.title}`}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E63946] text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-[#E63946] sm:h-12 sm:w-12"
            >
              <ArrowUpRight size={22} />
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Services() {
  const [lang, setLang] = useState("EN");

  useEffect(() => {
    const savedLang = localStorage.getItem("uttara-language");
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
        event.key === "uttara-language" &&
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
      id="services"
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28"
      style={{ background: "var(--background)" }}
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 xl:px-14">
        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-7 lg:mb-16 lg:flex-row lg:items-end">
          <div className="max-w-[700px]">
            <motion.div
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="mb-5 flex items-center gap-3"
            >
              <span className="h-[2px] w-9 bg-[#E63946]" />

              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#E63946]">
                {t.eyebrow}
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[52px]"
              style={{ color: "var(--foreground)" }}
            >
              {t.headingLine1}
              <br />
              <span className="text-[#E63946]">{t.headingHighlight}</span>
            </motion.h2>

            <p
              className="mt-5 max-w-[560px] text-sm leading-7 sm:text-base"
              style={{ color: "var(--muted)" }}
            >
              {t.description}
            </p>
          </div>

          {/* All Services */}
          <Link
            href="/services"
            className="group inline-flex w-fit items-center gap-3 border-b border-[#E63946] pb-2 text-sm font-semibold transition-colors hover:text-[#E63946]"
            style={{ color: "var(--foreground)" }}
          >
            {t.exploreAll}
            <ArrowRight
              size={18}
              className="text-[#E63946] transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {t.services.map((service, index) => (
            <ServiceCard
              key={service.slug}
              service={service}
              index={index}
              serviceLabel={t.serviceLabel}
              lang={lang}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-col items-start justify-between gap-5 rounded-xl border p-6 sm:flex-row sm:items-center sm:p-8"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <div>
            <h3
              className="text-xl font-bold sm:text-2xl"
              style={{ color: "var(--foreground)" }}
            >
              {t.ctaTitle}
            </h3>

            <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
              {t.ctaDescription}
            </p>
          </div>

          <Link
            href="/get-a-quote"
            className="group inline-flex shrink-0 items-center gap-3 rounded-md bg-[#E63946] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-1 hover:bg-[#c92e3a]"
          >
            {t.ctaButton}
            <MoveUpRight
              size={17}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}