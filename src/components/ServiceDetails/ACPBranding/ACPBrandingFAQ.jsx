
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  MessageCircle,
  HelpCircle,
} from "lucide-react";

const content = {
  EN: {
    eyebrow: "FREQUENTLY ASKED QUESTIONS",
    heading: "Everything You Need to Know About ACP Branding.",
    description:
      "Find answers to common questions about ACP panels, design options, applications and project planning.",
    contactTitle: "Still Have Questions?",
    contactDescription:
      "Talk with us about your requirements and explore suitable ACP branding options.",
    contactButton: "Contact Our Team",
    quoteButton: "Get a Quote",
    questions: [
      {
        question: "What is ACP branding?",
        answer:
          "ACP branding uses Aluminium Composite Panels for creating modern-looking exterior surfaces, shopfronts and commercial branding installations.",
      },
      {
        question: "Where can ACP panels be used?",
        answer:
          "Depending on the panel specification and installation requirements, ACP can be considered for shopfronts, commercial facades, office spaces and decorative applications.",
      },
      {
        question: "Can ACP panels be customized?",
        answer:
          "ACP panels are available in different colors, textures and finishes. The suitable options depend on the project design and material availability.",
      },
      {
        question: "Are ACP panels suitable for outdoor use?",
        answer:
          "Some ACP products are designed for exterior applications. The correct panel specification, installation method and environmental requirements should be considered before selection.",
      },
      {
        question: "Can ACP branding be combined with signage?",
        answer:
          "Yes. ACP surfaces can be planned alongside suitable signage elements to create a coordinated storefront or commercial brand presentation.",
      },
      {
        question: "How do I choose the right ACP finish?",
        answer:
          "The selection depends on your preferred appearance, project location, design concept and available material options. A project discussion can help identify a suitable finish.",
      },
      {
        question: "How long does an ACP branding project take?",
        answer:
          "The timeline depends on project size, design approval, material availability and installation requirements. A more accurate estimate can be provided after reviewing your project.",
      },
      {
        question: "How can I request an ACP branding quotation?",
        answer:
          "You can submit your project details through our quote form or contact our team. Sharing your location, approximate dimensions and design references can help with the initial discussion.",
      },
    ],
  },

  বাংলা: {
    eyebrow: "সাধারণ জিজ্ঞাসা",
    heading: "ACP Branding সম্পর্কে আপনার যা জানা প্রয়োজন।",
    description:
      "ACP প্যানেল, ডিজাইন, ব্যবহার এবং প্রজেক্ট পরিকল্পনা সম্পর্কে সাধারণ কিছু প্রশ্নের উত্তর জেনে নিন।",
    contactTitle: "এখনো কি কোনো প্রশ্ন আছে?",
    contactDescription:
      "আপনার প্রয়োজন সম্পর্কে আমাদের সঙ্গে কথা বলুন এবং উপযুক্ত ACP Branding Solution সম্পর্কে জানুন।",
    contactButton: "যোগাযোগ করুন",
    quoteButton: "কোটেশন নিন",
    questions: [
      {
        question: "ACP Branding কী?",
        answer:
          "ACP Branding হলো Aluminium Composite Panel ব্যবহার করে আধুনিক এক্সটেরিয়র সারফেস, শপফ্রন্ট এবং কমার্শিয়াল ব্র্যান্ডিং তৈরি করার একটি পদ্ধতি।",
      },
      {
        question: "ACP Panel কোথায় ব্যবহার করা যায়?",
        answer:
          "প্যানেলের স্পেসিফিকেশন এবং ইনস্টলেশনের প্রয়োজন অনুযায়ী শপফ্রন্ট, কমার্শিয়াল বিল্ডিং, অফিস স্পেস এবং ডেকোরেটিভ কাজে ACP ব্যবহার করা যেতে পারে।",
      },
      {
        question: "ACP Panel কি কাস্টমাইজ করা যায়?",
        answer:
          "ACP Panel বিভিন্ন রং, টেক্সচার এবং ফিনিশে পাওয়া যায়। প্রজেক্টের ডিজাইন এবং উপকরণের প্রাপ্যতার ওপর উপযুক্ত অপশন নির্ভর করে।",
      },
      {
        question: "ACP Panel কি Outdoor ব্যবহারের উপযোগী?",
        answer:
          "কিছু ACP পণ্য Outdoor ব্যবহারের জন্য তৈরি করা হয়। ব্যবহারের আগে প্যানেলের সঠিক স্পেসিফিকেশন, ইনস্টলেশন পদ্ধতি এবং পরিবেশ বিবেচনা করা জরুরি।",
      },
      {
        question: "ACP Branding-এর সঙ্গে Signage ব্যবহার করা যায়?",
        answer:
          "হ্যাঁ। ACP Surface-এর সঙ্গে উপযুক্ত Signage Element পরিকল্পনা করে সুন্দর ও সমন্বিত Shopfront বা Commercial Brand Presentation তৈরি করা যায়।",
      },
      {
        question: "সঠিক ACP Finish কীভাবে নির্বাচন করব?",
        answer:
          "আপনার পছন্দ, প্রজেক্টের অবস্থান, ডিজাইন এবং উপকরণের প্রাপ্যতার ওপর Finish নির্বাচন নির্ভর করে। প্রজেক্ট নিয়ে আলোচনা করলে উপযুক্ত অপশন নির্ধারণ করা সহজ হয়।",
      },
      {
        question: "ACP Branding Project সম্পন্ন হতে কত সময় লাগে?",
        answer:
          "প্রজেক্টের আকার, ডিজাইন অনুমোদন, উপকরণের প্রাপ্যতা এবং ইনস্টলেশনের ওপর সময় নির্ভর করে। প্রজেক্ট পর্যালোচনার পর নির্দিষ্ট সময় সম্পর্কে ধারণা দেওয়া সম্ভব।",
      },
      {
        question: "ACP Branding-এর Quotation কীভাবে পাব?",
        answer:
          "আপনি আমাদের Quote Form-এর মাধ্যমে প্রজেক্টের তথ্য পাঠাতে পারেন অথবা সরাসরি যোগাযোগ করতে পারেন। লোকেশন, আনুমানিক মাপ এবং ডিজাইনের রেফারেন্স দিলে প্রাথমিক আলোচনা সহজ হবে।",
      },
    ],
  },
};

