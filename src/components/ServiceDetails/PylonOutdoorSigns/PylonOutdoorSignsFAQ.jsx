
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  HelpCircle,
  ArrowUpRight,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "GOT QUESTIONS?",
    heading: "Frequently Asked Questions.",
    description:
      "Find helpful answers to common questions about pylon and outdoor signage.",
    categories: ["All Questions", "Design & Types", "Materials", "Installation"],
    faqs: [
      {
        category: "Design & Types",
        question: "What is a pylon sign?",
        answer:
          "A pylon sign is a freestanding outdoor sign, often supported by a dedicated structure. It is commonly used to display business names, brand identities, or location information where visibility from a distance is important.",
      },
      {
        category: "Design & Types",
        question: "What is the difference between a pylon sign and a monument sign?",
        answer:
          "Pylon signs are generally designed with a taller supporting structure, while monument signs are usually lower and closer to ground level. The appropriate option depends on the location, available space, visibility requirements, and design.",
      },
      {
        category: "Design & Types",
        question: "Can outdoor signs be customized?",
        answer:
          "Outdoor signage can be planned around different dimensions, shapes, colors, branding elements, and lighting preferences. The final design depends on the site conditions and project requirements.",
      },
      {
        category: "Materials",
        question: "What materials are used for outdoor signs?",
        answer:
          "Possible materials include ACP panels, metal structures, acrylic components, and suitable lighting elements. Material selection depends on the design, environment, structural needs, and project budget.",
      },
      {
        category: "Materials",
        question: "Can outdoor signs include LED lighting?",
        answer:
          "Yes, LED lighting can be incorporated into suitable outdoor sign designs. The lighting arrangement depends on the sign type, intended appearance, electrical requirements, and installation conditions.",
      },
      {
        category: "Installation",
        question: "How is an outdoor sign installed?",
        answer:
          "Installation planning may involve site assessment, structural considerations, suitable foundations or supports, and electrical arrangements where lighting is included. The exact method depends on the sign design and location.",
      },
      {
        category: "Installation",
        question: "How long does it take to complete an outdoor sign?",
        answer:
          "The timeline depends on the sign dimensions, design approval, material availability, fabrication requirements, and site conditions. A project-specific estimate should be discussed before work begins.",
      },
      {
        category: "Installation",
        question: "Can I request a quotation for a custom outdoor sign?",
        answer:
          "Yes. You can share your location, preferred sign type, approximate dimensions, design references, and project requirements through the quotation form to discuss your project.",
      },
    ],
    bottomTitle: "Still Have Questions?",
    bottomDescription:
      "Tell us what kind of outdoor signage you have in mind. We can discuss the requirements and possible design direction.",
    cta: "Ask About Your Project",
  },

  "বাংলা": {
    eyebrow: "আপনার মনে কি প্রশ্ন আছে?",
    heading: "সাধারণ জিজ্ঞাসা ও উত্তর।",
    description:
      "পাইলন ও আউটডোর সাইনেজ সম্পর্কে সাধারণ কিছু প্রশ্নের উত্তর এখানে খুঁজে পাবেন।",
    categories: ["সব প্রশ্ন", "ডিজাইন ও ধরন", "ম্যাটেরিয়াল", "ইনস্টলেশন"],
    faqs: [
      {
        category: "Design & Types",
        question: "পাইলন সাইন কী?",
        answer:
          "পাইলন সাইন হলো একটি স্বতন্ত্র আউটডোর সাইন, যা সাধারণত নির্দিষ্ট কাঠামোর ওপর স্থাপন করা হয়। দূর থেকে প্রতিষ্ঠানের নাম, ব্র্যান্ড পরিচিতি বা লোকেশনের তথ্য দেখানোর জন্য এটি ব্যবহার করা হয়।",
      },
      {
        category: "Design & Types",
        question: "পাইলন সাইন ও মনুমেন্ট সাইনের মধ্যে পার্থক্য কী?",
        answer:
          "পাইলন সাইন সাধারণত তুলনামূলক উঁচু কাঠামোর হয়। অন্যদিকে মনুমেন্ট সাইন সাধারণত নিচু এবং মাটির কাছাকাছি স্থাপন করা হয়। কোনটি উপযুক্ত হবে তা লোকেশন, জায়গা, দৃশ্যমানতা ও ডিজাইনের ওপর নির্ভর করে।",
      },
      {
        category: "Design & Types",
        question: "আউটডোর সাইন কি কাস্টমাইজ করা যায়?",
        answer:
          "হ্যাঁ, আউটডোর সাইন বিভিন্ন মাপ, আকৃতি, রং, ব্র্যান্ডিং উপাদান এবং লাইটিং পছন্দ অনুযায়ী পরিকল্পনা করা যায়। চূড়ান্ত ডিজাইন নির্ভর করে সাইটের অবস্থা ও প্রজেক্টের প্রয়োজনীয়তার ওপর।",
      },
      {
        category: "Materials",
        question: "আউটডোর সাইনে কী কী ম্যাটেরিয়াল ব্যবহার করা হয়?",
        answer:
          "সম্ভাব্য ম্যাটেরিয়ালের মধ্যে রয়েছে ACP প্যানেল, মেটাল স্ট্রাকচার, অ্যাক্রিলিক কম্পোনেন্ট এবং উপযুক্ত লাইটিং উপাদান। ডিজাইন, পরিবেশ, কাঠামোগত চাহিদা ও বাজেট অনুযায়ী ম্যাটেরিয়াল নির্বাচন করা হয়।",
      },
      {
        category: "Materials",
        question: "আউটডোর সাইনে কি LED লাইট ব্যবহার করা যায়?",
        answer:
          "হ্যাঁ, উপযুক্ত আউটডোর সাইন ডিজাইনে LED লাইট যুক্ত করা যায়। সাইনের ধরন, কাঙ্ক্ষিত লুক, ইলেকট্রিক্যাল চাহিদা এবং ইনস্টলেশনের পরিবেশ অনুযায়ী লাইটিং পরিকল্পনা করা হয়।",
      },
      {
        category: "Installation",
        question: "আউটডোর সাইন কীভাবে ইনস্টল করা হয়?",
        answer:
          "ইনস্টলেশনের পরিকল্পনায় সাইট পরিদর্শন, কাঠামোগত বিষয়, উপযুক্ত ভিত্তি বা সাপোর্ট এবং লাইটিং থাকলে ইলেকট্রিক্যাল ব্যবস্থা বিবেচনা করা হয়। সাইনের ডিজাইন ও লোকেশন অনুযায়ী পদ্ধতি নির্ধারণ করা হয়।",
      },
      {
        category: "Installation",
        question: "একটি আউটডোর সাইন তৈরি করতে কত সময় লাগে?",
        answer:
          "সময় নির্ভর করে সাইনের মাপ, ডিজাইন অনুমোদন, ম্যাটেরিয়ালের প্রাপ্যতা, তৈরির জটিলতা এবং সাইটের অবস্থার ওপর। কাজ শুরুর আগে প্রজেক্ট অনুযায়ী সম্ভাব্য সময় জেনে নেওয়া উচিত।",
      },
      {
        category: "Installation",
        question: "কাস্টম আউটডোর সাইনের জন্য কি কোটেশন নেওয়া যাবে?",
        answer:
          "হ্যাঁ। কোটেশন ফর্মের মাধ্যমে আপনার লোকেশন, পছন্দের সাইনের ধরন, আনুমানিক মাপ, ডিজাইনের রেফারেন্স এবং প্রজেক্টের প্রয়োজনীয়তা জানিয়ে আলোচনা করতে পারেন।",
      },
    ],
    bottomTitle: "এখনো কি কিছু জানার আছে?",
    bottomDescription:
      "আপনি কী ধরনের আউটডোর সাইনেজ তৈরি করতে চান তা জানান। প্রয়োজনীয়তা ও সম্ভাব্য ডিজাইন নিয়ে আলোচনা করা যাবে।",
    cta: "আপনার প্রজেক্ট নিয়ে প্রশ্ন করুন",
  },
};

