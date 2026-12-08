
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "WHAT WE OFFER",
    heading: "Signage Solutions for Every Business.",
    description:
      "Explore our range of signage and branding solutions, designed to help businesses build a strong and recognizable identity.",
    button: "Explore Service",
    services: [
      {
        title: "3D Channel Letters",
        description:
          "Give your brand a distinctive dimensional appearance with custom 3D channel letter signage.",
        image:
          "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
        href: "/services/3d-channel-letter-signs",
        tag: "01",
      },
      {
        title: "LED Signage",
        description:
          "Create eye-catching illuminated signage that helps your business stand out day and night.",
        image:
          "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1000&q=85",
        href: "/services/led-signage",
        tag: "02",
      },
      {
        title: "Acrylic Signage",
        description:
          "Bring a clean and modern appearance to your brand with versatile acrylic sign solutions.",
        image:
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85",
        href: "/services/acrylic-signage",
        tag: "03",
      },
      {
        title: "Stainless Steel Letters",
        description:
          "Create a refined brand presence with elegant lettering and metallic finishes.",
        image:
          "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=85",
        href: "/services/stainless-steel-letters",
        tag: "04",
      },
      {
        title: "ACP Branding",
        description:
          "Enhance building exteriors and commercial spaces with modern ACP branding solutions.",
        image:
          "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1000&q=85",
        href: "/services/acp-branding",
        tag: "05",
      },
      {
        title: "Shopfront Signage",
        description:
          "Build a memorable storefront identity that makes your business easier to recognize.",
        image:
          "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=85",
        href: "/services/shopfront-signage",
        tag: "06",
      },
      {
        title: "Office & Reception Signs",
        description:
          "Give your workplace a professional identity with reception, office, and directional signs.",
        image:
          "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
        href: "/services/office-reception-signs",
        tag: "07",
      },
      {
        title: "Digital Printing & Banners",
        description:
          "Communicate your message through promotional graphics, banners, posters, and prints.",
        image:
          "https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?auto=format&fit=crop&w=1000&q=85",
        href: "/services/digital-printing-banners",
        tag: "08",
      },
      {
        title: "Pylon & Outdoor Signs",
        description:
          "Improve outdoor visibility with freestanding signs and location-focused branding.",
        image:
          "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1000&q=85",
        href: "/services/pylon-outdoor-signs",
        tag: "09",
      },
    ],
  },

  "বাংলা": {
    eyebrow: "আমাদের সার্ভিস",
    heading: "প্রতিটি ব্যবসার জন্য সাইনেজ সমাধান।",
    description:
      "আপনার ব্যবসার স্বতন্ত্র পরিচিতি ও ব্র্যান্ডিং আরও আকর্ষণীয় করে তুলতে আমাদের বিভিন্ন সাইনেজ ও ব্র্যান্ডিং সমাধান দেখুন।",
    button: "বিস্তারিত দেখুন",
    services: [
      {
        title: "3D চ্যানেল লেটার",
        description:
          "কাস্টম 3D চ্যানেল লেটার সাইনেজের মাধ্যমে আপনার ব্র্যান্ডকে দিন আকর্ষণীয় ত্রিমাত্রিক পরিচিতি।",
        image:
          "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
        href: "/services/3d-channel-letter-signs",
        tag: "01",
      },
      {
        title: "LED সাইনেজ",
        description:
          "দিন ও রাত উভয় সময়ে আপনার ব্যবসাকে দৃশ্যমান করতে তৈরি করুন আকর্ষণীয় আলোকিত সাইনেজ।",
        image:
          "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1000&q=85",
        href: "/services/led-signage",
        tag: "02",
      },
      {
        title: "অ্যাক্রিলিক সাইনেজ",
        description:
          "বিভিন্ন ধরনের অ্যাক্রিলিক সাইন সলিউশনের মাধ্যমে ব্র্যান্ডে আনুন আধুনিক ও পরিপাটি লুক।",
        image:
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85",
        href: "/services/acrylic-signage",
        tag: "03",
      },
      {
        title: "স্টেইনলেস স্টিল লেটার",
        description:
          "মেটালিক ফিনিশ ও সুন্দর লেটারিংয়ের মাধ্যমে তৈরি করুন মার্জিত ব্র্যান্ড পরিচিতি।",
        image:
          "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=85",
        href: "/services/stainless-steel-letters",
        tag: "04",
      },
      {
        title: "ACP ব্র্যান্ডিং",
        description:
          "আধুনিক ACP ব্র্যান্ডিংয়ের মাধ্যমে ভবনের বাইরের অংশ ও বাণিজ্যিক স্থানকে দিন নতুন রূপ।",
        image:
          "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1000&q=85",
        href: "/services/acp-branding",
        tag: "05",
      },
      {
        title: "শপফ্রন্ট সাইনেজ",
        description:
          "আপনার ব্যবসার জন্য তৈরি করুন আকর্ষণীয় স্টোরফ্রন্ট পরিচিতি, যা সহজেই নজরে আসে।",
        image:
          "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=85",
        href: "/services/shopfront-signage",
        tag: "06",
      },
      {
        title: "অফিস ও রিসেপশন সাইন",
        description:
          "রিসেপশন, অফিস ও দিকনির্দেশক সাইনের মাধ্যমে কর্মস্থলে তৈরি করুন পেশাদার পরিচিতি।",
        image:
          "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
        href: "/services/office-reception-signs",
        tag: "07",
      },
      {
        title: "ডিজিটাল প্রিন্টিং ও ব্যানার",
        description:
          "ব্যানার, পোস্টার ও প্রমোশনাল গ্রাফিক্সের মাধ্যমে আপনার বার্তা পৌঁছে দিন সবার কাছে।",
        image:
          "https://images.unsplash.com/photo-1562654501-a0ccc0fc3fb1?auto=format&fit=crop&w=1000&q=85",
        href: "/services/digital-printing-banners",
        tag: "08",
      },
      {
        title: "পাইলন ও আউটডোর সাইন",
        description:
          "ফ্রিস্ট্যান্ডিং সাইন ও আউটডোর ব্র্যান্ডিংয়ের মাধ্যমে ব্যবসার দৃশ্যমানতা বাড়ান।",
        image:
          "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1000&q=85",
        href: "/services/pylon-outdoor-signs",
        tag: "09",
      },
    ],
  },
};

