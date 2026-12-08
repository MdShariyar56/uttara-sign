
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  MessageCircleQuestion,
  ArrowUpRight,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "FREQUENTLY ASKED QUESTIONS",
    heading: "Everything You Need to Know About Printing.",
    description:
      "Find answers to common questions about digital printing, banners, materials, and project requirements.",
    categories: ["All Questions", "Printing", "Materials", "Orders"],
    questions: [
      {
        category: "Printing",
        question: "What types of digital printing services are available?",
        answer:
          "Digital printing can include banners, flex prints, posters, stickers, vinyl graphics, and other promotional print materials. Available options depend on the project's requirements.",
      },
      {
        category: "Printing",
        question: "Can I request custom banner sizes?",
        answer:
          "Custom dimensions can be discussed according to your display space and design requirements. Share the measurements when requesting a quotation.",
      },
      {
        category: "Printing",
        question: "Can I provide my own design?",
        answer:
          "You can share your existing artwork or design files for review. The file format, dimensions, and print suitability can be checked before production.",
      },
      {
        category: "Materials",
        question: "Which material is suitable for outdoor banners?",
        answer:
          "The appropriate material depends on the display location, expected exposure, size, and intended use. The material options can be discussed before confirming your order.",
      },
      {
        category: "Materials",
        question: "Do you offer different finishing options?",
        answer:
          "Finishing requirements such as trimming, eyelets, or other presentation details can be discussed based on the selected print material and project needs.",
      },
      {
        category: "Orders",
        question: "How can I get a printing quotation?",
        answer:
          "Submit your requirements through the Get a Quote page. Include the print type, dimensions, quantity, location, and any available design references.",
      },
      {
        category: "Orders",
        question: "How long does a printing project take?",
        answer:
          "The timeframe depends on the print size, quantity, design readiness, material availability, and finishing requirements. A suitable timeline can be discussed after reviewing your project.",
      },
      {
        category: "Orders",
        question: "Can I request delivery or installation?",
        answer:
          "Delivery or installation requirements can be discussed when requesting your quotation. Availability depends on the project location and service arrangements.",
      },
    ],
    empty: "No questions found in this category.",
    contactTitle: "Still Have Questions?",
    contactDescription:
      "Tell us what you need. We can discuss the right printing solution for your project.",
    contactButton: "Contact Our Team",
  },

  "বাংলা": {
    eyebrow: "সাধারণ জিজ্ঞাসা",
    heading: "প্রিন্টিং সম্পর্কে আপনার যা জানা প্রয়োজন।",
    description:
      "ডিজিটাল প্রিন্টিং, ব্যানার, ম্যাটেরিয়াল এবং প্রজেক্টের প্রয়োজনীয়তা সম্পর্কে সাধারণ কিছু প্রশ্নের উত্তর জেনে নিন।",
    categories: ["সব প্রশ্ন", "প্রিন্টিং", "ম্যাটেরিয়াল", "অর্ডার"],
    questions: [
      {
        category: "Printing",
        question: "কী ধরনের ডিজিটাল প্রিন্টিং সার্ভিস পাওয়া যায়?",
        answer:
          "ডিজিটাল প্রিন্টিংয়ের মধ্যে ব্যানার, ফ্লেক্স প্রিন্ট, পোস্টার, স্টিকার, ভিনাইল গ্রাফিক্স এবং বিভিন্ন প্রচারণামূলক প্রিন্ট ম্যাটেরিয়াল থাকতে পারে। প্রজেক্টের প্রয়োজন অনুযায়ী বিকল্প নির্ধারণ করা হয়।",
      },
      {
        category: "Printing",
        question: "নিজের পছন্দমতো ব্যানারের সাইজ করা যাবে?",
        answer:
          "আপনার ডিসপ্লের জায়গা ও ডিজাইনের প্রয়োজন অনুযায়ী কাস্টম সাইজ নিয়ে আলোচনা করা যাবে। কোটেশন নেওয়ার সময় মাপ জানিয়ে দিন।",
      },
      {
        category: "Printing",
        question: "আমি কি নিজের ডিজাইন দিতে পারব?",
        answer:
          "আপনার তৈরি করা আর্টওয়ার্ক বা ডিজাইন ফাইল রিভিউয়ের জন্য দিতে পারেন। প্রোডাকশনের আগে ফাইলের ফরম্যাট, মাপ এবং প্রিন্টের উপযোগিতা যাচাই করা যেতে পারে।",
      },
      {
        category: "Materials",
        question: "আউটডোর ব্যানারের জন্য কোন ম্যাটেরিয়াল উপযুক্ত?",
        answer:
          "উপযুক্ত ম্যাটেরিয়াল নির্ভর করে ব্যবহারের স্থান, আবহাওয়ার সংস্পর্শ, আকার এবং ব্যবহারের উদ্দেশ্যের ওপর। অর্ডার নিশ্চিত করার আগে ম্যাটেরিয়াল নিয়ে আলোচনা করা যাবে।",
      },
      {
        category: "Materials",
        question: "বিভিন্ন ধরনের ফিনিশিংয়ের ব্যবস্থা আছে কি?",
        answer:
          "নির্বাচিত প্রিন্ট ম্যাটেরিয়াল ও প্রজেক্টের প্রয়োজন অনুযায়ী ট্রিমিং, আইলেট বা অন্যান্য ফিনিশিংয়ের বিষয় নিয়ে আলোচনা করা যাবে।",
      },
      {
        category: "Orders",
        question: "প্রিন্টিংয়ের কোটেশন কীভাবে পাব?",
        answer:
          "Get a Quote পেজের মাধ্যমে আপনার প্রয়োজনীয় তথ্য পাঠাতে পারেন। প্রিন্টের ধরন, মাপ, পরিমাণ, লোকেশন এবং ডিজাইনের রেফারেন্স থাকলে যুক্ত করুন।",
      },
      {
        category: "Orders",
        question: "একটি প্রিন্টিং প্রজেক্ট সম্পন্ন হতে কত সময় লাগে?",
        answer:
          "সময় নির্ভর করে প্রিন্টের আকার, পরিমাণ, ডিজাইন প্রস্তুতি, ম্যাটেরিয়ালের প্রাপ্যতা এবং ফিনিশিংয়ের ওপর। প্রজেক্ট পর্যালোচনার পর সম্ভাব্য সময় নিয়ে আলোচনা করা যাবে।",
      },
      {
        category: "Orders",
        question: "ডেলিভারি বা ইনস্টলেশনের ব্যবস্থা করা যাবে?",
        answer:
          "কোটেশন নেওয়ার সময় ডেলিভারি বা ইনস্টলেশনের প্রয়োজনীয়তা নিয়ে আলোচনা করা যাবে। এটি প্রজেক্টের লোকেশন ও সার্ভিসের ব্যবস্থার ওপর নির্ভর করবে।",
      },
    ],
    empty: "এই ক্যাটাগরিতে কোনো প্রশ্ন পাওয়া যায়নি।",
    contactTitle: "আপনার কি আরও কিছু জানার আছে?",
    contactDescription:
      "আপনার প্রয়োজন আমাদের জানান। আপনার প্রজেক্টের উপযুক্ত প্রিন্টিং সলিউশন নিয়ে আলোচনা করা যাবে।",
    contactButton: "আমাদের সঙ্গে যোগাযোগ করুন",
  },
};