export default function PylonOutdoorSignsFAQ() {
  const [language, setLanguage] = useState("EN");
  const [activeCategory, setActiveCategory] = useState("All Questions");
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

  const categoryValues = [
    "All Questions",
    "Design & Types",
    "Materials",
    "Installation",
  ];

  const filteredFAQs =
    activeCategory === "All Questions"
      ? t.faqs
      : t.faqs.filter((faq) => faq.category === activeCategory);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setOpenIndex(0);
  };

  return (
    <section className="relative overflow-hidden bg-[var(--background)] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:sticky lg:top-28 lg:h-fit"
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[var(--brand)]" />
              <span className="text-[10px] font-bold tracking-[0.2em] text-[var(--brand)] sm:text-[11px]">
                {t.eyebrow}
              </span>
            </div>

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
              {t.heading}
            </h2>

            <p className="mt-5 max-w-md text-sm leading-7 text-[var(--muted)] sm:text-[15px]">
              {t.description}
            </p>

            <div className="mt-9 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--surface)] text-[var(--brand)]">
              <HelpCircle size={28} strokeWidth={1.5} />
            </div>

            {/* Categories */}
            <div className="mt-9">
              <p className="mb-4 text-[10px] font-bold tracking-[0.15em] text-[var(--muted)]">
                {language === "EN" ? "BROWSE BY TOPIC" : "বিষয় অনুযায়ী দেখুন"}
              </p>

              <div className="flex flex-wrap gap-2">
                {categoryValues.map((category, index) => (
                  <button
                    key={category}
                    onClick={() => handleCategoryChange(category)}
                    className={`rounded-full border px-4 py-2.5 text-xs font-semibold transition-all duration-300 ${
                      activeCategory === category
                        ? "border-[var(--brand)] bg-[var(--brand)] text-white"
                        : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--brand)] hover:text-[var(--brand)]"
                    }`}
                  >
                    {t.categories[index]}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* FAQ Accordion */}
          <div className="space-y-3">
            {filteredFAQs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <motion.div
                  key={`${activeCategory}-${faq.question}`}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: index * 0.04 }}
                  className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? "border-[var(--brand)]/40 bg-[var(--surface)] shadow-lg shadow-black/[0.03]"
                      : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--brand)]/30"
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-7 sm:py-6"
                  >
                    <span className="text-sm font-bold leading-6 text-[var(--foreground)] sm:text-base">
                      {faq.question}
                    </span>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen
                          ? "rotate-180 bg-[var(--brand)] text-white"
                          : "bg-[var(--background)] text-[var(--muted)]"
                      }`}
                    >
                      <ChevronDown size={18} />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-6 sm:px-7">
                          <div className="mb-4 h-px bg-[var(--border)]" />

                          <p className="text-xs leading-7 text-[var(--muted)] sm:text-sm">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 flex flex-col gap-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
        >
          <div className="max-w-xl">
            <h3 className="text-base font-bold text-[var(--foreground)] sm:text-lg">
              {t.bottomTitle}
            </h3>

            <p className="mt-2 text-xs leading-6 text-[var(--muted)] sm:text-sm">
              {t.bottomDescription}
            </p>
          </div>

          <a
            href="/get-a-quote"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-6 py-3 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-red-500/20 sm:text-sm"
          >
            {t.cta}
            <ArrowUpRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
