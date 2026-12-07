
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  FolderOpen,
  Layers3,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";
const FALLBACK_IMAGE = "/images/services/services-hero.jpg";

const categories = [
  { value: "all", numberEN: "01", numberBN: "০১" },
  { value: "3d-sign", numberEN: "02", numberBN: "০২" },
  { value: "led-sign", numberEN: "03", numberBN: "০৩" },
  { value: "acrylic-sign", numberEN: "04", numberBN: "০৪" },
  { value: "outdoor-sign", numberEN: "05", numberBN: "০৫" },
  { value: "digital-printing", numberEN: "06", numberBN: "০৬" },
];

const categoryNames = {
  EN: {
    all: "All Projects",
    "3d-sign": "3D & Channel Letter",
    "led-sign": "LED & Illuminated",
    "acrylic-sign": "Acrylic & Glass",
    "outdoor-sign": "Outdoor Signage",
    "digital-printing": "Digital Printing",
  },
  বাংলা: {
    all: "সব প্রজেক্ট",
    "3d-sign": "থ্রিডি ও চ্যানেল লেটার",
    "led-sign": "এলইডি ও আলোকিত সাইন",
    "acrylic-sign": "অ্যাক্রিলিক ও গ্লাস",
    "outdoor-sign": "আউটডোর সাইনেজ",
    "digital-printing": "ডিজিটাল প্রিন্টিং",
  },
};

const projects = [
  {
    id: 1,
    title: {
      EN: "Modern 3D Channel Letter",
      বাংলা: "আধুনিক থ্রিডি চ্যানেল লেটার",
    },
    categoryValue: "3d-sign",
    description: {
      EN: "Dimensional signage concept",
      বাংলা: "ডাইমেনশনাল সাইনেজ কনসেপ্ট",
    },
    image: "https://imglink.cc/cdn/Bya9fUH0Wq.jpg",
    number: { EN: "01", বাংলা: "০১" },
    href: "/projects/modern-3d-channel-letter",
  },
  {
    id: 2,
    title: {
      EN: "Illuminated Brand Sign",
      বাংলা: "আলোকিত ব্র্যান্ড সাইন",
    },
    categoryValue: "led-sign",
    description: {
      EN: "LED signage concept",
      বাংলা: "এলইডি সাইনেজ কনসেপ্ট",
    },
    image: "https://imglink.cc/cdn/aAB2qKentF.jpg",
    number: { EN: "02", বাংলা: "০২" },
    href: "/projects/illuminated-brand-sign",
  },
  {
    id: 3,
    title: {
      EN: "Premium Acrylic Sign",
      বাংলা: "প্রিমিয়াম অ্যাক্রিলিক সাইন",
    },
    categoryValue: "acrylic-sign",
    description: {
      EN: "Acrylic signage concept",
      বাংলা: "অ্যাক্রিলিক সাইনেজ কনসেপ্ট",
    },
    image: "https://imglink.cc/cdn/2Utpe6v_fA.jpg",
    number: { EN: "03", বাংলা: "০৩" },
    href: "/projects/premium-acrylic-sign",
  },
  {
    id: 4,
    title: {
      EN: "Outdoor Business Sign",
      বাংলা: "আউটডোর বিজনেস সাইন",
    },
    categoryValue: "outdoor-sign",
    description: {
      EN: "Outdoor signage concept",
      বাংলা: "আউটডোর সাইনেজ কনসেপ্ট",
    },
    image: "https://imglink.cc/cdn/CRSfAv0mBE.jpg",
    number: { EN: "04", বাংলা: "০৪" },
    href: "/projects/outdoor-business-sign",
  },
  {
    id: 5,
    title: {
      EN: "Creative Print Graphics",
      বাংলা: "সৃজনশীল প্রিন্ট গ্রাফিক্স",
    },
    categoryValue: "digital-printing",
    description: {
      EN: "Digital print concept",
      বাংলা: "ডিজিটাল প্রিন্ট কনসেপ্ট",
    },
    image: "https://imglink.cc/cdn/5aNKZbEzBS.jpg",
    number: { EN: "05", বাংলা: "০৫" },
    href: "/projects/creative-print-graphics",
  },
  {
    id: 6,
    title: {
      EN: "Custom Signage Design",
      বাংলা: "কাস্টম সাইনেজ ডিজাইন",
    },
    categoryValue: "3d-sign",
    description: {
      EN: "Custom signage concept",
      বাংলা: "কাস্টম সাইনেজ কনসেপ্ট",
    },
    image: "https://imglink.cc/cdn/3hhbD97k4E.jpg",
    number: { EN: "06", বাংলা: "০৬" },
    href: "/projects/custom-signage-design",
  },
];

