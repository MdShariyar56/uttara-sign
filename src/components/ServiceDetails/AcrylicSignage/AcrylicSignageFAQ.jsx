
"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, MessageCircle, ArrowUpRight } from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "FREQUENTLY ASKED QUESTIONS",
    heading: "Questions About Acrylic Signage?",
    description:
      "Find answers to some common questions about acrylic signs, materials, designs, and installation.",
    faqs: [
      {
        question: "What is acrylic signage?",
        answer:
          "Acrylic signage is made using acrylic sheets to create signs, letters, logos, and displays. It is commonly used for business branding, reception areas, storefronts, and interior spaces.",
      },
      {
        question: "What types of acrylic signs are available?",
        answer:
          "Common options include 3D acrylic letters, flat acrylic signs, illuminated acrylic signs, wall logos, and custom acrylic displays. The suitable option depends on your design and placement requirements.",
      },
      {
        question: "Can acrylic signs be customized?",
        answer:
          "Yes. Acrylic signs can be planned in different shapes, sizes, colors, thicknesses, and finishes to suit a brand's visual identity and project requirements.",
      },
      {
        question: "Are acrylic signs suitable for outdoor use?",
        answer:
          "Acrylic can be considered for selected outdoor applications. However, the material, thickness, mounting method, and environmental exposure should be evaluated before choosing an outdoor solution.",
      },
      {
        question: "Can acrylic signs include LED lighting?",
        answer:
          "Yes. Acrylic can be combined with suitable LED lighting for illuminated signage. The lighting approach depends on the design and the desired visual effect.",
      },
      {
        question: "How do I clean and maintain acrylic signs?",
        answer:
          "Use a soft microfiber cloth and a suitable gentle cleaning solution. Avoid rough materials and abrasive cleaners that may scratch the surface.",
      },
      {
        question: "How long does it take to make an acrylic sign?",
        answer:
          "The production timeline depends on the sign's size, design complexity, materials, and installation requirements. A project-specific estimate can be discussed after reviewing your requirements.",
      },
      {
        question: "How can I request a quote for acrylic signage?",
        answer:
          "You can submit your project details through our quote form. Sharing your preferred design, approximate dimensions, location, and reference images can help with the initial discussion.",
      },
    ],
    bottomTitle: "Still Have Questions?",
    bottomDescription:
      "Tell us about your signage idea. We can discuss the details and help you understand the available options.",
    contactButton: "Contact Our Team",
    quoteButton: "Request a Quote",
  },

  বাংলা: {
    eyebrow: "সাধারণ জিজ্ঞাসা",
    heading: "অ্যাক্রিলিক সাইনেজ নিয়ে প্রশ্ন আছে?",
    description:
      "অ্যাক্রিলিক সাইন, ম্যাটেরিয়াল, ডিজাইন এবং ইনস্টলেশন সম্পর্কে কিছু সাধারণ প্রশ্নের উত্তর জেনে নিন।",
    faqs: [
      {
        question: "অ্যাক্রিলিক সাইনেজ কী?",
        answer:
          "অ্যাক্রিলিক শিট ব্যবহার করে তৈরি বিভিন্ন ধরনের সাইন, লেটার, লোগো এবং ডিসপ্লেকে অ্যাক্রিলিক সাইনেজ বলা হয়। এটি সাধারণত ব্যবসায়িক ব্র্যান্ডিং, রিসেপশন, দোকানের সামনের অংশ এবং ইন্টেরিয়রে ব্যবহার করা হয়।",
      },
      {
        question: "কী কী ধরনের অ্যাক্রিলিক সাইন পাওয়া যায়?",
        answer:
          "সাধারণ ধরনগুলোর মধ্যে রয়েছে থ্রিডি অ্যাক্রিলিক লেটার, ফ্ল্যাট অ্যাক্রিলিক সাইন, ইলুমিনেটেড অ্যাক্রিলিক সাইন, ওয়াল লোগো এবং কাস্টম ডিসপ্লে। আপনার ডিজাইন ও স্থাপনের প্রয়োজন অনুযায়ী উপযুক্ত ধরন নির্বাচন করা যায়।",
      },
      {
        question: "অ্যাক্রিলিক সাইন কি কাস্টমাইজ করা যায়?",
        answer:
          "হ্যাঁ। ব্র্যান্ডের পরিচয় এবং প্রজেক্টের প্রয়োজন অনুযায়ী অ্যাক্রিলিক সাইনের আকার, মাপ, রং, পুরুত্ব এবং ফিনিশিং কাস্টমাইজ করার পরিকল্পনা করা যায়।",
      },
      {
        question: "অ্যাক্রিলিক সাইন কি বাইরে ব্যবহার করা যায়?",
        answer:
          "নির্বাচিত আউটডোর কাজে অ্যাক্রিলিক ব্যবহার করা যায়। তবে বাইরে ব্যবহারের আগে ম্যাটেরিয়াল, পুরুত্ব, মাউন্টিং পদ্ধতি এবং পরিবেশগত অবস্থার বিষয়গুলো বিবেচনা করা প্রয়োজন।",
      },
      {
        question: "অ্যাক্রিলিক সাইনে কি LED লাইট ব্যবহার করা যায়?",
        answer:
          "হ্যাঁ। ইলুমিনেটেড সাইনেজ তৈরির জন্য অ্যাক্রিলিকের সঙ্গে উপযুক্ত LED লাইট ব্যবহার করা যায়। ডিজাইন এবং কাঙ্ক্ষিত ভিজ্যুয়াল ইফেক্ট অনুযায়ী লাইটিং পদ্ধতি নির্ধারণ করা হয়।",
      },
      {
        question: "অ্যাক্রিলিক সাইন কীভাবে পরিষ্কার ও যত্ন নিতে হয়?",
        answer:
          "নরম মাইক্রোফাইবার কাপড় এবং উপযুক্ত মৃদু ক্লিনিং সলিউশন ব্যবহার করা ভালো। সারফেসে দাগ বা স্ক্র্যাচ পড়তে পারে এমন রুক্ষ কাপড় ও ঘষামাজা ক্লিনার এড়িয়ে চলুন।",
      },
      {
        question: "একটি অ্যাক্রিলিক সাইন তৈরি করতে কতদিন লাগে?",
        answer:
          "সাইনের আকার, ডিজাইনের জটিলতা, ম্যাটেরিয়াল এবং ইনস্টলেশনের প্রয়োজন অনুযায়ী সময় ভিন্ন হতে পারে। আপনার প্রজেক্টের বিস্তারিত জানার পর সম্ভাব্য সময় নিয়ে আলোচনা করা যাবে।",
      },
      {
        question: "অ্যাক্রিলিক সাইনের মূল্য জানতে কী করতে হবে?",
        answer:
          "আমাদের Quote Form-এর মাধ্যমে প্রজেক্টের তথ্য পাঠাতে পারেন। পছন্দের ডিজাইন, আনুমানিক মাপ, লোকেশন এবং রেফারেন্স ছবি দিলে প্রাথমিক আলোচনা সহজ হবে।",
      },
    ],
    bottomTitle: "এখনো কি কোনো প্রশ্ন আছে?",
    bottomDescription:
      "আপনার সাইনেজের ধারণা আমাদের জানান। বিস্তারিত আলোচনা করে সম্ভাব্য সমাধানগুলো বুঝতে সাহায্য করতে পারব।",
    contactButton: "যোগাযোগ করুন",
    quoteButton: "কোটেশন নিন",
  },
};

