
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ClipboardList,
  User,
  Mail,
  Phone,
  Building2,
  MapPin,
  MessageSquare,
  Wallet,
  Clock3,
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
  EN: {
    badge: "TELL US ABOUT YOUR PROJECT",
    heading: "Let's Discuss Your Project.",
    description:
      "Share a few details about your requirements. The more we know, the better we can understand your vision.",
    personalTitle: "Your Information",
    projectTitle: "Project Details",
    name: "Full Name",
    namePlaceholder: "Enter your full name",
    phone: "Phone Number",
    phonePlaceholder: "Enter your phone number",
    email: "Email Address",
    emailPlaceholder: "Enter your email address",
    company: "Company / Business Name",
    companyPlaceholder: "Your company name (optional)",
    location: "Project Location",
    locationPlaceholder: "Where is the project located?",
    service: "Service Required",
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
    signType: "Signage Type",
    signTypePlaceholder: "Select signage type",
    signTypes: [
      "Indoor Signage",
      "Outdoor Signage",
      "Shop / Office Signage",
      "Building Signage",
      "Vehicle Graphics",
      "Other",
    ],
    budget: "Estimated Budget",
    budgetPlaceholder: "Select your budget range",
    budgets: [
      "Below ৳10,000",
      "৳10,000 – ৳25,000",
      "৳25,000 – ৳50,000",
      "৳50,000 – ৳1,00,000",
      "৳1,00,000 – ৳3,00,000",
      "Above ৳3,00,000",
      "Not decided yet",
    ],
    timeline: "Expected Timeline",
    timelinePlaceholder: "When do you need it?",
    timelines: [
      "As soon as possible",
      "Within 2 weeks",
      "Within 1 month",
      "Within 2–3 months",
      "Flexible",
    ],
    message: "Project Description",
    messagePlaceholder:
      "Tell us about your project, design ideas, dimensions, materials, or any specific requirements...",
    submit: "Submit Quote Request",
    submitting: "Please wait...",
    requiredNote: "Fields marked with * are required.",
    successTitle: "Demo submission received!",
    successText:
      "This is a frontend preview only. Your information has not been sent or saved. Backend integration is required to receive real quote requests.",
    errorText: "Please complete all required fields.",
    privacy:
      "Your project information will only be used to understand your requirements.",
    formLabel: "QUOTE REQUEST FORM",
  },

  বাংলা: {
    badge: "আপনার প্রজেক্ট সম্পর্কে জানান",
    heading: "চলুন আপনার প্রজেক্ট নিয়ে কথা বলি।",
    description:
      "আপনার প্রয়োজন সম্পর্কে কিছু তথ্য শেয়ার করুন। আপনার পরিকল্পনা যত ভালোভাবে বুঝতে পারব, তত ভালো সমাধান দিতে পারব।",
    personalTitle: "আপনার তথ্য",
    projectTitle: "প্রজেক্টের বিস্তারিত",
    name: "আপনার পুরো নাম",
    namePlaceholder: "আপনার নাম লিখুন",
    phone: "ফোন নম্বর",
    phonePlaceholder: "আপনার ফোন নম্বর লিখুন",
    email: "ইমেইল ঠিকানা",
    emailPlaceholder: "আপনার ইমেইল লিখুন",
    company: "প্রতিষ্ঠান / ব্যবসার নাম",
    companyPlaceholder: "প্রতিষ্ঠানের নাম (ঐচ্ছিক)",
    location: "প্রজেক্টের অবস্থান",
    locationPlaceholder: "প্রজেক্টটি কোথায় হবে?",
    service: "কোন সার্ভিস প্রয়োজন",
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
    signType: "সাইনেজের ধরন",
    signTypePlaceholder: "সাইনেজের ধরন নির্বাচন করুন",
    signTypes: [
      "ইনডোর সাইনেজ",
      "আউটডোর সাইনেজ",
      "শপ / অফিস সাইনেজ",
      "বিল্ডিং সাইনেজ",
      "ভেহিকেল গ্রাফিক্স",
      "অন্যান্য",
    ],
    budget: "আনুমানিক বাজেট",
    budgetPlaceholder: "বাজেট নির্বাচন করুন",
    budgets: [
      "৳১০,০০০-এর নিচে",
      "৳১০,০০০ – ৳২৫,০০০",
      "৳২৫,০০০ – ৳৫০,০০০",
      "৳৫০,০০০ – ৳১,০০,০০০",
      "৳১,০০,০০০ – ৳৩,০০,০০০",
      "৳৩,০০,০০০-এর বেশি",
      "এখনো ঠিক করিনি",
    ],
    timeline: "কাজ শেষ করার সময়",
    timelinePlaceholder: "কখন প্রয়োজন?",
    timelines: [
      "যত দ্রুত সম্ভব",
      "২ সপ্তাহের মধ্যে",
      "১ মাসের মধ্যে",
      "২–৩ মাসের মধ্যে",
      "সময় নির্দিষ্ট নয়",
    ],
    message: "প্রজেক্টের বিবরণ",
    messagePlaceholder:
      "আপনার প্রজেক্ট, ডিজাইনের ধারণা, মাপ, উপকরণ অথবা বিশেষ প্রয়োজন সম্পর্কে লিখুন...",
    submit: "কোটেশন রিকোয়েস্ট জমা দিন",
    submitting: "অপেক্ষা করুন...",
    requiredNote: "* চিহ্নিত তথ্যগুলো দেওয়া আবশ্যক।",
    successTitle: "ডেমো সাবমিশন সম্পন্ন!",
    successText:
      "এটি শুধু frontend preview। আপনার তথ্য কোথাও পাঠানো বা সংরক্ষণ করা হয়নি। বাস্তব কোটেশন রিকোয়েস্ট গ্রহণের জন্য backend integration প্রয়োজন।",
    errorText: "অনুগ্রহ করে প্রয়োজনীয় তথ্যগুলো পূরণ করুন।",
    privacy:
      "আপনার প্রজেক্টের তথ্য শুধু আপনার প্রয়োজন বোঝার জন্য ব্যবহার করা হবে।",
    formLabel: "কোটেশন রিকোয়েস্ট ফর্ম",
  },
};

