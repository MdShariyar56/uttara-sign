
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, MessageCircle, ArrowUpRight } from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "FREQUENTLY ASKED QUESTIONS",
    heading: "Things You May Want to Know.",
    description:
      "Find answers to common questions about 3D channel letter signage, materials, lighting and project requirements.",
    questions: [
      {
        question: "What are 3D channel letter signs?",
        answer:
          "3D channel letter signs are individually crafted three-dimensional letters or shapes used to display a business name, logo or brand identity. They can be designed with different materials, finishes and lighting options.",
      },
      {
        question: "What types of channel letter signs are available?",
        answer:
          "Common options include front-lit, back-lit (halo-lit) and non-illuminated channel letters. The suitable style depends on your design preference, installation location and visibility requirements.",
      },
      {
        question: "Can I customize the size, font and color?",
        answer:
          "Yes. The design can be planned around your brand identity, including letter dimensions, typography, colors and finishing details. Final possibilities depend on the selected materials and production requirements.",
      },
      {
        question: "Which materials can be used?",
        answer:
          "Acrylic, aluminum and stainless steel are common material options. The final selection depends on the design, intended location, finishing preference and project budget.",
      },
      {
        question: "Can channel letters be used outdoors?",
        answer:
          "Channel letters can be designed for suitable outdoor applications. Material selection, electrical components, mounting and weather protection should be considered for the specific installation environment.",
      },
      {
        question: "How much does a channel letter sign cost?",
        answer:
          "Pricing depends on dimensions, letter quantity, materials, lighting, design complexity and installation requirements. Share your project details to request a quotation.",
      },
      {
        question: "How long does production take?",
        answer:
          "The timeline depends on design approval, material availability, production complexity and installation requirements. A project-specific schedule can be discussed after reviewing your requirements.",
      },
      {
        question: "Do you provide installation services?",
        answer:
          "Installation requirements can be discussed during project planning. Availability depends on the project location, site conditions and agreed scope of work.",
      },
    ],
    stillQuestions: "Still have questions?",
    stillDescription:
      "Tell us about your signage idea. We can discuss the requirements and possible solutions for your project.",
    contact: "Talk to our team",
    quote: "Request a quote",
  },

  বাংলা: {
    eyebrow: "সাধারণ জিজ্ঞাসা",
    heading: "যেসব বিষয় আপনার জানা প্রয়োজন।",
    description:
      "3D Channel Letter Signage, উপকরণ, লাইটিং এবং প্রজেক্ট সম্পর্কে সাধারণ কিছু প্রশ্নের উত্তর জেনে নিন।",
    questions: [
      {
        question: "3D Channel Letter Signs কী?",
        answer:
          "3D Channel Letter Signs হলো আলাদাভাবে তৈরি থ্রিডি অক্ষর বা আকৃতি, যা ব্যবসার নাম, লোগো কিংবা ব্র্যান্ড পরিচিতি তুলে ধরতে ব্যবহার করা হয়। বিভিন্ন উপকরণ, ফিনিশিং ও লাইটিংয়ের মাধ্যমে এগুলো ডিজাইন করা যায়।",
      },
      {
        question: "কী কী ধরনের Channel Letter Signs পাওয়া যায়?",
        answer:
          "সাধারণত Front-lit, Back-lit (Halo-lit) এবং Non-illuminated—এই ধরনের অপশন রয়েছে। আপনার ডিজাইন পছন্দ, ইনস্টলেশনের জায়গা এবং দৃশ্যমানতার প্রয়োজন অনুযায়ী উপযুক্ত ধরন নির্বাচন করা যায়।",
      },
      {
        question: "সাইজ, ফন্ট এবং কালার কি নিজের মতো করা যায়?",
        answer:
          "হ্যাঁ। আপনার ব্র্যান্ড পরিচিতি অনুযায়ী অক্ষরের সাইজ, ফন্ট, কালার এবং ফিনিশিংয়ের পরিকল্পনা করা যায়। তবে চূড়ান্ত ডিজাইন উপকরণ ও প্রস্তুতপ্রণালীর ওপর নির্ভর করে।",
      },
      {
        question: "কোন কোন উপকরণ ব্যবহার করা যায়?",
        answer:
          "Acrylic, Aluminum এবং Stainless Steel প্রচলিত কিছু উপকরণ। ডিজাইন, ব্যবহারের স্থান, ফিনিশিং এবং বাজেট অনুযায়ী উপকরণ নির্বাচন করা হয়।",
      },
      {
        question: "বাইরের জায়গায় কি Channel Letters ব্যবহার করা যায়?",
        answer:
          "হ্যাঁ, উপযুক্ত পরিকল্পনার মাধ্যমে বাইরের জায়গার জন্য Channel Letters ডিজাইন করা যায়। তবে পরিবেশ অনুযায়ী উপকরণ, বৈদ্যুতিক অংশ, মাউন্টিং এবং আবহাওয়াজনিত সুরক্ষা বিবেচনা করা প্রয়োজন।",
      },
      {
        question: "Channel Letter Sign তৈরি করতে কত খরচ হয়?",
        answer:
          "অক্ষরের সাইজ, সংখ্যা, উপকরণ, লাইটিং, ডিজাইনের জটিলতা এবং ইনস্টলেশনের প্রয়োজন অনুযায়ী খরচ নির্ধারিত হয়। আপনার প্রজেক্টের তথ্য দিলে কোটেশন চাওয়া যাবে।",
      },
      {
        question: "প্রস্তুত করতে কতদিন সময় লাগে?",
        answer:
          "ডিজাইন অনুমোদন, উপকরণের প্রাপ্যতা, কাজের জটিলতা এবং ইনস্টলেশনের প্রয়োজন অনুযায়ী সময় নির্ধারিত হয়। আপনার প্রজেক্টের বিস্তারিত জানার পর সম্ভাব্য সময় নিয়ে আলোচনা করা যাবে।",
      },
      {
        question: "আপনারা কি ইনস্টলেশন সার্ভিস দেন?",
        answer:
          "প্রজেক্ট পরিকল্পনার সময় ইনস্টলেশনের বিষয়টি আলোচনা করা যায়। এটি লোকেশন, সাইটের অবস্থা এবং সম্মত কাজের পরিধির ওপর নির্ভর করবে।",
      },
    ],
    stillQuestions: "আরও কিছু জানতে চান?",
    stillDescription:
      "আপনার সাইনেজের পরিকল্পনা আমাদের জানান। আপনার প্রয়োজন ও সম্ভাব্য সমাধান নিয়ে আলোচনা করা যাবে।",
    contact: "আমাদের সঙ্গে কথা বলুন",
    quote: "কোটেশন নিন",
  },
};

