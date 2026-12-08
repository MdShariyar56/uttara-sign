
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Images,
  X,
  Maximize2,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";
const FALLBACK_IMAGE = "/images/services/services-hero.jpg";

const content = {
  EN: {
    eyebrow: "VISUAL SHOWCASE",
    heading: "Explore The Details",
    description:
      "Take a closer look at the visual direction, design elements and creative details of this project.",
    gallery: "PROJECT GALLERY",
    preview: "Click an image to explore it.",
    close: "Close preview",
    previous: "Previous image",
    next: "Next image",
    image: "Image",
    of: "of",
  },
  বাংলা: {
    eyebrow: "ভিজ্যুয়াল প্রদর্শনী",
    heading: "ডিজাইনের বিস্তারিত দেখুন",
    description:
      "এই প্রজেক্টের ভিজ্যুয়াল ডিজাইন, বিভিন্ন উপাদান এবং সৃজনশীল দিকগুলো আরও কাছ থেকে দেখুন।",
    gallery: "প্রজেক্ট গ্যালারি",
    preview: "বড় করে দেখতে ছবিতে ক্লিক করুন।",
    close: "প্রিভিউ বন্ধ করুন",
    previous: "আগের ছবি",
    next: "পরের ছবি",
    image: "ছবি",
    of: "এর মধ্যে",
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0 },
};

export default function ProjectGallery({ project }) {
  const [lang, setLang] = useState("EN");
  const [activeImage, setActiveImage] = useState(null);
  const [imageErrors, setImageErrors] = useState({});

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

  // Demo gallery images.
  // Replace these with actual project images when available.
  const galleryImages = [
    project?.image,
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85",
  ]
    .filter(Boolean)
    .map((src, index) => ({
      id: index + 1,
      src,
    }));

  const getImageSrc = (image) => {
    return imageErrors[image.id]
      ? FALLBACK_IMAGE
      : image.src;
  };

  const openImage = (index) => {
    setActiveImage(index);
  };

  const closeImage = () => {
    setActiveImage(null);
  };

  const showPrevious = () => {
    setActiveImage((current) =>
      current === 0 ? galleryImages.length - 1 : current - 1
    );
  };

  const showNext = () => {
    setActiveImage((current) =>
      current === galleryImages.length - 1 ? 0 : current + 1
    );
  };

  useEffect(() => {
    if (activeImage === null) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeImage();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeImage]);

  const formattedIndex = (index) =>
    lang === "বাংলা"
      ? String(index).replace(/[0-9]/g, (digit) =>
          "০১২৩৪৫৬৭৮৯"[Number(digit)]
        )
      : String(index).padStart(2, "0");

  return (
    <section className="bg-[var(--background)] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
        >
          <div>
            <span className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-[var(--brand)] sm:text-xs">
              <Images size={15} />
              {t.eyebrow}
            </span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
              {t.heading}
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--muted)] sm:text-[15px]">
              {t.description}
            </p>
          </div>

          <p className="text-xs font-medium text-[var(--muted)]">
            {t.preview}
          </p>
        </motion.div>

        {/* Gallery */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((image, index) => (
            <motion.button
              key={image.id}
              type="button"
              onClick={() => openImage(index)}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              aria-label={`${t.image} ${index + 1}`}
              className={`group relative block w-full overflow-hidden rounded-2xl bg-[var(--surface)] text-left ${
                index === 0
                  ? "sm:col-span-2 sm:row-span-2"
                  : ""
              }`}
            >
              <div
                className={`relative ${
                  index === 0
                    ? "aspect-[4/3] sm:aspect-[4/3]"
                    : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={getImageSrc(image)}
                  alt={`${project?.title?.[lang] || "Project"} - ${t.image} ${index + 1}`}
                  fill
                  sizes={
                    index === 0
                      ? "(max-width: 640px) 100vw, 66vw"
                      : "(max-width: 640px) 100vw, 33vw"
                  }
                  onError={() => {
                    setImageErrors((prev) => ({
                      ...prev,
                      [image.id]: true,
                    }));
                  }}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 sm:p-6">
                  <div>
                    <span className="text-[10px] font-bold tracking-widest text-white/70">
                      {t.gallery}
                    </span>

                    <p className="mt-1 text-sm font-bold text-white">
                      {t.image} {formattedIndex(index + 1)}
                    </p>
                  </div>

                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black opacity-0 transition-all duration-300 group-hover:opacity-100">
                    <Maximize2 size={17} />
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Image Preview Modal */}
        <AnimatePresence>
          {activeImage !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 sm:p-8"
              onClick={closeImage}
            >
              {/* Close */}
              <button
                type="button"
                onClick={closeImage}
                aria-label={t.close}
                className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <X size={21} />
              </button>

              {/* Previous */}
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  showPrevious();
                }}
                aria-label={t.previous}
                className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-8 sm:h-12 sm:w-12"
              >
                <ArrowLeft size={20} />
              </button>

              {/* Image */}
              <motion.div
                key={activeImage}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                onClick={(event) => event.stopPropagation()}
                className="relative h-[70vh] w-full max-w-5xl"
              >
                <Image
                  src={getImageSrc(galleryImages[activeImage])}
                  alt={`${project?.title?.[lang] || "Project"} - ${t.image}`}
                  fill
                  sizes="100vw"
                  onError={() => {
                    const current = galleryImages[activeImage];

                    setImageErrors((prev) => ({
                      ...prev,
                      [current.id]: true,
                    }));
                  }}
                  className="object-contain"
                />
              </motion.div>

              {/* Next */}
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  showNext();
                }}
                aria-label={t.next}
                className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-8 sm:h-12 sm:w-12"
              >
                <ArrowRight size={20} />
              </button>

              {/* Image Counter */}
              <div className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-semibold text-white backdrop-blur-md">
                {t.image} {formattedIndex(activeImage + 1)} {t.of}{" "}
                {formattedIndex(galleryImages.length)}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
