
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, ArrowUpRight, MessageCircle } from "lucide-react";

const content = {
  EN: {
    eyebrow: "FREQUENTLY ASKED QUESTIONS",
    heading: "Everything You Need to Know.",
    description:
      "Find answers to common questions about shopfront signage, design options, materials and installation.",
    faqs: [
      {
        question: "What is shopfront signage?",
        answer:
          "Shopfront signage is the visual branding installed on the exterior or entrance area of a business. It helps customers identify a store and understand its brand identity.",
      },
      {
        question: "What types of shopfront signage are available?",
        answer:
          "Common options include illuminated signs, ACP shopfront panels, 3D letter signs, acrylic signage and custom storefront branding. The suitable option depends on your design and project requirements.",
      },
      {
        question: "Can shopfront signs include LED lighting?",
        answer:
          "Yes, certain shopfront signage designs can incorporate LED lighting. The lighting approach depends on the selected sign type, design and installation environment.",
      },
      {
        question: "Which materials can be used for shopfront signage?",
        answer:
          "Depending on the project, options may include ACP panels, acrylic, stainless steel, aluminium and LED components. Final material selection depends on availability and design requirements.",
      },
      {
        question: "Can I request a custom shopfront design?",
        answer:
          "Yes, you can discuss your preferred style, brand colors, dimensions and business requirements to explore a custom signage concept.",
      },
      {
        question: "How long does shopfront signage production take?",
        answer:
          "The timeline depends on design complexity, material availability, production requirements and installation arrangements. A project-specific estimate can be discussed after reviewing your requirements.",
      },
      {
        question: "Do you provide installation services?",
        answer:
          "Installation requirements can be discussed during project planning. Availability, location and installation scope should be confirmed before finalizing an order.",
      },
      {
        question: "How can I get a quotation?",
        answer:
          "You can submit a quote request with your contact details, preferred signage type, project location and basic requirements. The team can then review the information and discuss the next steps.",
      },
    ],
    bottomTitle: "Still Have Questions?",
    bottomText:
      "Tell us what you have in mind. We're ready to discuss your shopfront signage requirements.",
    button: "Talk to Our Team",
    contact: "Contact Us",
  },

  বাংলা: {
    eyebrow: "সাধারণ জিজ্ঞাসা",
    heading: "আপনার জানা প্রয়োজনীয় সবকিছু।",
    description:
      "Shopfront Signage, ডিজাইন, উপকরণ এবং ইনস্টলেশন সম্পর্কে সাধারণ কিছু প্রশ্নের উত্তর জেনে নিন।",
    faqs: [
      {
        question: "Shopfront Signage কী?",
        answer:
          "Shopfront Signage হলো কোনো ব্যবসার বাইরের অংশ বা প্রবেশপথে ব্যবহৃত ভিজ্যুয়াল ব্র্যান্ডিং। এটি গ্রাহকদের দোকান শনাক্ত করতে এবং ব্র্যান্ড পরিচিতি বুঝতে সাহায্য করে।",
      },
      {
        question: "কী কী ধরনের Shopfront Signage পাওয়া যায়?",
        answer:
          "সাধারণ অপশনগুলোর মধ্যে রয়েছে Illuminated Sign, ACP Shopfront Panel, 3D Letter Sign, Acrylic Signage এবং Custom Storefront Branding। উপযুক্ত ডিজাইন প্রজেক্টের প্রয়োজনের ওপর নির্ভর করে।",
      },
      {
        question: "Shopfront Signage-এ কি LED Lighting ব্যবহার করা যায়?",
        answer:
          "হ্যাঁ, কিছু Shopfront Signage ডিজাইনে LED Lighting যুক্ত করা যায়। তবে এটি নির্ভর করে সাইনেজের ধরন, ডিজাইন এবং ইনস্টলেশনের পরিবেশের ওপর।",
      },
      {
        question: "Shopfront Signage তৈরিতে কী কী উপকরণ ব্যবহার করা যায়?",
        answer:
          "প্রজেক্ট অনুযায়ী ACP Panel, Acrylic, Stainless Steel, Aluminium এবং LED Component ব্যবহার করা যেতে পারে। চূড়ান্ত উপকরণ নির্ভর করে ডিজাইন ও উপকরণের প্রাপ্যতার ওপর।",
      },
      {
        question: "নিজের পছন্দ অনুযায়ী কাস্টম ডিজাইন করা যাবে?",
        answer:
          "হ্যাঁ, আপনার পছন্দের স্টাইল, ব্র্যান্ড কালার, মাপ এবং ব্যবসার প্রয়োজন নিয়ে আলোচনা করে কাস্টম সাইনেজ ডিজাইনের ধারণা তৈরি করা যায়।",
      },
      {
        question: "Shopfront Signage তৈরি করতে কত সময় লাগে?",
        answer:
          "সময় নির্ভর করে ডিজাইনের জটিলতা, উপকরণের প্রাপ্যতা, উৎপাদনের কাজ এবং ইনস্টলেশনের ব্যবস্থার ওপর। প্রয়োজনীয় তথ্য পর্যালোচনার পর সম্ভাব্য সময় জানানো যায়।",
      },
      {
        question: "আপনারা কি ইনস্টলেশন সার্ভিস প্রদান করেন?",
        answer:
          "প্রজেক্ট পরিকল্পনার সময় ইনস্টলেশনের বিষয়টি আলোচনা করা যায়। অর্ডার চূড়ান্ত করার আগে সার্ভিসের প্রাপ্যতা, লোকেশন এবং কাজের পরিধি নিশ্চিত করা উচিত।",
      },
      {
        question: "কীভাবে কোটেশন নিতে পারি?",
        answer:
          "আপনার যোগাযোগের তথ্য, পছন্দের সাইনেজের ধরন, প্রজেক্টের লোকেশন এবং প্রয়োজনীয় বিবরণ দিয়ে Quote Request জমা দিতে পারেন। এরপর টিম তথ্য পর্যালোচনা করে পরবর্তী ধাপ নিয়ে আলোচনা করতে পারবে।",
      },
    ],
    bottomTitle: "এখনো কি কোনো প্রশ্ন আছে?",
    bottomText:
      "আপনার পরিকল্পনাটি আমাদের জানান। আপনার Shopfront Signage-এর প্রয়োজন নিয়ে আলোচনা করতে আমরা প্রস্তুত।",
    button: "আমাদের টিমের সাথে কথা বলুন",
    contact: "যোগাযোগ করুন",
  },
};