const categoryValues = ["All", "Printing", "Materials", "Orders"];

export default function DigitalPrintingBannersFAQ() {
  const [language, setLanguage] = useState("EN");
  const [activeCategory, setActiveCategory] = useState("All");
  const [openIndex, setOpenIndex] = useState(0);

  useEffect(() => {
    const updateLanguage = () => {
      const savedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      setLanguage(savedLanguage === "বাংলা" ? "বাংলা" : "EN");
    };

    updateLanguage();

    window.addEventListener("uttara-language-change", updateLanguage);
    window.addEventListener("storage", updateLanguage);

    return () => {
      window.removeEventListener("uttara-language-change", updateLanguage);
      window.removeEventListener("storage", updateLanguage);
    };
  }, []);

  const t = content[language];

  const filteredQuestions =
    activeCategory === "All"
      ? t.questions
      : t.questions.filter(
          (item) => item.category === activeCategory
        );

  useEffect(() => {
    setOpenIndex(filteredQuestions.length > 0 ? 0 : -1);
  }, [activeCategory, language]);

  return (
    <section className="relative overflow-hidden bg-[var(--background)] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-[2px] w-8 bg-[var(--brand)]" />
            <span className="text-[10px] font-bold tracking-[0.2em] text-[var(--brand)] sm:text-[11px]">
              {t.eyebrow}
            </span>
            <span className="h-[2px] w-8 bg-[var(--brand)]" />
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            {t.heading}
          </h2>

          <p className="mt-5 text-sm leading-7 text-[var(--muted)] sm:text-[15px]">
            {t.description}
          </p>
        </motion.div>

        {/* Category Filters */}
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {categoryValues.map((category, index) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full border px-5 py-2.5 text-xs font-semibold transition-all duration-300 ${
                  isActive
                    ? "border-[var(--brand)] bg-[var(--brand)] text-white"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--brand)] hover:text-[var(--brand)]"
                }`}
              >
                {t.categories[index]}
              </button>
            );
          })}
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          <AnimatePresence mode="wait">
            {filteredQuestions.length > 0 ? (
              filteredQuestions.map((item, index) => {
                const isOpen = openIndex === index;

                return (
                  <motion.div
                    key={`${activeCategory}-${item.question}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, delay: index * 0.025 }}
                    className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                      isOpen
                        ? "border-[var(--brand)]/40 bg-[var(--surface)]"
                        : "border-[var(--border)] bg-[var(--background)] hover:border-[var(--brand)]/30"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-5 p-5 text-left sm:p-6"
                    >
                      <span className="flex items-start gap-4">
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--brand)]/10 text-[var(--brand)]">
                          <MessageCircleQuestion size={17} />
                        </span>

                        <span className="text-sm font-semibold leading-6 text-[var(--foreground)] sm:text-base">
                          {item.question}
                        </span>
                      </span>

                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                          isOpen
                            ? "rotate-180 bg-[var(--brand)] text-white"
                            : "bg-[var(--surface)] text-[var(--muted)]"
                        }`}
                      >
                        <ChevronDown size={17} />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-[var(--border)] px-5 pb-6 pt-4 pl-[4.25rem] sm:px-6 sm:pl-[4.5rem]">
                            <p className="text-xs leading-7 text-[var(--muted)] sm:text-sm">
                              {item.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })
            ) : (
              <p className="py-10 text-center text-sm text-[var(--muted)]">
                {t.empty}
              </p>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mt-12 flex flex-col gap-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
        >
          <div>
            <h3 className="text-lg font-bold text-[var(--foreground)] sm:text-xl">
              {t.contactTitle}
            </h3>

            <p className="mt-2 max-w-xl text-xs leading-6 text-[var(--muted)] sm:text-sm">
              {t.contactDescription}
            </p>
          </div>

          <a
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-6 py-3 text-xs font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:text-sm"
          >
            {t.contactButton}
            <ArrowUpRight size={17} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