export default function ServiceCategories() {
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
      id="service-categories"
      className="relative overflow-hidden bg-[var(--background)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-12 max-w-2xl"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-[2px] w-8 bg-[var(--brand)]" />

            <span className="text-[10px] font-bold tracking-[0.2em] text-[var(--brand)] sm:text-[11px]">
              {t.eyebrow}
            </span>
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            {t.heading}
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-[var(--muted)] sm:text-[15px]">
            {t.description}
          </p>
        </motion.div>

        {/* Service Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.map((service, index) => (
            <motion.article
              key={service.href}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.55, delay: (index % 3) * 0.08 }}
              className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)]/40 hover:shadow-xl"
            >
              {/* Image */}
              <Link
                href={service.href}
                className="relative block h-[220px] overflow-hidden sm:h-[230px]"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

                <span className="absolute left-5 top-5 rounded-full border border-white/25 bg-black/25 px-3 py-1.5 text-[9px] font-bold tracking-wider text-white backdrop-blur-md">
                  {service.tag}
                </span>

                <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:border-[var(--brand)] group-hover:bg-[var(--brand)]">
                  <ArrowUpRight size={19} />
                </span>
              </Link>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-base font-bold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)] sm:text-lg">
                  {service.title}
                </h3>

                <p className="mt-3 min-h-[72px] text-xs leading-7 text-[var(--muted)] sm:text-sm">
                  {service.description}
                </p>

                <div className="mt-5 border-t border-[var(--border)] pt-5">
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[var(--foreground)] transition-colors duration-300 hover:text-[var(--brand)] sm:text-sm"
                  >
                    {t.button}
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex flex-col gap-3 border-l-2 border-[var(--brand)] pl-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-3">
            <Sparkles size={19} className="shrink-0 text-[var(--brand)]" />
            <p className="text-sm font-semibold text-[var(--foreground)]">
              {language === "EN"
                ? "One place for your signage and branding needs."
                : "আপনার সাইনেজ ও ব্র্যান্ডিংয়ের জন্য এক ঠিকানা।"}
            </p>
          </div>

          <Link
            href="/get-a-quote"
            className="inline-flex items-center gap-2 text-xs font-bold text-[var(--brand)] transition-all hover:gap-3 sm:text-sm"
          >
            {language === "EN" ? "Request a Quote" : "কোটেশন অনুরোধ করুন"}
            <ArrowUpRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
