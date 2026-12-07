
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Plus,
  Minus,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";

import Link from "next/link";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "FREQUENTLY ASKED QUESTIONS",
    heading: "Everything You Need",
    highlight: "to Know About LED Signs.",
    description:
      "Find answers to common questions about LED signage, design options, materials and installation.",
    faqs: [
      {
        question: "What is LED signage?",
        answer:
          "LED signage uses light-emitting diode technology to illuminate signs, making business names, logos and messages more visible and attractive.",
      },
      {
        question: "What types of LED signage are available?",
        answer:
          "Common options include LED channel letter signs, illuminated light boxes and LED display signs. The suitable option depends on your design and project requirements.",
      },
      {
        question: "Can LED signage be customized?",
        answer:
          "Yes. Signage can be planned around your preferred design, brand colors, dimensions, lettering style and lighting arrangement.",
      },
      {
        question: "Which materials are used for LED signs?",
        answer:
          "Depending on the design, materials may include acrylic panels, aluminum structures and suitable LED lighting components.",
      },
      {
        question: "Can LED signs be used outdoors?",
        answer:
          "LED signage can be designed for outdoor environments. Material selection, electrical protection and installation requirements should be considered for the specific location.",
      },
      {
        question: "How long does it take to make LED signage?",
        answer:
          "The timeline depends on the size, design complexity, materials and installation requirements. A project-specific estimate can be discussed after reviewing your requirements.",
      },
      {
        question: "Do you provide LED signage installation?",
        answer:
          "Installation arrangements can be discussed based on the project location, sign structure and site requirements. Confirm the available installation service when requesting a quote.",
      },
      {
        question: "How can I request an LED signage quote?",
        answer:
          "You can submit your project details through our Get a Quote page. Include your preferred design, approximate dimensions, location and other requirements.",
      },
    ],
    bottomTitle: "Still Have Questions?",
    bottomDescription:
      "Tell us what you have in mind. We can discuss your LED signage requirements and possible design options.",
    contactButton: "CONTACT OUR TEAM",
    quoteButton: "GET A QUOTE",
  },

  বাংলা: {
    eyebrow: "সাধারণ জিজ্ঞাসা",
    heading: "LED Signage সম্পর্কে",
    highlight: "আপনার প্রয়োজনীয় তথ্য।",
    description:
      "LED Signage, ডিজাইন, উপকরণ এবং ইনস্টলেশন সম্পর্কে সাধারণ কিছু প্রশ্নের উত্তর এখানে দেওয়া হয়েছে।",
    faqs: [
      {
        question: "LED Signage কী?",
        answer:
          "LED Signage হলো LED প্রযুক্তি ব্যবহার করে তৈরি আলোকিত সাইন। এটি ব্যবসার নাম, লোগো এবং বার্তাকে আরও দৃশ্যমান ও আকর্ষণীয় করে তোলে।",
      },
      {
        question: "কী কী ধরনের LED Signage পাওয়া যায়?",
        answer:
          "সাধারণ ধরনগুলোর মধ্যে রয়েছে LED Channel Letter Sign, Illuminated Light Box এবং LED Display Sign। আপনার ডিজাইন ও প্রজেক্টের প্রয়োজন অনুযায়ী উপযুক্ত ধরন নির্বাচন করা যায়।",
      },
      {
        question: "LED Signage কি নিজের পছন্দ অনুযায়ী তৈরি করা যায়?",
        answer:
          "হ্যাঁ। আপনার পছন্দের ডিজাইন, ব্র্যান্ডের রঙ, মাপ, লেটারিং স্টাইল এবং আলোর বিন্যাস অনুযায়ী সাইনেজের পরিকল্পনা করা যায়।",
      },
      {
        question: "LED Sign তৈরিতে কী কী উপকরণ ব্যবহার হয়?",
        answer:
          "ডিজাইন অনুযায়ী অ্যাক্রিলিক প্যানেল, অ্যালুমিনিয়াম কাঠামো এবং উপযুক্ত LED লাইটিং কম্পোনেন্ট ব্যবহার করা হতে পারে।",
      },
      {
        question: "LED Sign কি বাইরে ব্যবহার করা যায়?",
        answer:
          "বাইরের পরিবেশের জন্য LED Signage ডিজাইন করা যায়। নির্দিষ্ট স্থানের জন্য উপকরণ, বৈদ্যুতিক সুরক্ষা এবং ইনস্টলেশনের বিষয়গুলো বিবেচনা করা প্রয়োজন।",
      },
      {
        question: "LED Signage তৈরি করতে কত সময় লাগে?",
        answer:
          "সময় নির্ভর করে সাইনেজের আকার, ডিজাইনের জটিলতা, উপকরণ এবং ইনস্টলেশনের প্রয়োজনের ওপর। আপনার প্রয়োজন জানার পর সম্ভাব্য সময়সীমা আলোচনা করা যায়।",
      },
      {
        question: "আপনারা কি LED Signage ইনস্টলেশন করেন?",
        answer:
          "প্রজেক্টের অবস্থান, সাইনেজের কাঠামো এবং সাইটের প্রয়োজন অনুযায়ী ইনস্টলেশনের ব্যবস্থা আলোচনা করা যায়। কোটেশন নেওয়ার সময় এই সেবার প্রাপ্যতা নিশ্চিত করে নেবেন।",
      },
      {
        question: "LED Signage-এর কোটেশন কীভাবে পাব?",
        answer:
          "আমাদের Get a Quote পেজে আপনার প্রজেক্টের তথ্য জমা দিতে পারেন। পছন্দের ডিজাইন, আনুমানিক মাপ, লোকেশন এবং অন্যান্য প্রয়োজনীয় তথ্য উল্লেখ করুন।",
      },
    ],
    bottomTitle: "আপনার কি আরও প্রশ্ন আছে?",
    bottomDescription:
      "আপনার পরিকল্পনা আমাদের জানান। LED Signage-এর প্রয়োজন ও সম্ভাব্য ডিজাইন নিয়ে আলোচনা করতে পারি।",
    contactButton: "যোগাযোগ করুন",
    quoteButton: "কোটেশন নিন",
  },
};

