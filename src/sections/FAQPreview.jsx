"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  Plus,
  MessageCircle,
} from "lucide-react";

const content = {
  EN: {
    eyebrow: "Got Questions?",
    headingLine1: "Frequently Asked",
    headingHighlight: "Questions.",
    description:
      "Have questions about signage materials, designs, installation or project timelines? Find helpful information below or contact our team directly.",
    cardTitle: "Still Have Questions?",
    cardDescription:
      "Our team is available to discuss your signage requirements and help you understand the next steps.",
    contactCta: "Contact Our Team",
    whatsappCta: "Chat on WhatsApp",
    moreLink: "Explore More Information",
    faqs: [
      {
        number: "01",
        question: "What types of signage do you offer?",
        answer:
          "Uttara Sign offers a range of signage solutions, including 3D Channel Letters, LED Signage, Acrylic Signage, Stainless Steel Letters, ACP Branding, Shopfront Signage, Office Signs, Digital Printing and Outdoor Signs.",
      },
      {
        number: "02",
        question: "What materials are available for signage?",
        answer:
          "Material options depend on the signage type and project requirements. Contact our team to discuss suitable materials, finishes and specifications for your project.",
      },
      {
        number: "03",
        question: "Can signage be customized to my brand?",
        answer:
          "You can discuss your brand identity, preferred design, colors and signage requirements with our team. Customization options will be assessed according to your project.",
      },
      {
        number: "04",
        question: "Do you provide illuminated and LED signs?",
        answer:
          "LED Signage is one of our listed service categories. Contact us to discuss the available lighting options and specifications for your project.",
      },
      {
        number: "05",
        question: "Do you offer site visits and installation?",
        answer:
          "Site visits and installation are primarily focused on Dhaka. The requirements and feasibility of each project are discussed during consultation.",
      },
      {
        number: "06",
        question: "Do you accept projects outside Dhaka?",
        answer:
          "Yes. We welcome inquiries from across Bangladesh. Delivery and installation outside Dhaka are confirmed on a project-by-project basis.",
      },
      {
        number: "07",
        question: "How long does a signage project take?",
        answer:
          "Project timelines depend on the signage type, size, design, materials and installation requirements. A timeline can be discussed after reviewing your project.",
      },
      {
        number: "08",
        question: "How can I request a quotation?",
        answer:
          "You can submit your project details through our Get a Quote form or contact us through WhatsApp. Sharing your location, signage type and project requirements will help us understand your needs.",
      },
    ],
  },
  বাংলা: {
    eyebrow: "কোনো প্রশ্ন আছে?",
    headingLine1: "সচরাচর জিজ্ঞাসিত",
    headingHighlight: "প্রশ্নাবলি।",
    description:
      "সাইনেজের ম্যাটেরিয়াল, ডিজাইন, ইনস্টলেশন বা প্রজেক্টের সময়সীমা নিয়ে প্রশ্ন আছে? নিচে সহায়ক তথ্য দেখুন অথবা সরাসরি আমাদের টিমের সাথে যোগাযোগ করুন।",
    cardTitle: "তবুও কি প্রশ্ন আছে?",
    cardDescription:
      "আপনার সাইনেজের চাহিদা নিয়ে আলোচনা করতে এবং পরবর্তী ধাপগুলো বুঝতে আমাদের টিম প্রস্তুত আছে।",
    contactCta: "আমাদের টিমের সাথে যোগাযোগ করুন",
    whatsappCta: "হোয়াটসঅ্যাপে চ্যাট করুন",
    moreLink: "আরও তথ্য দেখুন",
    faqs: [
      {
        number: "০১",
        question: "আপনারা কী কী ধরনের সাইনেজ অফার করেন?",
        answer:
          "উত্তরা সাইন বিভিন্ন ধরনের সাইনেজ সমাধান দেয়—এর মধ্যে রয়েছে থ্রিডি চ্যানেল লেটারস, এলইডি সাইনেজ, অ্যাক্রিলিক সাইনেজ, স্টেইনলেস স্টিল লেটারস, এসিপি ব্র্যান্ডিং, শপফ্রন্ট সাইনেজ, অফিস সাইনস, ডিজিটাল প্রিন্টিং এবং আউটডোর সাইনস।",
      },
      {
        number: "০২",
        question: "সাইনেজের জন্য কী কী ম্যাটেরিয়াল পাওয়া যায়?",
        answer:
          "ম্যাটেরিয়ালের অপশন সাইনেজের ধরন ও প্রজেক্টের চাহিদার ওপর নির্ভর করে। আপনার প্রজেক্টের জন্য মানানসই ম্যাটেরিয়াল, ফিনিশ ও স্পেসিফিকেশন নিয়ে আলোচনা করতে আমাদের টিমের সাথে যোগাযোগ করুন।",
      },
      {
        number: "০৩",
        question: "সাইনেজ কি আমার ব্র্যান্ড অনুযায়ী কাস্টমাইজ করা যাবে?",
        answer:
          "আপনি আমাদের টিমের সাথে আপনার ব্র্যান্ড আইডেন্টিটি, পছন্দের ডিজাইন, কালার এবং সাইনেজের চাহিদা নিয়ে আলোচনা করতে পারেন। প্রজেক্ট অনুযায়ী কাস্টমাইজেশনের অপশন যাচাই করা হয়।",
      },
      {
        number: "০৪",
        question: "আপনারা কি আলোকিত এবং এলইডি সাইন দেন?",
        answer:
          "এলইডি সাইনেজ আমাদের অন্যতম প্রধান সার্ভিস ক্যাটাগরি। আপনার প্রজেক্টের জন্য লাইটিং অপশন ও স্পেসিফিকেশন জানতে আমাদের সাথে যোগাযোগ করুন।",
      },
      {
        number: "০৫",
        question: "আপনারা কি সাইট ভিজিট ও ইনস্টলেশন সেবা দেন?",
        answer:
          "সাইট ভিজিট ও ইনস্টলেশন মূলত ঢাকা-কেন্দ্রিক। প্রতিটি প্রজেক্টের চাহিদা ও সম্ভাব্যতা পরামর্শের সময় আলোচনা করা হয়।",
      },
      {
        number: "০৬",
        question: "আপনারা কি ঢাকার বাইরের প্রজেক্ট গ্রহণ করেন?",
        answer:
          "হ্যাঁ। আমরা সারা বাংলাদেশ থেকে inquiry গ্রহণ করি। ঢাকার বাইরে ডেলিভারি ও ইনস্টলেশন প্রজেক্ট অনুযায়ী নিশ্চিত করা হয়।",
      },
      {
        number: "০৭",
        question: "একটি সাইনেজ প্রজেক্ট শেষ হতে কতদিন সময় লাগে?",
        answer:
          "প্রজেক্টের সময়সীমা সাইনেজের ধরন, সাইজ, ডিজাইন, ম্যাটেরিয়াল এবং ইনস্টলেশনের চাহিদার ওপর নির্ভর করে। প্রজেক্ট পর্যালোচনার পর সময়সীমা নিয়ে আলোচনা করা যায়।",
      },
      {
        number: "০৮",
        question: "আমি কীভাবে কোটেশনের জন্য অনুরোধ করতে পারি?",
        answer:
          "আপনি আমাদের Get a Quote ফর্মের মাধ্যমে প্রজেক্টের বিস্তারিত পাঠাতে পারেন অথবা WhatsApp-এ যোগাযোগ করতে পারেন। আপনার লোকেশন, সাইনেজের ধরন ও চাহিদা জানালে আমাদের বুঝতে সুবিধা হয়।",
      },
    ],
  },
};