export default function ACPBrandingFAQ() {
  const [language, setLanguage] = useState("EN");
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const updateLanguage = () => {
      const saved = localStorage.getItem("uttara-language");
      setLanguage(saved === "বাংলা" ? "বাংলা" : "EN");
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
    <section className="overflow-hidden bg-[var(--background)] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:sticky lg:top-28 lg:self-start"
        >
          <div className="mb-5 flex items-center gap-2">
            <span className="h-[2px] w-8 bg-[var(--brand)]" />
            <span className="text-[10px] font-semibold tracking-[0.16em] text-[var(--brand)] sm:text-[11px]">
              {t.eyebrow}
            </span>
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            {t.heading}
          </h2>

          <p className="mt-5 max-w-lg text-sm leading-7 text-[var(--muted)] sm:text-[15px] sm:leading-8">
            {t.description}
          </p>

          <div className="mt-9 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--brand)]/10 text-[var(--brand)]">
              <MessageCircle size={22} />
            </div>

            <h3 className="text-lg font-semibold text-[var(--foreground)]">
              {t.contactTitle}
            </h3>

            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
              {t.contactDescription}
            </p>

            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--brand)] transition-all hover:gap-3"
            >
              {t.contactButton}
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          initial={{ opacity: 0, x: 25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-3"
        >
          {t.questions.map((item, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={index}
                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "border-[var(--brand)]/40 bg-[var(--surface)]"
                    : "border-[var(--border)] bg-[var(--background)] hover:border-[var(--brand)]/30"
                }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(isOpen ? -1 : index)
                  }
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-5 p-5 text-left sm:p-6"
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
                        isOpen
                          ? "bg-[var(--brand)] text-white"
                          : "bg-[var(--surface)] text-[var(--muted)]"
                      }`}
                    >
                      <HelpCircle size={17} />
                    </span>

                    <span className="text-sm font-semibold leading-6 text-[var(--foreground)] sm:text-[15px]">
                      {item.question}
                    </span>
                  </div>

                  <ChevronDown
                    size={19}
                    className={`shrink-0 text-[var(--muted)] transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-[var(--brand)]" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-5 pb-6 pl-[4.5rem] sm:px-6 sm:pl-[4.75rem]">
                        <p className="text-sm leading-7 text-[var(--muted)] sm:text-[15px] sm:leading-8">
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          <div className="pt-5">
            <Link
              href="/get-a-quote"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--brand)] px-6 py-3 text-xs font-semibold text-white transition-all hover:bg-[#cf2937] sm:text-sm"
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