export default function ShopfrontSignageFAQ() {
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
    <section className="overflow-hidden bg-[var(--surface)] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-4 flex items-center justify-center gap-2"
          >
            <span className="h-[2px] w-8 bg-[var(--brand)]" />
            <span className="text-[10px] font-semibold tracking-[0.16em] text-[var(--brand)] sm:text-[11px]">
              {t.eyebrow}
            </span>
            <span className="h-[2px] w-8 bg-[var(--brand)]" />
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

          <p className="mt-5 text-sm leading-7 text-[var(--muted)] sm:text-[15px] sm:leading-8">
            {t.description}
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="mx-auto max-w-4xl space-y-3">
          {t.faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                className={`overflow-hidden rounded-xl border transition-colors duration-300 ${
                  isOpen
                    ? "border-[var(--brand)]/40 bg-[var(--background)]"
                    : "border-[var(--border)] bg-[var(--background)]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-7 sm:py-6"
                >
                  <span
                    className={`text-sm font-semibold leading-6 transition-colors duration-300 sm:text-base ${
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
                        ? "rotate-45 bg-[var(--brand)] text-white"
                        : "bg-[var(--surface)] text-[var(--muted)]"
                    }`}
                  >
                    <Plus size={18} />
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
                        <div className="mb-4 h-px w-full bg-[var(--border)]" />

                        <p className="text-sm leading-7 text-[var(--muted)] sm:leading-8">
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
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mx-auto mt-12 flex max-w-4xl flex-col justify-between gap-6 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--brand)]/10 text-[var(--brand)]">
              <MessageCircle size={21} />
            </div>

            <div>
              <h3 className="text-xl font-semibold text-[var(--foreground)] sm:text-2xl">
                {t.bottomTitle}
              </h3>

              <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                {t.bottomText}
              </p>
            </div>
          </div>

          <a
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-6 py-3.5 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#d52f3d] sm:text-sm"
          >
            {t.button}
            <ArrowUpRight size={17} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