const content = {
  EN: {
    categoryEyebrow: "EXPLORE BY CATEGORY",
    categoryHeading: "Browse Our Work",
    categoryDescription:
      "Explore different types of signage projects and find inspiration for your next idea.",
    selectLabel: "SELECT A CATEGORY",
    bottomNote: "Choose a category to explore relevant projects.",
    galleryEyebrow: "THE COLLECTION",
    galleryHeading: "Selected Projects",
    showingPrefix: "Showing",
    singleProject: "project",
    multipleProjects: "projects",
    emptyTitle: "No Projects Found",
    emptyDescription:
      "There are no projects in this category yet.",
  },

  বাংলা: {
    categoryEyebrow: "ক্যাটাগরি অনুযায়ী দেখুন",
    categoryHeading: "আমাদের কাজগুলো ঘুরে দেখুন",
    categoryDescription:
      "বিভিন্ন ধরনের সাইনেজ প্রজেক্ট দেখুন এবং আপনার পরবর্তী কাজের জন্য অনুপ্রেরণা নিন।",
    selectLabel: "একটি ক্যাটাগরি বেছে নিন",
    bottomNote:
      "সংশ্লিষ্ট প্রজেক্টগুলো দেখতে আপনার পছন্দের ক্যাটাগরি নির্বাচন করুন।",
    galleryEyebrow: "আমাদের কাজের সংগ্রহ",
    galleryHeading: "নির্বাচিত প্রজেক্টসমূহ",
    showingPrefix: "দেখানো হচ্ছে",
    singleProject: "টি প্রজেক্ট",
    multipleProjects: "টি প্রজেক্ট",
    emptyTitle: "কোনো প্রজেক্ট পাওয়া যায়নি",
    emptyDescription:
      "এই ক্যাটাগরিতে এখনো কোনো প্রজেক্ট যুক্ত করা হয়নি।",
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0 },
};

function ProjectCardImage({ src, alt }) {
  const [imgSrc, setImgSrc] = useState(src);

  useEffect(() => {
    setImgSrc(src);
  }, [src]);

  return (
    <Image
      src={imgSrc}
      alt={alt}
      fill
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      onError={() => {
        if (imgSrc !== FALLBACK_IMAGE) {
          setImgSrc(FALLBACK_IMAGE);
        }
      }}
      className="object-cover transition-transform duration-700 group-hover:scale-105"
    />
  );
}

