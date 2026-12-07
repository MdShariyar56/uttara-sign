
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Send,
  User,
  Phone,
  Mail,
  BriefcaseBusiness,
  MessageSquareText,
  CheckCircle2,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    eyebrow: "SEND US A MESSAGE",
    heading: "Tell Us About",
    highlight: "Your Project.",
    description:
      "Share a few details about your requirements. Our team will review your inquiry and get back to you.",
    name: "Full Name",
    namePlaceholder: "Enter your full name",
    phone: "Phone Number",
    phonePlaceholder: "01XXXXXXXXX",
    email: "Email Address",
    emailPlaceholder: "you@example.com",
    service: "What Service Do You Need?",
    servicePlaceholder: "Select a service",
    services: [
      "3D & Channel Letter Signs",
      "LED & Illuminated Signs",
      "Indoor & Outdoor Signs",
      "Acrylic & Glass Signs",
      "Digital Printing & Graphics",
      "Custom Signage Solutions",
      "Other",
    ],
    details: "Project Details",
    detailsPlaceholder:
      "Tell us a little about your project, requirements, size, or ideas...",
    submit: "Send Your Inquiry",
    sending: "Sending...",
    success: "Your message has been submitted successfully.",
    error: "Something went wrong. Please try again.",
    required: "Please fill in all required fields.",
    privacy: "Your information will only be used to respond to your inquiry.",
    formTitle: "Project Inquiry",
    formSubtitle: "Let's make your idea happen.",
  },

  বাংলা: {
    eyebrow: "আমাদের মেসেজ পাঠান",
    heading: "আপনার প্রজেক্ট",
    highlight: "সম্পর্কে জানান।",
    description:
      "আপনার প্রয়োজন সম্পর্কে কিছু তথ্য আমাদের জানান। আমরা আপনার মেসেজ পর্যালোচনা করে যোগাযোগ করব।",
    name: "আপনার পুরো নাম",
    namePlaceholder: "আপনার নাম লিখুন",
    phone: "ফোন নম্বর",
    phonePlaceholder: "01XXXXXXXXX",
    email: "ইমেইল ঠিকানা",
    emailPlaceholder: "you@example.com",
    service: "কোন সার্ভিসটি প্রয়োজন?",
    servicePlaceholder: "সার্ভিস নির্বাচন করুন",
    services: [
      "3D ও চ্যানেল লেটার সাইন",
      "LED ও ইলুমিনেটেড সাইন",
      "ইনডোর ও আউটডোর সাইন",
      "অ্যাক্রিলিক ও গ্লাস সাইন",
      "ডিজিটাল প্রিন্টিং ও গ্রাফিক্স",
      "কাস্টম সাইনেজ সলিউশন",
      "অন্যান্য",
    ],
    details: "প্রজেক্টের বিস্তারিত",
    detailsPlaceholder:
      "আপনার প্রজেক্ট, প্রয়োজন, সাইজ অথবা আইডিয়া সম্পর্কে লিখুন...",
    submit: "ইনকোয়ারি পাঠান",
    sending: "পাঠানো হচ্ছে...",
    success: "আপনার মেসেজ সফলভাবে জমা হয়েছে।",
    error: "কিছু সমস্যা হয়েছে। আবার চেষ্টা করুন।",
    required: "অনুগ্রহ করে প্রয়োজনীয় তথ্য পূরণ করুন।",
    privacy: "আপনার তথ্য শুধুমাত্র ইনকোয়ারির উত্তর দেওয়ার জন্য ব্যবহার করা হবে।",
    formTitle: "প্রজেক্ট ইনকোয়ারি",
    formSubtitle: "চলুন আপনার আইডিয়াকে বাস্তবে রূপ দিই।",
  },
};

const inputClass =
  "w-full rounded-xl border border-[var(--border)] bg-[var(--background)] py-4 pl-12 pr-4 text-sm text-[var(--foreground)] outline-none transition-all duration-300 placeholder:text-[var(--muted)]/70 focus:border-[#E63946] focus:ring-4 focus:ring-[#E63946]/10";

const labelClass =
  "mb-2.5 block text-sm font-semibold text-[var(--foreground)]";

