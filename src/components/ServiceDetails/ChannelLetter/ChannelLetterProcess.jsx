
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  MessageCircle,
  PencilRuler,
  Layers3,
  Hammer,
  Truck,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "HOW WE WORK",
    heading: "From First Idea to Final Installation.",
    description:
      "A clear and organized process helps turn your signage idea into a finished visual solution.",
    steps: [
      {
        number: "01",
        title: "Initial Discussion",
        description:
          "We understand your brand, requirements, location and the purpose of your signage.",
        icon: MessageCircle,
        label: "DISCOVER",
      },
      {
        number: "02",
        title: "Design & Planning",
        description:
          "We explore suitable design concepts, dimensions, materials and lighting options.",
        icon: PencilRuler,
        label: "PLAN",
      },
      {
        number: "03",
        title: "Material Selection",
        description:
          "We discuss suitable materials and finishing options based on your project needs.",
        icon: Layers3,
        label: "SELECT",
      },
      {
        number: "04",
        title: "Production",
        description:
          "The approved signage concept moves into fabrication with attention to its details.",
        icon: Hammer,
        label: "CREATE",
      },
      {
        number: "05",
        title: "Delivery & Installation",
        description:
          "The completed signage is prepared for delivery and installation according to the project plan.",
        icon: Truck,
        label: "DELIVER",
      },
    ],
    bottomTitle: "A process built around your project.",
    bottomDescription:
      "Every signage project is different. The exact timeline and workflow depend on design, materials and installation requirements.",
    cta: "Start your project",
  },

  বাংলা: {
    eyebrow: "আমাদের কাজের পদ্ধতি",
    heading: "প্রথম ধারণা থেকে চূড়ান্ত ইনস্টলেশন।",
    description:
      "একটি সুপরিকল্পিত প্রক্রিয়ার মাধ্যমে আপনার সাইনেজের ধারণাকে বাস্তব রূপ দেওয়ার চেষ্টা করি।",
    steps: [
      {
        number: "০১",
        title: "প্রাথমিক আলোচনা",
        description:
          "আপনার ব্র্যান্ড, প্রয়োজন, লোকেশন এবং সাইনেজের উদ্দেশ্য সম্পর্কে বিস্তারিত জানি।",
        icon: MessageCircle,
        label: "আলোচনা",
      },
      {
        number: "০২",
        title: "ডিজাইন ও পরিকল্পনা",
        description:
          "উপযুক্ত ডিজাইন, সাইজ, উপকরণ এবং লাইটিংয়ের সম্ভাব্য অপশন নিয়ে কাজ করি।",
        icon: PencilRuler,
        label: "পরিকল্পনা",
      },
      {
        number: "০৩",
        title: "উপকরণ নির্বাচন",
        description:
          "আপনার প্রজেক্টের প্রয়োজন অনুযায়ী উপযুক্ত উপকরণ ও ফিনিশিং নিয়ে আলোচনা করি।",
        icon: Layers3,
        label: "নির্বাচন",
      },
      {
        number: "০৪",
        title: "প্রস্তুতকরণ",
        description:
          "অনুমোদিত ডিজাইন অনুযায়ী প্রয়োজনীয় খুঁটিনাটি বিবেচনা করে সাইনেজ তৈরি করা হয়।",
        icon: Hammer,
        label: "তৈরি",
      },
      {
        number: "০৫",
        title: "ডেলিভারি ও ইনস্টলেশন",
        description:
          "প্রজেক্টের পরিকল্পনা অনুযায়ী তৈরি সাইনেজ ডেলিভারি ও ইনস্টলেশনের জন্য প্রস্তুত করা হয়।",
        icon: Truck,
        label: "সম্পন্ন",
      },
    ],
    bottomTitle: "আপনার প্রজেক্টকে কেন্দ্র করেই আমাদের কাজ।",
    bottomDescription:
      "প্রতিটি সাইনেজ প্রজেক্ট আলাদা। ডিজাইন, উপকরণ এবং ইনস্টলেশনের প্রয়োজন অনুযায়ী কাজের সময় ও ধাপ নির্ধারিত হয়।",
    cta: "প্রজেক্ট শুরু করুন",
  },
};

export default function ChannelLetterProcess() {
  const [lang, setLang] = useState("EN");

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
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-5 flex items-center justify-center gap-3"
          >
            <span className="h-[2px] w-8 bg-[var(--brand)]" />
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--brand)]">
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

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[var(--muted)] md:text-base"
          >
            {t.description}
          </motion.p>
        </div>

        {/* Process Timeline */}
        <div className="relative">

          {/* Desktop Connecting Line */}
          <div className="absolute left-[10%] right-[10%] top-10 hidden h-px bg-[var(--border)] lg:block" />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {t.steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.article
                  key={step.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.1,
                  }}
                  className="group relative rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-[var(--brand)] hover:shadow-xl hover:shadow-black/5"
                >
                  {/* Icon */}
                  <div className="relative z-10 mb-8 flex items-center justify-between">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] transition-all duration-300 group-hover:border-[var(--brand)] group-hover:bg-[var(--brand)] group-hover:text-white">
                      <Icon size={27} strokeWidth={1.6} />
                    </div>

                    <span className="text-sm font-bold tracking-wider text-[var(--muted)] transition-colors duration-300 group-hover:text-[var(--brand)]">
                      {step.number}
                    </span>
                  </div>

                  {/* Label */}
                  <span className="mb-3 inline-flex rounded-full bg-[var(--surface)] px-3 py-1 text-[10px] font-bold tracking-[0.15em] text-[var(--brand)]">
                    {step.label}
                  </span>

                  {/* Title */}
                  <h3 className="mb-3 text-lg font-bold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)]">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm leading-7 text-[var(--muted)]">
                    {step.description}
                  </p>

                  {/* Bottom Accent */}
                  <div className="mt-7 h-[2px] w-8 bg-[var(--border)] transition-all duration-300 group-hover:w-full group-hover:bg-[var(--brand)]" />
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 flex flex-col gap-6 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 md:mt-20 md:flex-row md:items-center md:justify-between md:p-9"
        >
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-2 text-[var(--brand)]">
              <CheckCircle2 size={19} />
              <span className="text-xs font-bold uppercase tracking-[0.16em]">
                {lang === "বাংলা" ? "আমাদের প্রতিশ্রুতি" : "OUR APPROACH"}
              </span>
            </div>

            <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">
              {t.bottomTitle}
            </h3>

            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              {t.bottomDescription}
            </p>
          </div>

          <a
            href="/get-a-quote"
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[var(--brand)] px-6 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-red-500/20"
          >
            {t.cta}
            <ArrowUpRight size={18} />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
