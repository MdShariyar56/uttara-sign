
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  MessageCircleQuestion,
  Search,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const faqData = [
  {
    id: 1,
    category: "general",
    question: {
      EN: "What does Uttara Sign specialize in?",
      বাংলা: "Uttara Sign কী ধরনের কাজ করে?",
    },
    answer: {
      EN: "Uttara Sign focuses on signage and visual branding solutions, including 3D lettering, illuminated signs, acrylic signs, indoor and outdoor signage, and digital printing.",
      বাংলা: "Uttara Sign বিভিন্ন ধরনের সাইনেজ ও ভিজ্যুয়াল ব্র্যান্ডিং সলিউশন নিয়ে কাজ করে। এর মধ্যে 3D লেটারিং, ইলুমিনেটেড সাইন, অ্যাক্রিলিক সাইন, ইনডোর ও আউটডোর সাইনেজ এবং ডিজিটাল প্রিন্টিং অন্তর্ভুক্ত।",
    },
  },
  {
    id: 2,
    category: "general",
    question: {
      EN: "How can I request a quotation?",
      বাংলা: "কীভাবে কোটেশন চাইতে পারি?",
    },
    answer: {
      EN: "You can submit your project details through our Get a Quote page or contact our team directly. Sharing your preferred design, dimensions, location, and requirements will help us understand your project.",
      বাংলা: "আপনি আমাদের Get a Quote পেজের মাধ্যমে প্রজেক্টের তথ্য পাঠাতে পারেন অথবা সরাসরি যোগাযোগ করতে পারেন। ডিজাইন, মাপ, লোকেশন এবং প্রয়োজনীয় তথ্য দিলে আপনার প্রজেক্ট সম্পর্কে বুঝতে সুবিধা হবে।",
    },
  },
  {
    id: 3,
    category: "services",
    question: {
      EN: "What types of signage do you offer?",
      বাংলা: "আপনারা কী কী ধরনের সাইনেজ তৈরি করেন?",
    },
    answer: {
      EN: "Our listed service categories include 3D and channel letter signs, LED and illuminated signs, indoor and outdoor signs, acrylic and glass signs, digital printing, and custom signage solutions.",
      বাংলা: "আমাদের তালিকাভুক্ত সার্ভিসের মধ্যে রয়েছে 3D ও চ্যানেল লেটার সাইন, LED ও ইলুমিনেটেড সাইন, ইনডোর ও আউটডোর সাইন, অ্যাক্রিলিক ও গ্লাস সাইন, ডিজিটাল প্রিন্টিং এবং কাস্টম সাইনেজ সলিউশন।",
    },
  },
  {
    id: 4,
    category: "services",
    question: {
      EN: "Can I request a custom signage design?",
      বাংলা: "নিজের পছন্দ অনুযায়ী সাইনেজ ডিজাইন করানো যাবে?",
    },
    answer: {
      EN: "You can share your ideas, branding requirements, reference images, and preferred dimensions with our team. The design possibilities can then be discussed based on your project requirements.",
      বাংলা: "আপনি আপনার আইডিয়া, ব্র্যান্ডিংয়ের প্রয়োজন, রেফারেন্স ছবি এবং পছন্দের মাপ আমাদের সঙ্গে শেয়ার করতে পারেন। এরপর আপনার প্রজেক্ট অনুযায়ী ডিজাইনের বিষয়গুলো আলোচনা করা যাবে।",
    },
  },
  {
    id: 5,
    category: "materials",
    question: {
      EN: "What materials are used for signage?",
      বাংলা: "সাইনেজ তৈরিতে কী ধরনের উপকরণ ব্যবহার করা হয়?",
    },
    answer: {
      EN: "Material selection depends on the sign type, design, installation environment, and project requirements. Options may include acrylic, metal, glass, LED components, and suitable printing materials.",
      বাংলা: "সাইনেজের ধরন, ডিজাইন, ইনস্টলেশনের পরিবেশ এবং প্রজেক্টের প্রয়োজন অনুযায়ী উপকরণ নির্বাচন করা হয়। প্রয়োজন অনুযায়ী অ্যাক্রিলিক, মেটাল, গ্লাস, LED কম্পোনেন্ট এবং উপযুক্ত প্রিন্টিং ম্যাটেরিয়াল ব্যবহার করা যেতে পারে।",
    },
  },
  {
    id: 6,
    category: "materials",
    question: {
      EN: "Can I provide my own design or reference?",
      বাংলা: "আমি কি নিজের ডিজাইন বা রেফারেন্স দিতে পারব?",
    },
    answer: {
      EN: "Yes. You can share your existing artwork, logo, design files, sketches, or reference images when discussing your project.",
      বাংলা: "হ্যাঁ। আপনার প্রজেক্ট নিয়ে আলোচনার সময় নিজের তৈরি আর্টওয়ার্ক, লোগো, ডিজাইন ফাইল, স্কেচ অথবা রেফারেন্স ছবি শেয়ার করতে পারেন।",
    },
  },
  {
    id: 7,
    category: "process",
    question: {
      EN: "How does the signage project process work?",
      বাংলা: "সাইনেজ তৈরির কাজ কীভাবে সম্পন্ন হয়?",
    },
    answer: {
      EN: "A typical project starts with understanding your requirements, discussing design and materials, reviewing the proposed solution, and then planning production and installation where applicable.",
      বাংলা: "সাধারণত প্রথমে আপনার প্রয়োজন বোঝা হয়, এরপর ডিজাইন ও উপকরণ নিয়ে আলোচনা করা হয়। প্রস্তাবিত সমাধান পর্যালোচনার পর প্রয়োজন অনুযায়ী উৎপাদন ও ইনস্টলেশনের পরিকল্পনা করা হয়।",
    },
  },
  {
    id: 8,
    category: "process",
    question: {
      EN: "How much does a signage project cost?",
      বাংলা: "একটি সাইনেজ তৈরি করতে কত খরচ হয়?",
    },
    answer: {
      EN: "The cost depends on the sign dimensions, materials, design complexity, lighting requirements, and installation needs. Contact our team with your project details for a quotation.",
      বাংলা: "সাইনেজের মাপ, উপকরণ, ডিজাইনের জটিলতা, লাইটিংয়ের প্রয়োজন এবং ইনস্টলেশনের ওপর খরচ নির্ভর করে। কোটেশনের জন্য আপনার প্রজেক্টের বিস্তারিত আমাদের জানান।",
    },
  },
  {
    id: 9,
    category: "installation",
    question: {
      EN: "Do you provide installation services?",
      বাংলা: "আপনারা কি ইনস্টলেশন সার্ভিস প্রদান করেন?",
    },
    answer: {
      EN: "Installation requirements can be discussed when requesting a quotation. Please share your project location and the type of signage so the team can confirm the available arrangements.",
      বাংলা: "কোটেশন চাওয়ার সময় ইনস্টলেশনের প্রয়োজনীয়তা নিয়ে আলোচনা করতে পারেন। আপনার প্রজেক্টের লোকেশন এবং সাইনেজের ধরন জানালে টিম সম্ভাব্য ব্যবস্থা সম্পর্কে নিশ্চিত করতে পারবে।",
    },
  },
  {
    id: 10,
    category: "installation",
    question: {
      EN: "What information should I provide before starting?",
      বাংলা: "কাজ শুরু করার আগে কী কী তথ্য দিতে হবে?",
    },
    answer: {
      EN: "It is helpful to provide your preferred sign type, approximate dimensions, installation location, design references, and any specific requirements. You can also share your expected timeline.",
      বাংলা: "আপনার পছন্দের সাইনেজের ধরন, আনুমানিক মাপ, ইনস্টলেশনের লোকেশন, ডিজাইনের রেফারেন্স এবং বিশেষ কোনো প্রয়োজন থাকলে সেগুলো জানানো ভালো। সম্ভাব্য সময়সীমাও জানাতে পারেন।",
    },
  },
];

