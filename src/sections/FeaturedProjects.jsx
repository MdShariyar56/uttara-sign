"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";

const content = {
  EN: {
    eyebrow: "Our Portfolio",
    headingLine1: "Ideas Into",
    headingHighlight: "Signage Solutions.",
    description:
      "Explore different signage styles and applications for shops, offices, commercial spaces and businesses.",
    viewAll: "View All Projects",
    notice:
      "Illustrative examples — these visuals demonstrate signage categories and are not presented as completed Uttara Sign client projects.",
    illustrativeBadge: "Illustrative Example",
    ctaTitle: "Have an idea for your next sign?",
    ctaDescription: "Let's discuss your signage requirements.",
    ctaButton: "Start Your Project",
    categories: [
      { key: "all", label: "All" },
      { key: "3d-letters", label: "3D Letters" },
      { key: "led", label: "LED" },
      { key: "acrylic", label: "Acrylic" },
      { key: "metal", label: "Metal" },
      { key: "shopfront", label: "Shopfront" },
      { key: "office", label: "Office" },
      { key: "outdoor", label: "Outdoor" },
      { key: "printing", label: "Printing" },
    ],
    projects: [
      {
        id: 1,
        categoryKey: "3d-letters",
        title: "3D Channel Letter Signage",
        category: "3D Letters",
        image: "https://imglink.cc/cdn/Bya9fUH0Wq.jpg",
        description: "Illustrative example of dimensional channel lettering.",
        size: "large",
      },
      {
        id: 2,
        categoryKey: "led",
        title: "Illuminated LED Signage",
        category: "LED",
        image: "https://imglink.cc/cdn/boliaYYH1T.jpg",
        description: "Illustrative example of illuminated business signage.",
        size: "normal",
      },
      {
        id: 3,
        categoryKey: "acrylic",
        title: "Modern Acrylic Sign",
        category: "Acrylic",
        image: "https://imglink.cc/cdn/CRSfAv0mBE.jpg",
        description: "Illustrative example of acrylic signage.",
        size: "normal",
      },
      {
        id: 4,
        categoryKey: "metal",
        title: "Premium Metal Lettering",
        category: "Metal",
        image: "https://imglink.cc/cdn/dlX9qvItm-.jpg",
        description: "Illustrative example of metal lettering.",
        size: "normal",
      },
      {
        id: 5,
        categoryKey: "shopfront",
        title: "Commercial Shopfront",
        category: "Shopfront",
        image: "https://imglink.cc/cdn/USeohP9pi3.jpg",
        description: "Illustrative example of storefront branding.",
        size: "large",
      },
      {
        id: 6,
        categoryKey: "office",
        title: "Office Reception Branding",
        category: "Office",
        image: "https://imglink.cc/cdn/5aNKZbEzBS.jpg",
        description: "Illustrative example of office reception signage.",
        size: "normal",
      },
      {
        id: 7,
        categoryKey: "outdoor",
        title: "Outdoor Pylon Sign",
        category: "Outdoor",
        image: "https://imglink.cc/cdn/59xV8vq-f2.jpg",
        description: "Illustrative example of outdoor signage.",
        size: "normal",
      },
      {
        id: 8,
        categoryKey: "printing",
        title: "Promotional Print Design",
        category: "Printing",
        image: "https://imglink.cc/cdn/Yf98PxNNhQ.jpg",
        description: "Illustrative example of promotional printing.",
        size: "normal",
      },
    ],
  },
  বাংলা: {
    eyebrow: "আমাদের পোর্টফোলিও",
    headingLine1: "ভাবনা থেকে",
    headingHighlight: "সাইনএজ সলিউশনস।",
    description:
      "দোকান, অফিস, কমার্শিয়াল স্পেস এবং বিভিন্ন ব্যবসার জন্য সাইনেজের নানা স্টাইল ও ব্যবহার দেখুন।",
    viewAll: "সব প্রজেক্ট দেখুন",
    notice:
      "উদাহরণমূলক ভিজ্যুয়াল — এই ছবিগুলো সাইনেজ ক্যাটাগরি বোঝাতে ব্যবহৃত হয়েছে এবং উত্তরা সাইনের সম্পন্ন ক্লায়েন্ট প্রজেক্ট হিসেবে উপস্থাপিত নয়।",
    illustrativeBadge: "উদাহরণমূলক ভিজ্যুয়াল",
    ctaTitle: "আপনার পরবর্তী সাইনের জন্য কোনো ভাবনা আছে?",
    ctaDescription: "আপনার সাইনেজের প্রয়োজনীয়তা নিয়ে কথা বলি।",
    ctaButton: "প্রজেক্ট শুরু করুন",
    categories: [
      { key: "all", label: "সব" },
      { key: "3d-letters", label: "থ্রিডি লেটারস" },
      { key: "led", label: "এলইডি" },
      { key: "acrylic", label: "অ্যাক্রিলিক" },
      { key: "metal", label: "মেটাল" },
      { key: "shopfront", label: "শপফ্রন্ট" },
      { key: "office", label: "অফিস" },
      { key: "outdoor", label: "আউটডোর" },
      { key: "printing", label: "প্রিন্টিং" },
    ],
    projects: [
      {
        id: 1,
        categoryKey: "3d-letters",
        title: "থ্রিডি চ্যানেল লেটার সাইনেজ",
        category: "থ্রিডি লেটারস",
        image: "https://imglink.cc/cdn/Bya9fUH0Wq.jpg",
        description: "ডাইমেনশনাল চ্যানেল লেটারিংয়ের উদাহরণমূলক ভিজ্যুয়াল।",
        size: "large",
      },
      {
        id: 2,
        categoryKey: "led",
        title: "আলোকিত এলইডি সাইনেজ",
        category: "এলইডি",
        image: "https://imglink.cc/cdn/boliaYYH1T.jpg",
        description: "আলোকিত বিজনেস সাইনেজের উদাহরণমূলক ভিজ্যুয়াল।",
        size: "normal",
      },
      {
        id: 3,
        categoryKey: "acrylic",
        title: "মডার্ন অ্যাক্রিলিক সাইন",
        category: "অ্যাক্রিলিক",
        image: "https://imglink.cc/cdn/CRSfAv0mBE.jpg",
        description: "অ্যাক্রিলিক সাইনেজের উদাহরণমূলক ভিজ্যুয়াল।",
        size: "normal",
      },
      {
        id: 4,
        categoryKey: "metal",
        title: "প্রিমিয়াম মেটাল লেটারিং",
        category: "মেটাল",
        image: "https://imglink.cc/cdn/dlX9qvItm-.jpg",
        description: "মেটাল লেটারিংয়ের উদাহরণমূলক ভিজ্যুয়াল।",
        size: "normal",
      },
      {
        id: 5,
        categoryKey: "shopfront",
        title: "কমার্শিয়াল শপফ্রন্ট",
        category: "শপফ্রন্ট",
        image: "https://imglink.cc/cdn/USeohP9pi3.jpg",
        description: "স্টোরফ্রন্ট ব্র্যান্ডিংয়ের উদাহরণমূলক ভিজ্যুয়াল।",
        size: "large",
      },
      {
        id: 6,
        categoryKey: "office",
        title: "অফিস রিসিপশন ব্র্যান্ডিং",
        category: "অফিস",
        image: "https://imglink.cc/cdn/5aNKZbEzBS.jpg",
        description: "অফিস রিসিপশন সাইনেজের উদাহরণমূলক ভিজ্যুয়াল।",
        size: "normal",
      },
      {
        id: 7,
        categoryKey: "outdoor",
        title: "আউটডোর পাইলন সাইন",
        category: "আউটডোর",
        image: "https://imglink.cc/cdn/59xV8vq-f2.jpg",
        description: "আউটডোর সাইনেজের উদাহরণমূলক ভিজ্যুয়াল।",
        size: "normal",
      },
      {
        id: 8,
        categoryKey: "printing",
        title: "প্রমোশনাল প্রিন্ট ডিজাইন",
        category: "প্রিন্টিং",
        image: "https://imglink.cc/cdn/Yf98PxNNhQ.jpg",
        description: "প্রমোশনাল প্রিন্টিংয়ের উদাহরণমূলক ভিজ্যুয়াল।",
        size: "normal",
      },
    ],
  },
};

