
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, MessageCircle, ArrowUpRight } from "lucide-react";
import Link from "next/link";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "FREQUENTLY ASKED QUESTIONS",
    heading: "Everything You Need to Know.",
    description:
      "Find answers to common questions about stainless steel letter signage, finishes, customization and installation.",
    faqs: [
      {
        question: "What are stainless steel letter signs?",
        answer:
          "Stainless steel letter signs are three-dimensional letters made using stainless steel. They offer a clean, professional appearance and can be used for indoor and outdoor branding.",
      },
      {
        question: "What types of stainless steel letters are available?",
        answer:
          "Common options include front-lit letters, back-lit letters and non-illuminated letters. The suitable option depends on your design, location and lighting requirements.",
      },
      {
        question: "Can I customize the size, font and finish?",
        answer:
          "Yes, stainless steel lettering can be planned around your preferred text, dimensions, typography and finish. Final customization depends on the project requirements.",
      },
      {
        question: "Are stainless steel letters suitable for outdoor use?",
        answer:
          "Stainless steel letters can be suitable for outdoor signage when the appropriate material grade, finish and installation method are selected for the environment.",
      },
      {
        question: "Can stainless steel letters include LED lighting?",
        answer:
          "Yes, some designs can incorporate LED illumination, including front-lit and back-lit styles. Lighting options depend on the selected design and construction.",
      },
      {
        question: "What finishes are available for stainless steel letters?",
        answer:
          "Possible finishes include brushed, mirror and selected colored finishes. Available choices should be confirmed during project planning.",
      },
      {
        question: "How long does production and installation take?",
        answer:
          "The timeline depends on the size, quantity, design complexity, materials and installation requirements. A project-specific timeline can be discussed after reviewing your requirements.",
      },
      {
        question: "How can I request a quotation?",
        answer:
          "You can submit your project details through our quotation form. Include your preferred design, approximate dimensions, location and any reference images to help explain your requirements.",
      },
    ],
    contactTitle: "Still Have Questions?",
    contactDescription:
      "Tell us about your signage idea. Our team can help you explore a suitable direction.",
    contactButton: "Contact Our Team",
    quoteButton: "Request a Quote",
  },

  "বাংলা": {
    eyebrow: "সাধারণ জিজ্ঞাসা",
    heading: "আপনার প্রয়োজনীয় সব তথ্য।",
    description:
      "স্টেইনলেস স্টিল লেটার সাইনেজ, ফিনিশিং, কাস্টমাইজেশন এবং ইনস্টলেশন সম্পর্কে সাধারণ প্রশ্নের উত্তর জানুন।",
    faqs: [
      {
        question: "স্টেইনলেস স্টিল লেটার সাইন কী?",
        answer:
          "স্টেইনলেস স্টিল লেটার সাইন হলো স্টেইনলেস স্টিল দিয়ে তৈরি ত্রিমাত্রিক অক্ষর। এটি পরিচ্ছন্ন ও প্রফেশনাল লুক দেয় এবং ইনডোর ও আউটডোর ব্র্যান্ডিংয়ে ব্যবহার করা যায়।",
      },
      {
        question: "স্টেইনলেস স্টিল লেটারের কী কী ধরন রয়েছে?",
        answer:
          "সাধারণ ধরনগুলোর মধ্যে রয়েছে ফ্রন্ট-লিট, ব্যাক-লিট এবং নন-ইলুমিনেটেড লেটার। ডিজাইন, অবস্থান ও আলোর প্রয়োজন অনুযায়ী উপযুক্ত ধরন নির্বাচন করা যায়।",
      },
      {
        question: "সাইজ, ফন্ট ও ফিনিশিং কাস্টমাইজ করা যাবে?",
        answer:
          "হ্যাঁ, পছন্দের লেখা, মাপ, ফন্ট এবং ফিনিশিং অনুযায়ী ডিজাইন পরিকল্পনা করা যায়। চূড়ান্ত কাস্টমাইজেশন প্রজেক্টের প্রয়োজনের ওপর নির্ভর করে।",
      },
      {
        question: "স্টেইনলেস স্টিল লেটার কি আউটডোরে ব্যবহার করা যায়?",
        answer:
          "সঠিক গ্রেডের উপকরণ, ফিনিশিং এবং ইনস্টলেশন পদ্ধতি নির্বাচন করলে স্টেইনলেস স্টিল লেটার আউটডোর সাইনেজে ব্যবহার করা যেতে পারে।",
      },
      {
        question: "স্টেইনলেস স্টিল লেটারে LED লাইট ব্যবহার করা যায়?",
        answer:
          "হ্যাঁ, কিছু ডিজাইনে LED লাইট যুক্ত করা যায়। যেমন ফ্রন্ট-লিট ও ব্যাক-লিট ডিজাইন। তবে এটি নির্বাচিত ডিজাইন ও নির্মাণ পদ্ধতির ওপর নির্ভর করে।",
      },
      {
        question: "কী কী ফিনিশিং পাওয়া যায়?",
        answer:
          "সম্ভাব্য ফিনিশিংয়ের মধ্যে ব্রাশড, মিরর এবং বিভিন্ন কালার ফিনিশ রয়েছে। প্রজেক্ট পরিকল্পনার সময় উপলভ্য অপশন নিশ্চিত করতে হবে।",
      },
      {
        question: "তৈরি ও ইনস্টল করতে কতদিন সময় লাগে?",
        answer:
          "সময় নির্ভর করে সাইনেজের সাইজ, সংখ্যা, ডিজাইনের জটিলতা, উপকরণ এবং ইনস্টলেশনের ওপর। প্রজেক্টের বিস্তারিত জানার পর সম্ভাব্য সময় নির্ধারণ করা যায়।",
      },
      {
        question: "কীভাবে কোটেশন নিতে পারি?",
        answer:
          "আমাদের কোটেশন ফর্মে প্রজেক্টের তথ্য জমা দিতে পারেন। আপনার পছন্দের ডিজাইন, আনুমানিক মাপ, লোকেশন এবং রেফারেন্স ছবি দিলে প্রয়োজন বুঝতে সুবিধা হবে।",
      },
    ],
    contactTitle: "আরও কিছু জানতে চান?",
    contactDescription:
      "আপনার সাইনেজের পরিকল্পনা আমাদের জানান। উপযুক্ত সমাধান খুঁজে পেতে আমরা সাহায্য করতে পারি।",
    contactButton: "যোগাযোগ করুন",
    quoteButton: "কোটেশন নিন",
  },
};