const initialForm = {
  name: "",
  phone: "",
  email: "",
  company: "",
  location: "",
  service: "",
  signType: "",
  budget: "",
  timeline: "",
  message: "",
};

const inputClass =
  "mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3.5 text-sm text-[var(--foreground)] outline-none transition-all placeholder:text-[var(--muted)]/70 focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand)]/10";

function Field({ label, icon: Icon, children, required = false }) {
  return (
    <div>
      <label className="flex items-center gap-2 text-sm font-semibold text-[var(--foreground)]">
        {Icon && <Icon size={16} className="text-[var(--brand)]" />}
        {label}
        {required && <span className="text-[var(--brand)]">*</span>}
      </label>
      {children}
    </div>
  );
}

export default function QuoteForm() {
  const [lang, setLang] = useState("EN");
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const updateLanguage = () => {
      const savedLang = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      setLang(savedLang === "বাংলা" ? "বাংলা" : "EN");
    };

    updateLanguage();

    const handleLangChange = (event) => {
      const nextLang = event?.detail;

      if (nextLang === "EN" || nextLang === "বাংলা") {
        setLang(nextLang);
      } else {
        updateLanguage();
      }
    };

    const handleStorageChange = (event) => {
      if (event.key === LANGUAGE_STORAGE_KEY) {
        updateLanguage();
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

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (status) setStatus("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const requiredFields = [
      "name",
      "phone",
      "email",
      "location",
      "service",
      "message",
    ];

    const hasEmptyField = requiredFields.some(
      (field) => !form[field].trim()
    );

    if (hasEmptyField) {
      setStatus("error");
      return;
    }

    // Frontend demo only. Connect an API/backend before using in production.
    setStatus("success");
  };

  return (
    <section
      id="quote-form"
      className="bg-[var(--background)] px-5 py-20 sm:px-8 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-start gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">

          {/* Left Information */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:sticky lg:top-28"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2">
              <ClipboardList size={15} className="text-[var(--brand)]" />
              <span className="text-[10px] font-bold tracking-[0.15em] text-[var(--muted)] sm:text-xs">
                {t.badge}
              </span>
            </div>

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
              {t.heading}
            </h2>

            <p className="mt-5 text-sm leading-7 text-[var(--muted)] sm:text-base sm:leading-8">
              {t.description}
            </p>

            <div className="mt-10 space-y-5">
              {[
                {
                  icon: CheckCircle2,
                  title: lang === "EN" ? "Share your idea" : "আপনার আইডিয়া জানান",
                  text:
                    lang === "EN"
                      ? "Tell us what you want to create."
                      : "আপনি কী তৈরি করতে চান তা জানান।",
                },
                {
                  icon: MessageSquare,
                  title: lang === "EN" ? "Discuss your needs" : "প্রয়োজন নিয়ে আলোচনা",
                  text:
                    lang === "EN"
                      ? "Give us the details of your requirements."
                      : "আপনার প্রয়োজনীয় বিষয়গুলো বিস্তারিত জানান।",
                },
                {
                  icon: ClipboardList,
                  title: lang === "EN" ? "Plan the next step" : "পরবর্তী ধাপ ঠিক করুন",
                  text:
                    lang === "EN"
                      ? "Prepare for a project discussion."
                      : "প্রজেক্ট নিয়ে পরবর্তী আলোচনার প্রস্তুতি নিন।",
                },
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <div key={index} className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--brand)]">
                      <Icon size={20} />
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-[var(--foreground)]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-6 text-[var(--muted)] sm:text-sm">
                        {item.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-8 lg:p-10"
          >
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold tracking-[0.18em] text-[var(--brand)]">
                  {t.formLabel}
                </p>
                <h3 className="mt-2 text-xl font-bold text-[var(--foreground)] sm:text-2xl">
                  {t.personalTitle}
                </h3>
              </div>

              <span className="rounded-full border border-[var(--border)] px-3 py-1.5 text-[10px] font-semibold text-[var(--muted)]">
                {lang === "EN" ? "STEP 01 / 02" : "ধাপ ০১ / ০২"}
              </span>
            </div>

            <form onSubmit={handleSubmit}>
              {/* Personal Information */}
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label={t.name} icon={User} required>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder={t.namePlaceholder}
                    className={inputClass}
                    autoComplete="name"
                    required
                  />
                </Field>

                <Field label={t.phone} icon={Phone} required>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder={t.phonePlaceholder}
                    className={inputClass}
                    autoComplete="tel"
                    required
                  />
                </Field>

                <Field label={t.email} icon={Mail} required>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder={t.emailPlaceholder}
                    className={inputClass}
                    autoComplete="email"
                    required
                  />
                </Field>

                <Field label={t.company} icon={Building2}>
                  <input
                    type="text"
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    placeholder={t.companyPlaceholder}
                    className={inputClass}
                  />
                </Field>
              </div>

              {/* Project Details */}
              <div className="mb-6 mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-8">
                <div>
                  <h3 className="text-xl font-bold text-[var(--foreground)] sm:text-2xl">
                    {t.projectTitle}
                  </h3>
                </div>

                <span className="rounded-full border border-[var(--border)] px-3 py-1.5 text-[10px] font-semibold text-[var(--muted)]">
                  {lang === "EN" ? "STEP 02 / 02" : "ধাপ ০২ / ০২"}
                </span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field label={t.location} icon={MapPin} required>
                  <input
                    type="text"
                    name="location"
                    value={form.location}
                    onChange={handleChange}
                    placeholder={t.locationPlaceholder}
                    className={inputClass}
                    required
                  />
                </Field>

                <Field label={t.service} icon={ClipboardList} required>
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className={inputClass}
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
                </Field>

                <Field label={t.signType} icon={ClipboardList}>
                  <select
                    name="signType"
                    value={form.signType}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="">{t.signTypePlaceholder}</option>

                    {t.signTypes.map((type, index) => (
                      <option key={index} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label={t.budget} icon={Wallet}>
                  <select
                    name="budget"
                    value={form.budget}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="">{t.budgetPlaceholder}</option>

                    {t.budgets.map((budget, index) => (
                      <option key={index} value={budget}>
                        {budget}
                      </option>
                    ))}
                  </select>
                </Field>

                <div className="sm:col-span-2">
                  <Field label={t.timeline} icon={Clock3}>
                    <select
                      name="timeline"
                      value={form.timeline}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="">{t.timelinePlaceholder}</option>

                      {t.timelines.map((timeline, index) => (
                        <option key={index} value={timeline}>
                          {timeline}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <div className="sm:col-span-2">
                  <Field label={t.message} icon={MessageSquare} required>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder={t.messagePlaceholder}
                      rows={5}
                      className={`${inputClass} resize-y`}
                      required
                    />
                  </Field>
                </div>
              </div>

              {/* Status Messages */}
              {status === "error" && (
                <div className="mt-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-500">
                  {t.errorText}
                </div>
              )}

              {status === "success" && (
                <div className="mt-6 rounded-xl border border-green-500/20 bg-green-500/10 p-4">
                  <div className="flex items-center gap-2 font-bold text-green-600">
                    <CheckCircle2 size={19} />
                    {t.successTitle}
                  </div>
                  <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                    {t.successText}
                  </p>
                </div>
              )}

              {/* Submit */}
              <div className="mt-8 border-t border-[var(--border)] pt-7">
                <p className="mb-5 text-xs leading-6 text-[var(--muted)]">
                  {t.requiredNote}
                  <br />
                  {t.privacy}
                </p>

                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-3 rounded-full bg-[var(--brand)] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-red-500/20 sm:w-auto"
                >
                  {t.submit}

                  <ArrowUpRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
