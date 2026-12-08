
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Printer,
  Megaphone,
  PanelsTopLeft,
  Store,
  CalendarDays,
  Monitor,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "PRINTING & BRAND COMMUNICATION",
    heading: "Print Materials That Help Your Brand Get Noticed.",
    description:
      "Digital printing and banners help communicate your brand message through clear, engaging visuals. From promotional campaigns to business displays, the right print materials make your message easier to see and understand.",
    features: [
      {
        icon: Megaphone,
        title: "Clear Visual Communication",
        description:
          "Present your message through attractive graphics, readable text, and thoughtful layouts.",
      },
      {
        icon: PanelsTopLeft,
        title: "Flexible Print Formats",
        description:
          "Explore different print formats for promotions, events, storefronts, and displays.",
      },
      {
        icon: CheckCircle2,
        title: "Consistent Brand Identity",
        description:
          "Maintain a recognizable visual style across your printed brand materials.",
      },
    ],
    applicationsEyebrow: "WHERE PRINTING WORKS",
    applicationsHeading: "Made for Different Business Needs.",
    applicationsDescription:
      "Choose print materials based on your space, message, and communication goals.",
    applications: [
      {
        icon: Megaphone,
        title: "Promotional Campaigns",
        description: "Promotional graphics, campaign visuals, and advertising materials.",
      },
      {
        icon: CalendarDays,
        title: "Events & Exhibitions",
        description: "Visual materials for events, trade shows, and special occasions.",
      },
      {
        icon: Store,
        title: "Retail & Storefronts",
        description: "Store promotions, window graphics, and business displays.",
      },
      {
        icon: Monitor,
        title: "Indoor & Outdoor Displays",
        description: "Printed visuals for indoor spaces and outdoor communication.",
      },
    ],
    note: "Available print formats and materials can be discussed according to your project requirements.",
  },

  "বাংলা": {
    eyebrow: "প্রিন্টিং ও ব্র্যান্ড কমিউনিকেশন",
    heading: "আকর্ষণীয় প্রিন্টে তুলে ধরুন আপনার ব্র্যান্ডের পরিচয়।",
    description:
      "ডিজিটাল প্রিন্টিং ও ব্যানারের মাধ্যমে সহজেই আপনার ব্র্যান্ডের বার্তা আকর্ষণীয়ভাবে তুলে ধরা যায়। প্রচারণা থেকে শুরু করে ব্যবসায়িক ডিসপ্লে—সঠিক প্রিন্ট ম্যাটেরিয়াল আপনার বার্তাকে আরও স্পষ্টভাবে উপস্থাপন করে।",
    features: [
      {
        icon: Megaphone,
        title: "স্পষ্ট ভিজ্যুয়াল কমিউনিকেশন",
        description:
          "আকর্ষণীয় গ্রাফিক্স, সহজে পড়ার উপযোগী লেখা এবং সুন্দর লেআউটে তুলে ধরুন আপনার বার্তা।",
      },
      {
        icon: PanelsTopLeft,
        title: "বিভিন্ন ধরনের প্রিন্ট ফরম্যাট",
        description:
          "প্রচারণা, ইভেন্ট, দোকান এবং ডিসপ্লের জন্য বিভিন্ন ধরনের প্রিন্ট ফরম্যাট বেছে নিন।",
      },
      {
        icon: CheckCircle2,
        title: "ব্র্যান্ডের সামঞ্জস্যপূর্ণ পরিচয়",
        description:
          "আপনার সব প্রিন্ট ম্যাটেরিয়ালে একই ধরনের ব্র্যান্ড ভিজ্যুয়াল বজায় রাখুন।",
      },
    ],
    applicationsEyebrow: "যেখানে প্রিন্টিং ব্যবহার করা হয়",
    applicationsHeading: "বিভিন্ন ব্যবসায়িক প্রয়োজনের জন্য।",
    applicationsDescription:
      "আপনার জায়গা, বার্তা এবং প্রচারণার উদ্দেশ্য অনুযায়ী প্রিন্ট ম্যাটেরিয়াল বেছে নিন।",
    applications: [
      {
        icon: Megaphone,
        title: "প্রমোশনাল ক্যাম্পেইন",
        description: "প্রচারমূলক গ্রাফিক্স, ক্যাম্পেইন ভিজ্যুয়াল এবং বিজ্ঞাপনের উপকরণ।",
      },
      {
        icon: CalendarDays,
        title: "ইভেন্ট ও প্রদর্শনী",
        description: "ইভেন্ট, ট্রেড শো এবং বিশেষ আয়োজনের জন্য ভিজ্যুয়াল ম্যাটেরিয়াল।",
      },
      {
        icon: Store,
        title: "রিটেইল ও স্টোরফ্রন্ট",
        description: "দোকানের প্রচারণা, জানালার গ্রাফিক্স এবং ব্যবসায়িক ডিসপ্লে।",
      },
      {
        icon: Monitor,
        title: "ইনডোর ও আউটডোর ডিসপ্লে",
        description: "অভ্যন্তরীণ ও বাইরের জায়গায় ব্যবহারের জন্য প্রিন্টেড ভিজ্যুয়াল।",
      },
    ],
    note: "আপনার প্রজেক্টের প্রয়োজন অনুযায়ী প্রিন্ট ফরম্যাট ও ম্যাটেরিয়াল নিয়ে আলোচনা করা যাবে।",
  },
};