const content = {
  EN: {
    eyebrow: "QUESTIONS & ANSWERS",
    heading: "Frequently Asked Questions",
    description:
      "Find straightforward answers to common questions about our signage solutions and project process.",
    showing: "Showing",
    questions: "questions",
    empty: "No questions found in this category.",
    emptyDescription: "Try selecting another category.",
    stillQuestions: "Still have questions?",
    contact: "Contact our team",
  },

  বাংলা: {
    eyebrow: "প্রশ্ন ও উত্তর",
    heading: "সাধারণ কিছু প্রশ্নের উত্তর",
    description:
      "আমাদের সাইনেজ সলিউশন এবং কাজের প্রক্রিয়া সম্পর্কে সাধারণ প্রশ্নগুলোর উত্তর এখানে খুঁজে নিন।",
    showing: "দেখানো হচ্ছে",
    questions: "টি প্রশ্ন",
    empty: "এই ক্যাটাগরিতে কোনো প্রশ্ন পাওয়া যায়নি।",
    emptyDescription: "অন্য একটি ক্যাটাগরি নির্বাচন করে দেখুন।",
    stillQuestions: "এখনো কোনো প্রশ্ন আছে?",
    contact: "আমাদের সঙ্গে যোগাযোগ করুন",
  },
};

export default function FAQAccordion() {
  const [lang, setLang] = useState("EN");
  const [activeCategory, setActiveCategory] = useState("all");
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    const savedLang = localStorage.getItem(LANGUAGE_STORAGE_KEY);

    if (savedLang === "EN" || savedLang === "বাংলা") {
      setLang(savedLang);
    }

    const handleLanguageChange = (event) => {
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

    const handleCategoryChange = (event) => {
      const nextCategory = event?.detail;

      if (
        ["all", "general", "services", "materials", "process", "installation"].includes(
          nextCategory
        )
      ) {
        setActiveCategory(nextCategory);
        setOpenId(null);
      }
    };

    window.addEventListener(
      "uttara-language-change",
      handleLanguageChange
    );

    window.addEventListener("storage", handleStorageChange);

    window.addEventListener(
      "uttara-faq-category-change",
      handleCategoryChange
    );

    return () => {
      window.removeEventListener(
        "uttara-language-change",
        handleLanguageChange
      );

      window.removeEventListener("storage", handleStorageChange);

      window.removeEventListener(
        "uttara-faq-category-change",
        handleCategoryChange
      );
    };
  }, []);

  const t = content[lang] || content.EN;

  const filteredQuestions =
    activeCategory === "all"
      ? faqData
      : faqData.filter((item) => item.category === activeCategory);

  const toggleQuestion = (id) => {
    setOpenId((previousId) => (previousId === id ? null : id));
  };

  return (
    <section
      id="faq-questions"
      className="relative overflow-hidden bg-[var(--background)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <motion.div
          key={`heading-${lang}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[var(--brand)]">
            <MessageCircleQuestion size={16} />
            {t.eyebrow}
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            {t.heading}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[var(--muted)] sm:text-base">
            {t.description}
          </p>
        </motion.div>

        {/* Question Count */}
        <div className="mb-6 flex items-center justify-between border-b border-[var(--border)] pb-5">
          <span className="text-sm font-semibold text-[var(--foreground)]">
            {t.showing}{" "}
            <span className="text-[var(--brand)]">
              {filteredQuestions.length}
            </span>{" "}
            {t.questions}
          </span>

          <span className="text-xs text-[var(--muted)]">
            {lang === "বাংলা" ? "একটি প্রশ্ন খুলুন" : "Open a question"}
          </span>
        </div>

        {/* Accordion Items */}
        <div className="space-y-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory + lang}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="space-y-3"
            >
              {filteredQuestions.length > 0 ? (
                filteredQuestions.map((item, index) => {
                  const isOpen = openId === item.id;

                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.35,
                        delay: index * 0.04,
                      }}
                      className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                        isOpen
                          ? "border-[var(--brand)] bg-[var(--surface)] shadow-lg shadow-red-500/[0.04]"
                          : "border-[var(--border)] bg-[var(--background)] hover:border-[var(--brand)]"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleQuestion(item.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-7 sm:py-6"
                      >
                        <div className="flex items-start gap-4">
                          <span
                            className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-colors duration-300 ${
                              isOpen
                                ? "bg-[var(--brand)] text-white"
                                : "bg-[var(--surface)] text-[var(--muted)]"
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
                            {item.question[lang] || item.question.EN}
                          </span>
                        </div>

                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                            isOpen
                              ? "rotate-180 border-[var(--brand)] bg-[var(--brand)] text-white"
                              : "border-[var(--border)] text-[var(--muted)]"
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
                              height: {
                                duration: 0.35,
                                ease: "easeInOut",
                              },
                              opacity: {
                                duration: 0.25,
                              },
                            }}
                            className="overflow-hidden"
                          >
                            <div className="border-t border-[var(--border)] px-5 pb-6 pt-5 sm:px-7 sm:pb-7">
                              <p className="pl-12 text-sm leading-8 text-[var(--muted)] sm:text-base">
                                {item.answer[lang] || item.answer.EN}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })
              ) : (
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-6 py-14 text-center">
                  <Search
                    size={30}
                    className="mx-auto text-[var(--muted)]"
                  />

                  <h3 className="mt-4 font-bold text-[var(--foreground)]">
                    {t.empty}
                  </h3>

                  <p className="mt-2 text-sm text-[var(--muted)]">
                    {t.emptyDescription}
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Contact Link */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-center sm:flex-row sm:text-left sm:p-8">
          <div>
            <h3 className="text-lg font-bold text-[var(--foreground)]">
              {t.stillQuestions}
            </h3>

            <p className="mt-2 text-sm text-[var(--muted)]">
              {t.description}
            </p>
          </div>

          <a
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[var(--brand)] px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-red-500/20"
          >
            {t.contact}
            <ChevronDown className="-rotate-90" size={17} />
          </a>
        </div>

      </div>
    </section>
  );
}