export default function StainlessSteelLettersFAQ() {
  const [language, setLanguage] = useState("EN");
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

  return (
    <section className="bg-[var(--surface)] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:sticky lg:top-32 lg:h-fit"
          >
            <span className="mb-4 inline-block text-[10px] font-semibold tracking-[0.18em] text-[var(--brand)] sm:text-[11px]">
              {t.eyebrow}
            </span>

            <h2 className="max-w-lg text-3xl font-bold leading-[1.2] tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
              {t.heading}
            </h2>

            <p className="mt-5 max-w-md text-sm leading-7 text-[var(--muted)] sm:text-[15px] sm:leading-8">
              {t.description}
            </p>

            <div className="mt-9 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--brand)]/10 text-[var(--brand)]">
                <MessageCircle size={21} />
              </div>

              <h3 className="text-xl font-semibold text-[var(--foreground)]">
                {t.contactTitle}
              </h3>

              <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                {t.contactDescription}
              </p>

              <Link
                href="/contact"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand)] transition-all hover:gap-3"
              >
                {t.contactButton}
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </motion.div>

          {/* FAQ Accordion */}
          <div className="space-y-3">
            {t.faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <motion.div
                  key={`${language}-${index}`}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.04 }}
                  className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                    isOpen
                      ? "border-[var(--brand)]/40 bg-[var(--background)]"
                      : "border-[var(--border)] bg-[var(--background)]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-5 p-5 text-left sm:p-6"
                    aria-expanded={isOpen}
                  >
                    <span
                      className={`text-sm font-semibold leading-6 transition-colors sm:text-[15px] ${
                        isOpen
                          ? "text-[var(--brand)]"
                          : "text-[var(--foreground)]"
                      }`}
                    >
                      {faq.question}
                    </span>

                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen
                          ? "bg-[var(--brand)] text-white"
                          : "bg-[var(--surface)] text-[var(--foreground)]"
                      }`}
                    >
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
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
                        <p className="px-5 pb-6 text-sm leading-7 text-[var(--muted)] sm:px-6 sm:leading-8">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}

            <div className="pt-5">
              <Link
                href="/get-a-quote"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-6 py-3.5 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#c92f3b] sm:w-auto sm:text-sm"
              >
                {t.quoteButton}
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