function ProjectCard({ project, index, illustrativeBadge, lang }) {
  return (
    <motion.article
      key={`${lang}-${project.id}`}
      layout
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      className={`project-card group relative overflow-hidden rounded-xl border ${
        project.size === "large" ? "md:col-span-2" : ""
      }`}
      style={{
        background: "var(--surface)",
        borderColor: "var(--border)",
      }}
    >
      <div
        className={`relative overflow-hidden ${
          project.size === "large" ? "aspect-[16/9]" : "aspect-[4/3]"
        }`}
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes={
            project.size === "large"
              ? "(max-width: 768px) 100vw, 66vw"
              : "(max-width: 768px) 100vw, 33vw"
          }
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/5 to-transparent" />

        <div className="absolute left-5 top-5">
          <span className="rounded-full border border-white/30 bg-black/35 px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
            {project.category}
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 sm:p-7">
          <div className="max-w-[420px]">
            <h3 className="text-xl font-bold text-white sm:text-2xl">
              {project.title}
            </h3>

            <p className="mt-2 text-xs leading-5 text-white/75 sm:text-sm">
              {project.description}
            </p>

            <span className="mt-3 inline-block text-[10px] font-semibold uppercase tracking-wider text-[#ffb0b5]">
              {illustrativeBadge}
            </span>
          </div>

          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E63946] text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-[#E63946]">
            <ArrowUpRight size={21} />
          </span>
        </div>
      </div>
    </motion.article>
  );
}