export default function ChannelLetterFAQ() {
  const [lang, setLang] = useState("EN");
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const updateLanguage = () => {
      const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      setLang(saved === "বাংলা" ? "বাংলা" : "EN");
    };

    updateLanguage();

    window.addEventListener("uttara-language-change", updateLanguage);
    window.addEventListener("storage", updateLanguage);

    return () => {
      window.removeEventListener("uttara-language-change", updateLanguage);
      window.removeEventListener("storage", updateLanguage);
    };
  }, []);

  const t = content[lang];

  return (
    <section className="relative overflow-hidden bg-[var(--surface)] py-20 transition-colors duration-300 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Heading */}
        <div className="mb-14 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-5 flex items-center gap-3"
            >
              <span className="h-[2px] w-8 bg-[var(--brand)]" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--brand)]">
                {t.eyebrow}
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl"
            >
              {t.heading}
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="max-w-lg text-sm leading-7 text-[var(--muted)] md:text-base lg:justify-self-end"
          >
            {t.description}
          </motion.p>
        </div>

        {/* FAQ Layout */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">

          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-[#1D1D1D] p-7 text-white md:p-9"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/10" />

            <div className="relative z-10">
              <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--brand)] text-white">
                <MessageCircle size={25} />
              </div>

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--brand)]">
                {lang === "বাংলা" ? "সাহায্য প্রয়োজন?" : "NEED SOME HELP?"}
              </span>

              <h3 className="mt-4 text-2xl font-bold leading-snug md:text-3xl">
                {t.stillQuestions}
              </h3>

              <p className="mt-4 text-sm leading-7 text-white/65">
                {t.stillDescription}
              </p>
            </div>

            <div className="relative z-10 mt-12 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:border-[var(--brand)] hover:bg-[var(--brand)]"
              >
                {t.contact}
                <ArrowUpRight size={17} />
              </a>

              <a
                href="/get-a-quote"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-red-500/20"
              >
                {t.quote}
                <ArrowUpRight size={17} />
              </a>
            </div>
          </motion.div>

          {/* Right Side - Accordion */}
          <div className="space-y-3">
            {t.questions.map((item, index) => {
              const isOpen = activeIndex === index;

              return (
                <motion.div
                  key={item.question}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.4, delay: index * 0.04 }}
                  className={`overflow-hidden rounded-xl border transition-colors duration-300 ${
                    isOpen
                      ? "border-[var(--brand)] bg-[var(--background)]"
                      : "border-[var(--border)] bg-[var(--background)]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(isOpen ? -1 : index)
                    }
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-5 p-5 text-left md:p-6"
                  >
                    <span
                      className={`text-sm font-bold leading-6 transition-colors duration-300 md:text-base ${
                        isOpen
                          ? "text-[var(--brand)]"
                          : "text-[var(--foreground)]"
                      }`}
                    >
                      <span className="mr-3 text-xs font-bold text-[var(--muted)]">
                        {lang === "বাংলা"
                          ? ["০১", "০২", "০৩", "০৪", "০৫", "০৬", "০৭", "০৮"][index]
                          : `0${index + 1}`}
                      </span>
                      {item.question}
                    </span>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen
                          ? "bg-[var(--brand)] text-white"
                          : "bg-[var(--surface)] text-[var(--foreground)]"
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
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[var(--border)] px-5 pb-6 pt-4 md:px-6">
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
        </div>
      </div>
    </section>
  );
}

