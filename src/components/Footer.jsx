"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
} from "lucide-react";

/* =========================
   FOOTER DATA (EN & BANGLA)
========================= */

const content = {
  EN: {
    topEyebrow: "Let's Work Together",
    topHeadingLine1: "Let's Make Your Brand",
    topHeadingHighlight: "Stand Out.",
    topDescription:
      "Have a signage project in mind? Let's turn your ideas into something remarkable.",
    topCta: "Get a Quotation",
    brandTaglineTitle: "Professional Signage Solutions",
    brandDescription:
      "Signs That Build Business. We create professional signage solutions that help businesses establish a strong and memorable brand presence.",
    followUs: "Follow Us",
    quickLinksTitle: "Quick Links",
    quickLinks: [
      { name: "Home", href:"/#top" },
      { name: "Services", href: "/services" },
      { name: "Our Projects", href: "/projects" },
      { name: "About Us", href: "/about" },
      { name: "Service Areas", href: "/service-areas" },
      { name: "FAQ", href: "/faq" },
      { name: "Contact Us", href: "/contact" },
    ],
    servicesTitle: "Our Services",
    services: [
      { name: "3D Channel Letters", href: "/services/3d-channel-letter-signs" },
      { name: "LED Signage", href: "/services/led-signage" },
      { name: "Acrylic Signage", href: "/services/acrylic-signage" },
      {
        name: "Stainless Steel Letters",
        href: "/services/stainless-steel-letters",
      },
      { name: "ACP Branding", href: "/services/acp-branding" },
      { name: "Shopfront Signage", href: "/services/shopfront-signage" },
      {
        name: "Office & Reception Signs",
        href: "/services/office-reception-signs",
      },
      {
        name: "Digital Printing & Banners",
        href: "/services/digital-printing-banners",
      },
      { name: "Pylon & Outdoor Signs", href: "/services/pylon-outdoor-signs" },
    ],
    contactTitle: "Get In Touch",
    contactInfo: [
      {
        icon: Phone,
        label: "Phone",
        value: "01781681828",
        href: "tel:01781681828",
      },
      {
        icon: Mail,
        label: "Email",
        value: "uttarasignbd@gmail.com",
        href: "mailto:uttarasignbd@gmail.com",
      },
      {
        icon: MapPin,
        label: "Location",
        value: "Uttara Sector 15, Near Metro Center, Dhaka, Bangladesh",
        href: null,
      },
    ],
    whatsappCta: "WhatsApp Us",
    copyright: "Uttara Sign. All Rights Reserved.",
    privacyPolicy: "Privacy Policy",
    termsConditions: "Terms & Conditions",
    contactLink: "Contact Us",
  },
  বাংলা: {
    topEyebrow: "একসাথে কাজ করি",
    topHeadingLine1: "আপনার ব্র্যান্ডকে করে তুলুন",
    topHeadingHighlight: "সবচেয়ে আলাদা।",
    topDescription:
      "আপনার কি কোনো সাইনেজ প্রজেক্টের ভাবনা আছে? চলুন আপনার আইডিয়াকে বাস্তবে রূপ দিই।",
    topCta: "কোটেশন নিন",
    brandTaglineTitle: "প্রফেশনাল সাইনএজ সলিউশনস",
    brandDescription:
      "যে সাইনেজ ব্যবসা গড়ে তোলে। আমরা এমন প্রফেশনাল সাইনেজ সলিউশন তৈরি করি যা ব্যবসায় শক্তিশালী ও স্মরণীয় ব্র্যান্ড পরিচয় গড়ে তোলে।",
    followUs: "ফলো করুন",
    quickLinksTitle: "কুইক লিংকস",
    quickLinks: [
      { name: "হোম", href:"/#top" },
      { name: "সেবাসমূহ", href: "/services" },
      { name: "আমাদের প্রজেক্ট", href: "/projects" },
      { name: "আমাদের সম্পর্কে", href: "/about" },
      { name: "সেবার এলাকা", href: "/service-areas" },
      { name: "সাধারণ জিজ্ঞাসা", href: "/faq" },
      { name: "যোগাযোগ", href: "/contact" },
    ],
    servicesTitle: "আমাদের সেবাসমূহ",
    services: [
      { name: "থ্রিডি চ্যানেল লেটারস", href: "/services/3d-channel-letters" },
      { name: "এলইডি সাইনেজ", href: "/services/led-signage" },
      { name: "অ্যাক্রিলিক সাইনেজ", href: "/services/acrylic-signage" },
      {
        name: "স্টেইনলেস স্টিল লেটারস",
        href: "/services/stainless-steel-letters",
      },
      { name: "এসিপি ব্র্যান্ডিং", href: "/services/acp-branding" },
      { name: "শপফ্রন্ট সাইনেজ", href: "/services/shopfront-signage" },
      {
        name: "অফিস ও রিসিপশন সাইনস",
        href: "/services/office-reception-signs",
      },
      {
        name: "ডিজিটাল প্রিন্টিং ও ব্যানার",
        href: "/services/digital-printing-banners",
      },
      { name: "পাইলন ও আউটডোর সাইনস", href: "/services/pylon-outdoor-signs" },
    ],
    contactTitle: "যোগাযোগ করুন",
    contactInfo: [
      {
        icon: Phone,
        label: "ফোন",
        value: "01781681828",
        href: "tel:01781681828",
      },
      {
        icon: Mail,
        label: "ইমেইল",
        value: "uttarasignbd@gmail.com",
        href: "mailto:uttarasignbd@gmail.com",
      },
      {
        icon: MapPin,
        label: "ঠিকানা",
        value: "উত্তরা সেক্টর ১৫, মেট্রো সেন্টারের নিকটে, ঢাকা, বাংলাদেশ",
        href: null,
      },
    ],
    whatsappCta: "হোয়াটসঅ্যাপ করুন",
    copyright: "উত্তরা সাইন। সর্বস্বত্ব সংরক্ষিত।",
    privacyPolicy: "প্রাইভেসি পলিসি",
    termsConditions: "শর্তাবলি",
    contactLink: "যোগাযোগ করুন",
  },
};