export default function ProjectGallery() {
  const [lang, setLang] = useState("EN");
  const [activeCategory, setActiveCategory] = useState("all");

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
  const currentCategoryNames = categoryNames[lang] || categoryNames.EN;

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter(
          (project) => project.categoryValue === activeCategory
        );

  const projectCountLabel =
    filteredProjects.length === 1
      ? t.singleProject
      : t.multipleProjects;

  const formattedCount =
    lang === "বাংলা"
      ? String(filteredProjects.length).replace(/[0-9]/g, (digit) =>
          "০১২৩৪৫৬৭৮৯"[Number(digit)]
        )
      : String(filteredProjects.length).padStart(2, "0");

  return (
    <section
      id="project-gallery"
      className="bg-[var(--background)] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Category Heading */}
        <motion.div
          key={`category-heading-${lang}`}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end"
        >
          <div>
            <span className="mb-4 inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[var(--brand)]">
              <Layers3 size={15} />
              {t.categoryEyebrow}
            </span>

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl">
              {t.categoryHeading}
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--muted)] sm:text-base">
              {t.categoryDescription}
            </p>
          </div>

          <span className="text-xs font-semibold tracking-[0.14em] text-[var(--muted)]">
            {t.selectLabel}
          </span>
        </motion.div>

        {/* Category Filters */}
        <div className="border-y border-[var(--border)] py-5">
          <div className="scrollbar-hide flex gap-3 overflow-x-auto pb-2">
            {categories.map((category, index) => {
              const isActive = activeCategory === category.value;

              return (
                <motion.button
                  key={category.value}
                  type="button"
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.06,
                  }}
                  onClick={() => setActiveCategory(category.value)}
                  aria-pressed={isActive}
                  className={`group flex shrink-0 items-center gap-3 rounded-full border px-5 py-3 text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? "border-[var(--brand)] bg-[var(--brand)] text-white shadow-lg shadow-[#E63946]/15"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--brand)] hover:text-[var(--foreground)]"
                  }`}
                >
                  <span
                    className={`text-[11px] font-bold ${
                      isActive
                        ? "text-white/80"
                        : "text-[var(--muted)]"
                    }`}
                  >
                    {lang === "বাংলা"
                      ? category.numberBN
                      : category.numberEN}
                  </span>

                  <span>
                    {currentCategoryNames[category.value]}
                  </span>

                  {isActive && (
                    <ArrowUpRight
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Selected Category Note */}
        <div className="mb-14 mt-5 flex items-center justify-between gap-4">
          <p className="text-xs leading-6 text-[var(--muted)] sm:text-sm">
            {t.bottomNote}
          </p>

          <span className="hidden items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1 text-xs font-semibold text-[var(--foreground)] sm:inline-flex">
            <span className="h-2 w-2 rounded-full bg-[var(--brand)]" />
            {currentCategoryNames[activeCategory]}
          </span>
        </div>

        {/* Gallery Heading */}
        <motion.div
          key={`gallery-heading-${lang}`}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <span className="text-xs font-bold tracking-[0.2em] text-[var(--brand)]">
              {t.galleryEyebrow}
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
              {t.galleryHeading}
            </h2>
          </div>

          <div className="hidden shrink-0 text-right lg:block">
            <p className="text-4xl font-extrabold text-[#E63946]">
              {formattedCount}
            </p>

            <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
              {t.showingPrefix} {projectCountLabel}
            </p>
          </div>
        </motion.div>

        {/* Project Grid */}
        <AnimatePresence mode="wait">
          {filteredProjects.length > 0 ? (
            <motion.div
              key={`${lang}-${activeCategory}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filteredProjects.map((project, index) => {
                const title = project.title[lang];
                const description = project.description[lang];
                const categoryName =
                  currentCategoryNames[project.categoryValue];

                return (
                  <motion.article
                    key={project.id}
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.07,
                    }}
                    className="group"
                  >
                    {/* Project Image */}
                    <Link
                      href={project.href}
                      aria-label={title}
                      className="relative block overflow-hidden rounded-2xl bg-[var(--surface)]"
                    >
                      <div className="relative aspect-[4/3]">
                        <ProjectCardImage
                          src={project.image}
                          alt={title}
                        />

                        <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/20" />

                        <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-black/20 px-3 py-1.5 text-[10px] font-bold tracking-widest text-white backdrop-blur-md">
                          {project.number[lang]}
                        </span>

                        <span className="absolute bottom-4 right-4 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full bg-white text-black opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                          <ArrowUpRight size={20} />
                        </span>
                      </div>
                    </Link>

                    {/* Project Details */}
                    <div className="pt-5">
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                        <span className="text-[11px] font-bold tracking-[0.12em] text-[var(--brand)]">
                          {categoryName}
                        </span>

                        <span className="text-[11px] text-[var(--muted)]">
                          {description}
                        </span>
                      </div>

                      <Link href={project.href}>
                        <h3 className="flex items-center justify-between gap-3 text-lg font-bold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)]">
                          <span>{title}</span>

                          <ArrowUpRight
                            size={18}
                            className="shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                          />
                        </h3>
                      </Link>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key={`empty-${lang}-${activeCategory}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface)] px-6 text-center"
            >
              <FolderOpen
                size={35}
                className="text-[var(--muted)]"
              />

              <h3 className="mt-5 text-xl font-bold text-[var(--foreground)]">
                {t.emptyTitle}
              </h3>

              <p className="mt-2 text-sm text-[var(--muted)]">
                {t.emptyDescription}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
