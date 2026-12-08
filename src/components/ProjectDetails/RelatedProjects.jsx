
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Sparkles,
  MoveRight,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";
const FALLBACK_IMAGE = "/images/services/services-hero.jpg";

const content = {
  EN: {
    eyebrow: "KEEP EXPLORING",
    heading: "More Projects to Discover",
    description:
      "Explore more of our signage concepts and creative work.",
    viewProject: "Explore Project",
    allProjects: "View All Projects",
    category: "PROJECT",
  },
  বাংলা: {
    eyebrow: "আরও কাজ দেখুন",
    heading: "আরও কিছু প্রজেক্ট",
    description:
      "আমাদের আরও সাইনেজ কনসেপ্ট এবং সৃজনশীল কাজগুলো ঘুরে দেখুন।",
    viewProject: "প্রজেক্ট দেখুন",
    allProjects: "সব প্রজেক্ট দেখুন",
    category: "প্রজেক্ট",
  },
};

const projects = [
  {
    slug: "modern-3d-channel-letter",
    title: {
      EN: "Modern 3D Channel Letter",
      বাংলা: "আধুনিক থ্রিডি চ্যানেল লেটার",
    },
    category: {
      EN: "3D & Channel Letter",
      বাংলা: "থ্রিডি ও চ্যানেল লেটার",
    },
    image: "https://imglink.cc/cdn/Bya9fUH0Wq.jpg",
  },
  {
    slug: "illuminated-brand-sign",
    title: {
      EN: "Illuminated Brand Sign",
      বাংলা: "আলোকিত ব্র্যান্ড সাইন",
    },
    category: {
      EN: "LED & Illuminated",
      বাংলা: "এলইডি ও আলোকিত সাইন",
    },
    image: "https://imglink.cc/cdn/aAB2qKentF.jpg",
  },
  {
    slug: "premium-acrylic-sign",
    title: {
      EN: "Premium Acrylic Sign",
      বাংলা: "প্রিমিয়াম অ্যাক্রিলিক সাইন",
    },
    category: {
      EN: "Acrylic & Glass",
      বাংলা: "অ্যাক্রিলিক ও গ্লাস",
    },
    image: "https://imglink.cc/cdn/2Utpe6v_fA.jpg",
  },
  {
    slug: "outdoor-business-sign",
    title: {
      EN: "Outdoor Business Sign",
      বাংলা: "আউটডোর বিজনেস সাইন",
    },
    category: {
      EN: "Outdoor Signage",
      বাংলা: "আউটডোর সাইনেজ",
    },
    image: "https://imglink.cc/cdn/CRSfAv0mBE.jpg",
  },
  {
    slug: "creative-print-graphics",
    title: {
      EN: "Creative Print Graphics",
      বাংলা: "সৃজনশীল প্রিন্ট গ্রাফিক্স",
    },
    category: {
      EN: "Digital Printing",
      বাংলা: "ডিজিটাল প্রিন্টিং",
    },
    image: "https://imglink.cc/cdn/5aNKZbEzBS.jpg",
  },
  {
    slug: "custom-signage-design",
    title: {
      EN: "Custom Signage Design",
      বাংলা: "কাস্টম সাইনেজ ডিজাইন",
    },
    category: {
      EN: "3D & Channel Letter",
      বাংলা: "থ্রিডি ও চ্যানেল লেটার",
    },
    image: "https://imglink.cc/cdn/3hhbD97k4E.jpg",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0 },
};

function RelatedProjectImage({ src, alt }) {
  const [imageSrc, setImageSrc] = useState(src);

  useEffect(() => {
    setImageSrc(src);
  }, [src]);

  return (
    <Image
      src={imageSrc}
      alt={alt}
      fill
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      onError={() => {
        if (imageSrc !== FALLBACK_IMAGE) {
          setImageSrc(FALLBACK_IMAGE);
        }
      }}
      className="object-cover transition-transform duration-700 group-hover:scale-105"
    />
  );
}

export default function RelatedProjects({ currentSlug }) {
  const [lang, setLang] = useState("EN");

  useEffect(() => {
    const updateLanguage = () => {
      const savedLanguage = localStorage.getItem(
        LANGUAGE_STORAGE_KEY
      );

      setLang(savedLanguage === "বাংলা" ? "বাংলা" : "EN");
    };

    updateLanguage();

    window.addEventListener(
      "uttara-language-change",
      updateLanguage
    );

    window.addEventListener("storage", updateLanguage);

    return () => {
      window.removeEventListener(
        "uttara-language-change",
        updateLanguage
      );

      window.removeEventListener("storage", updateLanguage);
    };
  }, []);

  const t = content[lang];

  const relatedProjects = projects
    .filter((project) => project.slug !== currentSlug)
    .slice(0, 3);

  return (
    <section className="bg-[var(--background)] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mb-11 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
        >
          <div>
            <span className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-[var(--brand)] sm:text-xs">
              <Sparkles size={15} />
              {t.eyebrow}
            </span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
              {t.heading}
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--muted)] sm:text-[15px]">
              {t.description}
            </p>
          </div>

          <Link
            href="/projects"
            className="group inline-flex w-fit items-center gap-2 text-sm font-bold text-[var(--foreground)] transition-colors hover:text-[var(--brand)]"
          >
            {t.allProjects}
            <MoveRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </motion.div>

        {/* Project Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {relatedProjects.map((project, index) => (
            <motion.article
              key={project.slug}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              className="group"
            >
              <Link
                href={`/projects/${project.slug}`}
                className="block"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[var(--surface)]">
                  <RelatedProjectImage
                    src={project.image}
                    alt={project.title[lang]}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

                  <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-black/20 px-3 py-1.5 text-[10px] font-bold tracking-widest text-white backdrop-blur-md">
                    {t.category}
                  </span>

                  <span className="absolute bottom-4 right-4 flex h-11 w-11 translate-y-3 items-center justify-center rounded-full bg-white text-black opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight size={20} />
                  </span>
                </div>

                <div className="flex items-start justify-between gap-4 pt-5">
                  <div>
                    <p className="mb-2 text-[11px] font-bold tracking-wide text-[var(--brand)]">
                      {project.category[lang]}
                    </p>

                    <h3 className="text-lg font-bold text-[var(--foreground)] transition-colors group-hover:text-[var(--brand)]">
                      {project.title[lang]}
                    </h3>
                  </div>

                  <ArrowUpRight
                    size={19}
                    className="mt-1 shrink-0 text-[var(--muted)] transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--brand)]"
                  />
                </div>

                <p className="mt-2 text-xs font-semibold text-[var(--muted)] transition-colors group-hover:text-[var(--brand)]">
                  {t.viewProject}
                </p>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