export default function FeaturedProjects() {
  const [lang, setLang] = useState("EN");
  const [activeCategoryKey, setActiveCategoryKey] = useState("all");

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

  const filteredProjects =
    activeCategoryKey === "all"
      ? t.projects
      : t.projects.filter((project) => project.categoryKey === activeCategoryKey);

  return (
    <section
      id="projects"
      className="overflow-hidden py-20 sm:py-24 lg:py-28"
      style={{
        background: "var(--background)",
        color: "var(--foreground)",
      }}
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 xl:px-14">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <div className="max-w-[700px]">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-[#E63946]" />

              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#E63946]">
                {t.eyebrow}
              </span>
            </div>

            <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[52px]">
              {t.headingLine1}
              <span className="block text-[#E63946]">
                {t.headingHighlight}
              </span>
            </h2>

            <p
              className="mt-5 max-w-[550px] text-sm leading-7 sm:text-base"
              style={{ color: "var(--muted)" }}
            >
              {t.description}
            </p>
          </div>

          <Link
            href="/projects"
            className="group inline-flex w-fit items-center gap-3 border-b border-[#E63946] pb-2 text-sm font-semibold"
          >
            {t.viewAll}
            <ArrowRight
              size={18}
              className="text-[#E63946] transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Illustrative Notice */}
        <div className="mt-9 flex items-start gap-3 rounded-lg border border-[#E63946]/20 bg-[#E63946]/5 p-4">
          <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-[#E63946]" />

          <p
            className="text-xs leading-6 sm:text-sm"
            style={{ color: "var(--muted)" }}
          >
            {t.notice}
          </p>
        </div>

        {/* Category Filter */}
        <div className="mt-10 flex gap-2 overflow-x-auto pb-3">
          {t.categories.map((category) => (
            <button
              key={category.key}
              onClick={() => setActiveCategoryKey(category.key)}
              aria-pressed={activeCategoryKey === category.key}
              className={`btn btn-sm shrink-0 rounded-full border px-5 transition-all ${
                activeCategoryKey === category.key
                  ? "border-[#E63946] bg-[#E63946] text-white hover:bg-[#c92e3a]"
                  : "border-[var(--border)] bg-transparent text-[var(--foreground)] hover:border-[#E63946] hover:text-[#E63946]"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <motion.div
          layout
          className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                illustrativeBadge={t.illustrativeBadge}
                lang={lang}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA */}
        <div
          className="mt-12 flex flex-col items-start justify-between gap-5 rounded-xl border p-6 sm:flex-row sm:items-center sm:p-8"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <div>
            <h3 className="text-xl font-bold sm:text-2xl">{t.ctaTitle}</h3>

            <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
              {t.ctaDescription}
            </p>
          </div>

          <Link
            href="/get-a-quote"
            className="inline-flex shrink-0 items-center gap-3 rounded-md bg-[#E63946] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-1 hover:bg-[#c92e3a]"
          >
            {t.ctaButton}
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}