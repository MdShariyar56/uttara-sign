"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, FolderOpen } from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";
const FALLBACK_IMAGE = "/images/services/services-hero.jpg";

const content = {
  EN: {
    eyebrow: "THE COLLECTION",
    heading: "Selected Projects",
    showingPrefix: "Showing",
    singleProject: "project",
    multipleProjects: "projects",
    emptyTitle: "No Projects Found",
    emptyDescription: "There are no projects in this category yet.",
    projects: [
      {
        id: 1,
        title: "Modern 3D Channel Letter",
        category: "3D & Channel Letter",
        categoryValue: "3d-sign",
        image: "/images/projects/project-01.jpg",
        number: "01",
        description: "Dimensional signage concept",
        href: "/projects/modern-3d-channel-letter",
      },
      {
        id: 2,
        title: "Illuminated Brand Sign",
        category: "LED & Illuminated",
        categoryValue: "led-sign",
        image: "/images/projects/project-02.jpg",
        number: "02",
        description: "LED signage concept",
        href: "/projects/illuminated-brand-sign",
      },
      {
        id: 3,
        title: "Premium Acrylic Sign",
        category: "Acrylic & Glass",
        categoryValue: "acrylic-sign",
        image: "/images/projects/project-03.jpg",
        number: "03",
        description: "Acrylic signage concept",
        href: "/projects/premium-acrylic-sign",
      },
      {
        id: 4,
        title: "Outdoor Business Sign",
        category: "Outdoor Signage",
        categoryValue: "outdoor-sign",
        image: "/images/projects/project-04.jpg",
        number: "04",
        description: "Outdoor signage concept",
        href: "/projects/outdoor-business-sign",
      },
      {
        id: 5,
        title: "Creative Print Graphics",
        category: "Digital Printing",
        categoryValue: "digital-printing",
        image: "/images/projects/project-05.jpg",
        number: "05",
        description: "Digital print concept",
        href: "/projects/creative-print-graphics",
      },
      {
        id: 6,
        title: "Custom Signage Design",
        category: "3D & Channel Letter",
        categoryValue: "3d-sign",
        image: "/images/projects/project-06.jpg",
        number: "06",
        description: "Custom signage concept",
        href: "/projects/custom-signage-design",
      },
    ],
  },
  বাংলা: {
    eyebrow: "আমাদের কালেকশন",
    heading: "নির্বাচিত প্রজেক্টসমূহ",
    showingPrefix: "দেখানো হচ্ছে",
    singleProject: "টি প্রজেক্ট",
    multipleProjects: "টি প্রজেক্ট",
    emptyTitle: "কোনো প্রজেক্ট পাওয়া যায়নি",
    emptyDescription: "এই ক্যাটাগরিতে এখনো কোনো প্রজেক্ট যুক্ত করা হয়নি।",
    projects: [
      {
        id: 1,
        title: "আধুনিক থ্রিডি চ্যানেল লেটার",
        category: "থ্রিডি ও চ্যানেল লেটার",
        categoryValue: "3d-sign",
        image: "/images/projects/project-01.jpg",
        number: "০১",
        description: "ডাইমেনশনাল সাইনেজ কনসেপ্ট",
        href: "/projects/modern-3d-channel-letter",
      },
      {
        id: 2,
        title: "আলোকিত ব্র্যান্ড সাইন",
        category: "এলইডি ও আলোকিত",
        categoryValue: "led-sign",
        image: "/images/projects/project-02.jpg",
        number: "০২",
        description: "এলইডি সাইনেজ কনসেপ্ট",
        href: "/projects/illuminated-brand-sign",
      },
      {
        id: 3,
        title: "প্রিমিয়াম অ্যাক্রিলিক সাইন",
        category: "অ্যাক্রিলিক ও গ্লাস",
        categoryValue: "acrylic-sign",
        image: "/images/projects/project-03.jpg",
        number: "০৩",
        description: "অ্যাক্রিলিক সাইনেজ কনসেপ্ট",
        href: "/projects/premium-acrylic-sign",
      },
      {
        id: 4,
        title: "আউটডোর বিজনেস সাইন",
        category: "আউটডোর সাইনেজ",
        categoryValue: "outdoor-sign",
        image: "/images/projects/project-04.jpg",
        number: "০৪",
        description: "আউটডোর সাইনেজ কনসেপ্ট",
        href: "/projects/outdoor-business-sign",
      },
      {
        id: 5,
        title: "সৃজনশীল প্রিন্ট গ্রাফিক্স",
        category: "ডিজিটাল প্রিন্টিং",
        categoryValue: "digital-printing",
        image: "/images/projects/project-05.jpg",
        number: "০৫",
        description: "ডিজিটাল প্রিন্ট কনসেপ্ট",
        href: "/projects/creative-print-graphics",
      },
      {
        id: 6,
        title: "কাস্টম সাইনেজ ডিজাইন",
        category: "থ্রিডি ও চ্যানেল লেটার",
        categoryValue: "3d-sign",
        image: "/images/projects/project-06.jpg",
        number: "০৬",
        description: "কাস্টম সাইনেজ কনসেপ্ট",
        href: "/projects/custom-signage-design",
      },
    ],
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

export default function ProjectGallery({ activeCategory = "all" }) {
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

  const filteredProjects =
    activeCategory === "all"
      ? t.projects
      : t.projects.filter(
          (project) => project.categoryValue === activeCategory
        );

  const projectCountLabel =
    filteredProjects.length === 1 ? t.singleProject : t.multipleProjects;

  return (
    <section
      id="project-gallery"
      className="bg-[var(--background)] pb-20 sm:pb-24 lg:pb-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Gallery Heading */}
        <motion.div
          key={`header-${lang}`}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <span className="text-xs font-bold tracking-[0.2em] text-[var(--brand)]">
              {t.eyebrow}
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
              {t.heading}
            </h2>
          </div>

          <p className="text-sm text-[var(--muted)]">
            {t.showingPrefix}{" "}
            <span className="font-bold text-[var(--foreground)]">
              {filteredProjects.length}
            </span>{" "}
            {projectCountLabel}
          </p>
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
              {filteredProjects.map((project, index) => (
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
                  {/* Image */}
                  <Link
                    href={project.href}
                    className="relative block overflow-hidden rounded-2xl bg-[var(--surface)]"
                  >
                    <div className="relative aspect-[4/3]">
                      <ProjectCardImage
                        src={project.image}
                        alt={project.title}
                      />

                      <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/20" />

                      <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-black/20 px-3 py-1.5 text-[10px] font-bold tracking-widest text-white backdrop-blur-md">
                        {project.number}
                      </span>

                      <span className="absolute bottom-4 right-4 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full bg-white text-black opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        <ArrowUpRight size={20} />
                      </span>
                    </div>
                  </Link>

                  {/* Project Details */}
                  <div className="pt-5">
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <span className="text-[11px] font-bold tracking-[0.12em] text-[var(--brand)]">
                        {project.category}
                      </span>

                      <span className="text-[11px] text-[var(--muted)]">
                        {project.description}
                      </span>
                    </div>

                    <Link href={project.href}>
                      <h3 className="flex items-center justify-between gap-3 text-lg font-bold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)]">
                        <span>{project.title}</span>
                        <ArrowUpRight
                          size={18}
                          className="shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                        />
                      </h3>
                    </Link>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key={`empty-${lang}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface)] px-6 text-center"
            >
              <FolderOpen size={35} className="text-[var(--muted)]" />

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