export default function ContactForm() {
  const [lang, setLang] = useState("EN");
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    details: "",
  });

  useEffect(() => {
    const savedLang = localStorage.getItem(LANGUAGE_STORAGE_KEY);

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
        event.key === LANGUAGE_STORAGE_KEY &&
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

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (status) {
      setStatus("");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const { name, phone, email, service, details } = formData;

    if (!name.trim() || !phone.trim() || !email.trim() || !service || !details.trim()) {
      setStatus("required");
      return;
    }

    setStatus("");
    setIsSubmitting(true);

    try {
      // Backend/API integration will be added here.
      // This frontend currently does not send or store the inquiry.

      await new Promise((resolve) => setTimeout(resolve, 500));

      setStatus("success");

      setFormData({
        name: "",
        phone: "",
        email: "",
        service: "",
        details: "",
      });
    } catch (error) {
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact-form"
      className="relative overflow-hidden bg-[var(--surface)] px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#E63946]/[0.05] blur-[100px]" />

      <div className="relative mx-auto grid max-w-7xl items-start gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        {/* Left Content */}
        <motion.div
          key={lang}
          initial={{ opacity: 0, x: -25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="lg:sticky lg:top-32"
        >
          <span className="text-xs font-bold tracking-[0.2em] text-[#E63946]">
            {t.eyebrow}
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
            {t.heading}

            <span className="mt-2 block text-[#E63946]">
              {t.highlight}
            </span>
          </h2>

          <p className="mt-6 max-w-md text-sm leading-8 text-[var(--muted)] sm:text-base">
            {t.description}
          </p>

          <div className="mt-10 flex items-center gap-4 border-t border-[var(--border)] pt-7">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E63946]/10 text-[#E63946]">
              <MessageSquareText size={23} />
            </div>

            <div>
              <p className="text-sm font-bold text-[var(--foreground)]">
                {t.formTitle}
              </p>

              <p className="mt-1 text-xs text-[var(--muted)]">
                {t.formSubtitle}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl border border-[var(--border)] bg-[var(--background)] p-6 shadow-xl shadow-black/[0.03] sm:p-9 lg:p-11"
        >
          <form onSubmit={handleSubmit}>
            <div className="grid gap-6 sm:grid-cols-2">
              {/* Name */}
              <div>
                <label htmlFor="contact-name" className={labelClass}>
                  {t.name}
                </label>

                <div className="relative">
                  <User
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]"
                  />

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t.namePlaceholder}
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="contact-phone" className={labelClass}>
                  {t.phone}
                </label>

                <div className="relative">
                  <Phone
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]"
                  />

                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={t.phonePlaceholder}
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="contact-email" className={labelClass}>
                  {t.email}
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]"
                  />

                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t.emailPlaceholder}
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              {/* Service */}
              <div>
                <label htmlFor="contact-service" className={labelClass}>
                  {t.service}
                </label>

                <div className="relative">
                  <BriefcaseBusiness
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]"
                  />

                  <select
                    id="contact-service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className={`${inputClass} appearance-none`}
                    required
                  >
                    <option value="" disabled>
                      {t.servicePlaceholder}
                    </option>

                    {t.services.map((service, index) => (
                      <option key={index} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Project Details */}
              <div className="sm:col-span-2">
                <label htmlFor="contact-details" className={labelClass}>
                  {t.details}
                </label>

                <div className="relative">
                  <MessageSquareText
                    size={18}
                    className="absolute left-4 top-5 text-[var(--muted)]"
                  />

                  <textarea
                    id="contact-details"
                    name="details"
                    value={formData.details}
                    onChange={handleChange}
                    placeholder={t.detailsPlaceholder}
                    rows={6}
                    className={`${inputClass} resize-none pt-4`}
                    required
                  />
                </div>
              </div>
            </div>

            {/* Status */}
            {status && (
              <div
                role="status"
                className={`mt-6 flex items-start gap-3 rounded-xl p-4 text-sm leading-6 ${
                  status === "success"
                    ? "bg-green-500/10 text-green-600"
                    : "bg-red-500/10 text-red-500"
                }`}
              >
                {status === "success" && (
                  <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
                )}

                <span>
                  {status === "success"
                    ? t.success
                    : status === "required"
                      ? t.required
                      : t.error}
                </span>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="group mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#E63946] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#d72e3b] hover:shadow-xl hover:shadow-red-500/20 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {isSubmitting ? t.sending : t.submit}

              <Send
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>

            <p className="mt-5 text-xs leading-6 text-[var(--muted)]">
              {t.privacy}
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