// Add confirmed official social profile URLs here.
const socialLinks = [
  // { name: "Facebook", href: "YOUR_FACEBOOK_URL", icon: Facebook },
  // { name: "Instagram", href: "YOUR_INSTAGRAM_URL", icon: Instagram },
  // { name: "LinkedIn", href: "YOUR_LINKEDIN_URL", icon: Linkedin },
  // { name: "YouTube", href: "YOUR_YOUTUBE_URL", icon: Youtube },
];

/* =========================
   ANIMATION VARIANTS
========================= */

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const linkVariants = {
  rest: { x: 0 },
  hover: {
    x: 5,
    transition: { duration: 0.25 },
  },
};

/* =========================
   FOOTER COMPONENT
========================= */

export default function Footer() {
  const [lang, setLang] = useState("EN");
  const [currentYear, setCurrentYear] = useState("2026");

  useEffect(() => {
    setCurrentYear(String(new Date().getFullYear()));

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
    <footer
      className="relative overflow-hidden border-t"
      style={{
        background: "var(--surface)",
        color: "var(--foreground)",
        borderColor: "var(--border)",
      }}
    >
      {/* Top Brand Line */}
      <div className="relative h-[3px] w-full overflow-hidden bg-[#E63946]/15">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="h-full w-full origin-left bg-[#E63946]"
        />
      </div>

      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full border border-[#E63946]/[0.06]" />
      <div className="pointer-events-none absolute -right-24 top-36 h-64 w-64 rounded-full border border-[#E63946]/[0.06]" />

      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10 xl:px-14">
        {/* =========================
            TOP CTA
        ========================= */}

        <motion.div
          key={`top-${lang}`}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col justify-between gap-7 border-b py-12 sm:py-16 lg:flex-row lg:items-center lg:py-20"
          style={{ borderColor: "var(--border)" }}
        >
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#E63946]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#E63946]">
                {t.topEyebrow}
              </span>
            </div>

            <h2 className="max-w-[700px] text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[46px]">
              {t.topHeadingLine1}
              <span className="block text-[#E63946]">
                {t.topHeadingHighlight}
              </span>
            </h2>

            <p
              className="mt-4 max-w-[500px] text-sm leading-7"
              style={{ color: "var(--muted)" }}
            >
              {t.topDescription}
            </p>
          </div>

          <motion.div whileHover={{ y: -4 }} whileTap={{ scale: 0.97 }}>
            <Link
              href="/get-a-quote"
              className="group inline-flex items-center gap-4 rounded-lg bg-[#E63946] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#E63946]/10 transition-all duration-300 hover:bg-[#c92e3a] hover:shadow-xl hover:shadow-[#E63946]/20"
            >
              {t.topCta}

              <ArrowUpRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </motion.div>
        </motion.div>

        {/* =========================
            FOOTER MAIN CONTENT
        ========================= */}

        <motion.div
          key={`main-${lang}`}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:py-16"
        >
          {/* BRAND COLUMN */}
          <motion.div variants={itemVariants} className="lg:col-span-4">
            {/* Original Logo */}
            <Link
              
              href="/#top" 
              aria-label="Go to homepage"
              className="inline-flex"
            >
              {/* Black logo for Light Mode */}
              <img
                src="/uttara-sign-logo-light-hd.webp"
                alt="Uttara Sign"
                className="block h-auto w-[165px] object-contain dark:hidden"
              />

              {/* White logo for Dark Mode */}
              <img
                src="/uttara-sign-logo-dark-hd.webp"
                alt="Uttara Sign"
                className="hidden h-auto w-[165px] object-contain dark:block"
              />
            </Link>

            <h3 className="mt-7 text-base font-bold">{t.brandTaglineTitle}</h3>

            <p
              className="mt-4 max-w-[340px] text-sm leading-7"
              style={{ color: "var(--muted)" }}
            >
              {t.brandDescription}
            </p>

            {/* Social Media */}
            {socialLinks.length > 0 && (
              <div className="mt-8">
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em]">
                  {t.followUs}
                </p>

                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;

                    return (
                      <motion.a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.name}
                        whileHover={{ y: -5, scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex h-10 w-10 items-center justify-center rounded-lg border transition-colors duration-300 hover:border-[#E63946] hover:bg-[#E63946] hover:text-white"
                        style={{ borderColor: "var(--border)" }}
                      >
                        <Icon size={18} />
                      </motion.a>
                    );
                  })}
                </div>
              </div>
            )}
          </motion.div>

          {/* QUICK LINKS */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <h3 className="mb-7 text-sm font-bold">{t.quickLinksTitle}</h3>

            <ul className="space-y-4">
              {t.quickLinks.map((link) => (
                <motion.li
                  key={link.href}
                  variants={linkVariants}
                  initial="rest"
                  whileHover="hover"
                >
                  <Link
                    href={link.href}
                    className="group flex w-fit items-center gap-2 text-sm transition-colors duration-300 hover:text-[#E63946]"
                    style={{ color: "var(--muted)" }}
                  >
                    <span className="h-1 w-1 rounded-full bg-[#E63946] opacity-0 transition-opacity group-hover:opacity-100" />
                    {link.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* SERVICES */}
          <motion.div variants={itemVariants} className="lg:col-span-3">
            <h3 className="mb-7 text-sm font-bold">{t.servicesTitle}</h3>

            <ul className="space-y-4">
              {t.services.map((service) => (
                <motion.li
                  key={service.href}
                  variants={linkVariants}
                  initial="rest"
                  whileHover="hover"
                >
                  <Link
                    href={service.href}
                    className="group flex w-fit items-center gap-2 text-sm transition-colors duration-300 hover:text-[#E63946]"
                    style={{ color: "var(--muted)" }}
                  >
                    <span className="h-1 w-1 rounded-full bg-[#E63946] opacity-0 transition-opacity group-hover:opacity-100" />
                    {service.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* CONTACT */}
          <motion.div variants={itemVariants} className="lg:col-span-3">
            <h3 className="mb-7 text-sm font-bold">{t.contactTitle}</h3>

            <div className="space-y-6">
              {t.contactInfo.map((item) => {
                const Icon = item.icon;

                const contactContent = (
                  <div className="group flex items-start gap-4">
                    <motion.span
                      whileHover={{ scale: 1.1, rotate: -5 }}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E63946]/10 text-[#E63946] transition-colors duration-300 group-hover:bg-[#E63946] group-hover:text-white"
                    >
                      <Icon size={19} />
                    </motion.span>

                    <span className="min-w-0">
                      <span
                        className="block text-xs"
                        style={{ color: "var(--muted)" }}
                      >
                        {item.label}
                      </span>

                      <span className="mt-2 block text-sm font-medium leading-6 transition-colors group-hover:text-[#E63946]">
                        {item.value}
                      </span>
                    </span>
                  </div>
                );

                return (
                  <div key={item.label}>
                    {item.href ? (
                      <a href={item.href} className="block">
                        {contactContent}
                      </a>
                    ) : (
                      contactContent
                    )}
                  </div>
                );
              })}
            </div>

            {/* WhatsApp */}
            <motion.a
              href="https://wa.me/8801781681828"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
              className="group mt-8 inline-flex items-center gap-3 rounded-lg border px-5 py-3.5 text-sm font-semibold transition-all duration-300 hover:border-[#E63946] hover:bg-[#E63946] hover:text-white"
              style={{ borderColor: "var(--border)" }}
            >
              <MessageCircle
                size={18}
                className="text-[#E63946] transition-colors group-hover:text-white"
              />

              {t.whatsappCta}

              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </motion.a>
          </motion.div>
        </motion.div>

        {/* =========================
            BOTTOM FOOTER
        ========================= */}

        <motion.div
          key={`bottom-${lang}`}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-between gap-5 border-t py-7 md:flex-row md:items-center"
          style={{ borderColor: "var(--border)" }}
        >
          <p className="text-xs leading-6" style={{ color: "var(--muted)" }}>
            © {currentYear} {t.copyright}
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href="/privacy-policy"
              className="text-xs transition-colors hover:text-[#E63946]"
              style={{ color: "var(--muted)" }}
            >
              {t.privacyPolicy}
            </Link>

            <Link
              href="/terms-and-conditions"
              className="text-xs transition-colors hover:text-[#E63946]"
              style={{ color: "var(--muted)" }}
            >
              {t.termsConditions}
            </Link>

            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 text-xs font-semibold transition-colors hover:text-[#E63946]"
            >
              {t.contactLink}

              <ArrowRight
                size={14}
                className="text-[#E63946] transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}