export default function AcrylicSignageFAQ() {
  const [lang, setLang] = useState("EN");
  const [openIndex, setOpenIndex] = useState(0);

  useEffect(() => {
    const savedLang = localStorage.getItem(LANGUAGE_STORAGE_KEY);

    if (savedLang === "EN" || savedLang === "বাংলা") {
      setLang(savedLang);
    }

    const handleLangChange = (event) => {
      const nextLang = event?.detail;

      if (nextLang === "EN" || nextLang === "বাংলা") {
        setLang(nextLang);
        setOpenIndex(0);
      }
    };

    const handleStorageChange = (event) => {
      if (
        event.key === LANGUAGE_STORAGE_KEY &&
        (event.newValue === "EN" || event.newValue === "বাংলা")
      ) {
        setLang(event.newValue);
        setOpenIndex(0);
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
    setOpenIndex((current) => (current === index ? -1 : index));
  };

  return (
    <section className="bg-[var(--background)] px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          key={`heading-${lang}`}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="text-[10px] font-semibold tracking-[0.18em] text-[var(--brand)] sm:text-[11px]">
            {t.eyebrow}
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-[1.2] tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            {t.heading}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-[15px] sm:leading-8">
            {t.description}
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <div className="mx-auto mt-14 max-w-4xl space-y-3">
          {t.faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={`${lang}-${index}`}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.04,
                }}
                className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
                  isOpen
                    ? "border-[var(--brand)]/40 bg-[var(--surface)]"
                    : "border-[var(--border)] bg-[var(--surface)]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-7 sm:py-6"
                >
                  <span
                    className={`text-sm font-semibold leading-7 transition-colors duration-300 sm:text-base ${
                      isOpen
                        ? "text-[var(--brand)]"
                        : "text-[var(--foreground)]"
                    }`}
                  >
                    {faq.question}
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
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-6 sm:px-7">
                        <div className="mb-4 h-px w-full bg-[var(--border)]" />

                        <p className="max-w-3xl text-sm leading-7 text-[var(--muted)] sm:text-[15px] sm:leading-8">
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
          transition={{ duration: 0.6 }}
          className="mt-14 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-9"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-[var(--brand)]">
                <MessageCircle size={18} />
                <span className="text-[10px] font-semibold tracking-[0.15em] sm:text-[11px]">
                  {t.eyebrow}
                </span>
              </div>

              <h3 className="mt-4 text-xl font-bold text-[var(--foreground)] sm:text-2xl">
                {t.bottomTitle}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[var(--muted)] sm:text-[15px]">
                {t.bottomDescription}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border)] px-5 py-3 text-xs font-semibold text-[var(--foreground)] transition-all duration-300 hover:border-[var(--brand)] hover:text-[var(--brand)] sm:text-sm"
              >
                {t.contactButton}
                <ArrowUpRight size={16} />
              </a>

              <a
                href="/get-a-quote"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-5 py-3 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#c92f3b] sm:text-sm"
              >
                {t.quoteButton}
                <ArrowUpRight size={16} />
              </a>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
