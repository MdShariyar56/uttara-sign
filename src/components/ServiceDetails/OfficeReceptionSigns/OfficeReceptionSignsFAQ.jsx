
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  MessageCircle,
  Sparkles,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "COMMON QUESTIONS",
    heading: "Everything You Need to Know.",
    description:
      "Find answers to common questions about office and reception signage, materials, design, and installation.",
    questions: [
      {
        question: "What are office and reception signs?",
        answer:
          "Office and reception signs are visual branding and information displays used inside workplaces. They can include reception logos, 3D letters, directional signs, and branded wall displays.",
      },
      {
        question: "What types of reception signs are available?",
        answer:
          "Common options include acrylic logo signs, 3D lettering, illuminated signs, metal lettering, and custom wall displays. The suitable option depends on your space and design requirements.",
      },
      {
        question: "Which materials can be used for office signage?",
        answer:
          "Materials may include acrylic, stainless steel, ACP panels, and LED lighting components. Material selection depends on the design, installation surface, and desired finish.",
      },
      {
        question: "Can I customize the sign with my company logo?",
        answer:
          "Yes, office signage can be planned around your company logo, brand colors, typography, and preferred visual style.",
      },
      {
        question: "Can office signs include lighting?",
        answer:
          "Selected sign designs can include LED illumination. Lighting options depend on the design, placement, and available installation conditions.",
      },
      {
        question: "Can you create directional signs for offices?",
        answer:
          "Directional signs can be designed to identify meeting rooms, departments, reception areas, and other important spaces within a workplace.",
      },
      {
        question: "How long does an office signage project take?",
        answer:
          "The timeline depends on the design complexity, materials, quantity, and installation requirements. A project-specific timeline can be discussed after reviewing your requirements.",
      },
      {
        question: "How can I request a quotation?",
        answer:
          "You can submit your project details through the Get a Quote page or contact the team directly to discuss your signage requirements.",
      },
    ],
    bottomTitle: "Still Have Questions?",
    bottomDescription:
      "Share your requirements and discuss the right signage solution for your workspace.",
    contact: "Contact Us",
    quote: "Get a Quote",
  },

  "বাংলা": {
    eyebrow: "সাধারণ জিজ্ঞাসা",
    heading: "আপনার জানা প্রয়োজন এমন সবকিছু।",
    description:
      "অফিস ও রিসেপশন সাইনেজ, ম্যাটেরিয়াল, ডিজাইন এবং ইনস্টলেশন সম্পর্কে সাধারণ কিছু প্রশ্নের উত্তর জেনে নিন।",
    questions: [
      {
        question: "অফিস ও রিসেপশন সাইন কী?",
        answer:
          "অফিস ও রিসেপশন সাইন হলো কর্মক্ষেত্রের ভেতরে ব্যবহৃত ব্র্যান্ডিং ও তথ্য প্রদর্শনের মাধ্যম। এর মধ্যে রিসেপশন লোগো, থ্রিডি লেটার, দিকনির্দেশনা সাইন এবং ব্র্যান্ডেড ওয়াল ডিসপ্লে থাকতে পারে।",
      },
      {
        question: "রিসেপশন সাইনের কী কী ধরন পাওয়া যায়?",
        answer:
          "সাধারণত অ্যাক্রিলিক লোগো সাইন, থ্রিডি লেটার, আলোকিত সাইন, মেটাল লেটার এবং কাস্টম ওয়াল ডিসপ্লে ব্যবহার করা হয়। উপযুক্ত ধরন নির্ভর করে আপনার স্পেস ও ডিজাইনের চাহিদার ওপর।",
      },
      {
        question: "অফিস সাইনেজে কোন ম্যাটেরিয়াল ব্যবহার করা যায়?",
        answer:
          "অ্যাক্রিলিক, স্টেইনলেস স্টিল, ACP প্যানেল এবং LED লাইটিং কম্পোনেন্ট ব্যবহার করা যেতে পারে। ম্যাটেরিয়াল নির্বাচন নির্ভর করে ডিজাইন, ইনস্টলেশনের পৃষ্ঠ এবং পছন্দের ফিনিশিংয়ের ওপর।",
      },
      {
        question: "কোম্পানির লোগো দিয়ে কি সাইন তৈরি করা যায়?",
        answer:
          "হ্যাঁ, আপনার কোম্পানির লোগো, ব্র্যান্ড কালার, টাইপোগ্রাফি এবং পছন্দের ভিজ্যুয়াল স্টাইল অনুযায়ী অফিস সাইনের ডিজাইন করা যায়।",
      },
      {
        question: "অফিস সাইনে কি লাইটিং যুক্ত করা যায়?",
        answer:
          "নির্বাচিত ডিজাইনে LED লাইটিং যুক্ত করা যায়। লাইটিংয়ের ধরন নির্ভর করে ডিজাইন, স্থাপনের স্থান এবং ইনস্টলেশনের পরিবেশের ওপর।",
      },
      {
        question: "অফিসের জন্য কি দিকনির্দেশনা সাইন তৈরি করা যায়?",
        answer:
          "মিটিং রুম, বিভিন্ন বিভাগ, রিসেপশন এবং কর্মক্ষেত্রের অন্যান্য গুরুত্বপূর্ণ স্থান চিহ্নিত করার জন্য দিকনির্দেশনা সাইন ডিজাইন করা যায়।",
      },
      {
        question: "অফিস সাইনেজ তৈরি করতে কত সময় লাগে?",
        answer:
          "সময় নির্ভর করে ডিজাইনের জটিলতা, ম্যাটেরিয়াল, পরিমাণ এবং ইনস্টলেশনের চাহিদার ওপর। আপনার প্রয়োজন জানার পর প্রজেক্ট অনুযায়ী সময় নির্ধারণ করা যাবে।",
      },
      {
        question: "কীভাবে কোটেশন নিতে পারি?",
        answer:
          "Get a Quote পেজে আপনার প্রজেক্টের তথ্য জমা দিতে পারেন অথবা সরাসরি যোগাযোগ করে সাইনেজের চাহিদা নিয়ে আলোচনা করতে পারেন।",
      },
    ],
    bottomTitle: "এখনো কি কোনো প্রশ্ন আছে?",
    bottomDescription:
      "আপনার প্রয়োজন জানিয়ে কর্মক্ষেত্রের জন্য উপযুক্ত সাইনেজ নিয়ে আলোচনা করুন।",
    contact: "যোগাযোগ করুন",
    quote: "কোটেশন নিন",
  },
};