export default function LEDSignageFAQ() {
  const [lang, setLang] = useState("EN");
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const savedLang = localStorage.getItem(LANGUAGE_STORAGE_KEY);

    if (savedLang === "EN" || savedLang === "বাংলা") {
      setLang(savedLang);
    }

    const handleLangChange = (event) => {
      const nextLang = event?.detail;

      if (nextLang === "EN" || nextLang === "বাংলা") {
        setLang(nextLang);
        setActiveIndex(0);
      }
    };

    const handleStorageChange = (event) => {
      if (
        event.key === LANGUAGE_STORAGE_KEY &&
        (event.newValue === "EN" || event.newValue === "বাংলা")
      ) {
        setLang(event.newValue);
        setActiveIndex(0);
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

  const toggleFAQ = (index) => {
    setActiveIndex((current) => (current === index ? -1 : index));
  };

  return (
    <section className="overflow-hidden bg-[var(--background)] px-5 py-20 transition-colors duration-300 sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          key={`heading-${lang}`}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-14 max-w-3xl text-center lg:mb-16"
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-[2px] w-9 bg-[var(--brand)]" />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand)]">
              {t.eyebrow}
            </span>

            <span className="h-[2px] w-9 bg-[var(--brand)]" />
          </div>

          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            {t.heading}
            <span className="mt-2 block text-[var(--brand)]">
              {t.highlight}
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[var(--muted)] sm:text-base">
            {t.description}
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <div className="mx-auto max-w-4xl space-y-4">
          {t.faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <motion.div
                key={`${lang}-${faq.question}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.05,
                }}
                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "border-[var(--brand)]/40 bg-[var(--surface)] shadow-lg shadow-black/[0.03]"
                    : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--brand)]/30"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-5 px-5 py-6 text-left sm:px-7"
                >
                  <span className="flex items-center gap-4">
                    <span
                      className={`text-sm font-bold transition-colors duration-300 ${
                        isOpen
                          ? "text-[var(--brand)]"
                          : "text-[var(--muted)]"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span
                      className={`text-sm font-bold leading-7 transition-colors duration-300 sm:text-base ${
                        isOpen
                          ? "text-[var(--brand)]"
                          : "text-[var(--foreground)]"
                      }`}
                    >
                      {faq.question}
                    </span>
                  </span>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                      isOpen
                        ? "bg-[var(--brand)] text-white"
                        : "bg-[var(--background)] text-[var(--muted)]"
                    }`}
                  >
                    {isOpen ? <Minus size={17} /> : <Plus size={17} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="border-t border-[var(--border)] px-5 pb-6 pt-5 sm:px-7">
                        <p className="pl-8 text-sm leading-8 text-[var(--muted)]">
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

        {/* Bottom CTA */}
        <motion.div
          key={`bottom-${lang}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-14 flex flex-col gap-6 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-9 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--brand)]/10 text-[var(--brand)]">
              <MessageCircle size={23} />
            </div>

            <div>
              <h3 className="text-lg font-bold text-[var(--foreground)]">
                {t.bottomTitle}
              </h3>

              <p className="mt-2 max-w-xl text-sm leading-7 text-[var(--muted)]">
                {t.bottomDescription}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-5 py-3 text-xs font-bold text-[var(--foreground)] transition-all hover:border-[var(--brand)] hover:text-[var(--brand)]"
            >
              {t.contactButton}
              <ArrowUpRight size={16} />
            </Link>

            <Link
              href="/get-a-quote"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--brand)] px-5 py-3 text-xs font-bold text-white transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-[var(--brand)]/20"
            >
              {t.quoteButton}
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