export default function DigitalPrintingBannersOverview() {
  const [language, setLanguage] = useState("EN");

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
    <section
      id="digital-printing-details"
      className="relative overflow-hidden bg-[var(--background)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Introduction */}
        <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[var(--brand)]" />
              <span className="text-[10px] font-bold tracking-[0.2em] text-[var(--brand)] sm:text-[11px]">
                {t.eyebrow}
              </span>
            </div>

            <h2 className="max-w-xl text-3xl font-bold leading-[1.2] tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
              {t.heading}
            </h2>

            <div className="mt-7 flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--brand)]/10 text-[var(--brand)]">
                <Printer size={23} />
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--foreground)]">
                  {language === "বাংলা"
                    ? "ডিজিটাল প্রিন্টিং সলিউশন"
                    : "Digital Printing Solutions"}
                </p>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  {language === "বাংলা"
                    ? "আপনার বার্তা, আপনার ব্র্যান্ডের ভাষায়"
                    : "Your message, in your brand's language"}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="lg:pt-3"
          >
            <p className="text-sm leading-8 text-[var(--muted)] sm:text-[15px]">
              {t.description}
            </p>

            <div className="mt-9 space-y-6">
              {t.features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, x: 18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: index * 0.1 }}
                    className="group flex gap-4 border-b border-[var(--border)] pb-6 last:border-0"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--brand)] transition-colors duration-300 group-hover:bg-[var(--brand)] group-hover:text-white">
                      <Icon size={20} />
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-[var(--foreground)] sm:text-base">
                        {feature.title}
                      </h3>
                      <p className="mt-2 text-xs leading-6 text-[var(--muted)] sm:text-sm">
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Applications */}
        <div className="mt-24 border-t border-[var(--border)] pt-16 sm:mt-28 sm:pt-20">
          <div className="mb-10 max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[var(--brand)]" />
              <span className="text-[10px] font-bold tracking-[0.2em] text-[var(--brand)] sm:text-[11px]">
                {t.applicationsEyebrow}
              </span>
            </div>

            <h3 className="text-2xl font-bold tracking-tight text-[var(--foreground)] sm:text-3xl lg:text-4xl">
              {t.applicationsHeading}
            </h3>

            <p className="mt-4 text-sm leading-7 text-[var(--muted)] sm:text-[15px]">
              {t.applicationsDescription}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.applications.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)]/40"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--background)] text-[var(--brand)]">
                      <Icon size={21} />
                    </div>

                    <ArrowUpRight
                      size={18}
                      className="text-[var(--muted)] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--brand)]"
                    />
                  </div>

                  <h4 className="mt-7 text-sm font-bold text-[var(--foreground)] sm:text-base">
                    {item.title}
                  </h4>

                  <p className="mt-3 text-xs leading-6 text-[var(--muted)] sm:text-sm">
                    {item.description}
                  </p>

                  <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[var(--brand)] transition-all duration-500 group-hover:w-full" />
                </motion.div>
              );
            })}
          </div>

          <p className="mt-7 text-xs leading-6 text-[var(--muted)]">
            {t.note}
          </p>
        </div>
      </div>
    </section>
  );
}