export default function FAQPreview() {
  const [lang, setLang] = useState("EN");
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const savedLang = localStorage.getItem("uttara-language");
    if (savedLang === "EN" || savedLang === "বাংলা") {
      setLang(savedLang);
    }

    const handleLangChange = (event) => {
      const nextLang = event?.detail;
      if (nextLang === "EN" || nextLang === "বাংলা") {
        setLang(nextLang);
      }
    };

    const handleStorageChange = (event) => {
      if (
        event.key === "uttara-language" &&
        (event.newValue === "EN" || event.newValue === "বাংলা")
      ) {
        setLang(event.newValue);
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

  return (
    <section
      id="faq"
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28"
      style={{
        background: "var(--background)",
        color: "var(--foreground)",
      }}
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 xl:px-14">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-20">
          {/* Left Content */}
          <motion.div
            key={`left-${lang}`}
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-[#E63946]" />

              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#E63946]">
                {t.eyebrow}
              </span>
            </div>

            <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[52px]">
              {t.headingLine1}
              <span className="block text-[#E63946]">{t.headingHighlight}</span>
            </h2>

            <p
              className="mt-6 max-w-[460px] text-sm leading-7 sm:text-base"
              style={{ color: "var(--muted)" }}
            >
              {t.description}
            </p>

            {/* Contact Card */}
            <div
              className="mt-10 overflow-hidden rounded-xl border p-6 sm:p-8"
              style={{
                background: "var(--surface)",
                borderColor: "var(--border)",
              }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E63946]/10 text-[#E63946]">
                <MessageCircle size={24} />
              </div>

              <h3 className="mt-6 text-xl font-bold">{t.cardTitle}</h3>

              <p
                className="mt-3 text-sm leading-6"
                style={{ color: "var(--muted)" }}
              >
                {t.cardDescription}
              </p>

              <div className="mt-7 flex flex-col gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#E63946] px-5 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-1 hover:bg-[#c92e3a]"
                >
                  {t.contactCta}
                  <ArrowUpRight size={18} />
                </Link>

                <a
                  href="https://wa.me/8801781681828"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-md border px-5 py-3.5 text-sm font-semibold transition-colors hover:border-[#E63946] hover:text-[#E63946]"
                  style={{ borderColor: "var(--border)" }}
                >
                  {t.whatsappCta}
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </div>

            {/* More Questions */}
            <Link
              href="/faq"
              className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:text-[#E63946]"
            >
              {t.moreLink}
              <ArrowRight
                size={17}
                className="text-[#E63946] transition-transform group-hover:translate-x-1"
              />
            </Link>
          </motion.div>

          {/* Right FAQ Accordion */}
          <motion.div
            key={`right-${lang}`}
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-7"
          >
            <div className="space-y-3">
              {t.faqs.map((faq, index) => {
                const isOpen = activeIndex === index;

                return (
                  <div
                    key={`${lang}-${faq.number}`}
                    className="overflow-hidden rounded-xl border transition-colors duration-300"
                    style={{
                      background: "var(--surface)",
                      borderColor: isOpen ? "#E63946" : "var(--border)",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveIndex(isOpen ? -1 : index)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${index}`}
                      id={`faq-question-${index}`}
                      className="flex w-full items-center justify-between gap-5 p-5 text-left sm:p-6"
                    >
                      <div className="flex items-center gap-4">
                        <span
                          className={`text-xs font-bold tracking-widest ${
                            isOpen ? "text-[#E63946]" : "text-[var(--muted)]"
                          }`}
                        >
                          {faq.number}
                        </span>

                        <span className="text-sm font-bold leading-6 sm:text-base">
                          {faq.question}
                        </span>
                      </div>

                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                          isOpen
                            ? "rotate-45 bg-[#E63946] text-white"
                            : "bg-[var(--background)] text-[var(--foreground)]"
                        }`}
                      >
                        <Plus size={19} />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-answer-${index}`}
                          role="region"
                          aria-labelledby={`faq-question-${index}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            height: {
                              duration: 0.3,
                              ease: "easeInOut",
                            },
                            opacity: { duration: 0.2 },
                          }}
                          className="overflow-hidden"
                        >
                          <div className="ml-[43px] border-t px-5 pb-6 pt-4 sm:ml-[48px] sm:px-6">
                            <p
                              className="text-sm leading-7"
                              style={{ color: "var(--muted)" }}
                            >
                              {faq.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}