export default function OfficeReceptionSignsFAQ() {
  const [language, setLanguage] = useState("EN");
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const updateLanguage = () => {
      const savedLanguage = localStorage.getItem(
        LANGUAGE_STORAGE_KEY
      );

      setLanguage(savedLanguage === "বাংলা" ? "বাংলা" : "EN");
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

  const t = content[language];

  const toggleQuestion = (index) => {
    setActiveIndex((current) =>
      current === index ? -1 : index
    );
  };

  return (
    <section className="overflow-hidden bg-[var(--surface)] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.18em] text-[var(--brand)] sm:text-[11px]">
            <Sparkles size={14} />
            {t.eyebrow}
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-[1.3] tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            {t.heading}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-[15px] sm:leading-8">
            {t.description}
          </p>
        </motion.div>

        {/* FAQ List */}
        <div className="mx-auto mt-12 max-w-4xl space-y-3">
          {t.questions.map((item, index) => {
            const isOpen = activeIndex === index;

            return (
              <motion.div
                key={item.question}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.04,
                }}
                className={`overflow-hidden rounded-2xl border bg-[var(--background)] transition-colors duration-300 ${
                  isOpen
                    ? "border-[var(--brand)]/40"
                    : "border-[var(--border)]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleQuestion(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-6 sm:py-6"
                >
                  <span className="flex items-start gap-4">
                    <span className="mt-0.5 text-xs font-bold text-[var(--brand)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="text-sm font-bold leading-7 text-[var(--foreground)] sm:text-base">
                      {item.question}
                    </span>
                  </span>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                      isOpen
                        ? "rotate-180 bg-[var(--brand)] text-white"
                        : "bg-[var(--surface)] text-[var(--muted)]"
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
                      transition={{
                        duration: 0.3,
                        ease: "easeInOut",
                      }}
                    >
                      <div className="border-t border-[var(--border)] px-5 pb-6 pt-4 sm:px-6 sm:pl-14">
                        <p className="text-sm leading-7 text-[var(--muted)]">
                          {item.answer}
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
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 rounded-3xl bg-[#1D1D1D] px-6 py-9 text-center sm:px-10 sm:py-11"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-[#E63946]">
            <MessageCircle size={23} />
          </div>

          <h3 className="mt-5 text-xl font-bold text-white sm:text-2xl">
            {t.bottomTitle}
          </h3>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-white/65">
            {t.bottomDescription}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3 text-xs font-semibold text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-[#1D1D1D] sm:text-sm"
            >
              {t.contact}
            </a>

            <a
              href="/get-a-quote"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E63946] px-6 py-3 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#cf2e3b] sm:text-sm"
            >
              {t.quote}
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
