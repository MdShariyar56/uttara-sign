"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  CheckCircle2,
  UploadCloud,
  FileText,
  X,
  Sparkles,
} from "lucide-react";

const content = {
  EN: {
    eyebrow: "Let's Start Your Project",
    headingLine1: "Let's Build Something",
    headingHighlight: "That Gets Noticed.",
    description:
      "Tell us about your signage requirements. Share your ideas, project details and preferences to get started.",
    cardBadge: "Professional Signage Solutions",
    cardTitleLine1: "Your Vision.",
    cardTitleHighlight: "Our Next Project.",
    cardDescription:
      "Whether you need a storefront sign, office branding or outdoor signage, let's discuss your requirements.",
    callLabel: "Call Us",
    whatsappLabel: "WhatsApp",
    emailLabel: "Email",
    visitLabel: "Visit Us",
    address: "Uttara Sector 15, Near Metro Center, Dhaka, Bangladesh",
    quickTitle: "Prefer a quick conversation?",
    quickDescription:
      "Contact our team directly through WhatsApp to discuss your signage project.",
    quickCta: "Start a Conversation",
    successTitle: "Form Validation Successful!",
    successDescription:
      "This is a frontend demo. Your information has not been sent or saved. Backend integration is required to submit your quotation request.",
    backToForm: "Back to Form",
    formTitle: "Request a Quotation",
    formSubtitle: "Fill in your project details below.",
    requiredNote: "* Required fields",
    personalSection: "Personal Information",
    fullNameLabel: "Full Name",
    fullNamePlaceholder: "Enter your full name",
    phoneLabel: "Phone / WhatsApp",
    phonePlaceholder: "01XXXXXXXXX",
    businessLabel: "Business / Organization",
    businessPlaceholder: "Business name (optional)",
    emailLabelField: "Email Address",
    emailPlaceholder: "example@email.com",
    projectSection: "Project Details",
    locationLabel: "Project Location / City",
    locationPlaceholder: "e.g. Uttara, Dhaka",
    serviceLabel: "Required Signage Service",
    servicePlaceholder: "Select a service",
    services: [
      { value: "3D Channel Letters", label: "3D Channel Letters" },
      { value: "LED Signage", label: "LED Signage" },
      { value: "Acrylic Signage", label: "Acrylic Signage" },
      { value: "Stainless Steel Letters", label: "Stainless Steel Letters" },
      { value: "ACP Branding", label: "ACP Branding" },
      { value: "Shopfront Signage", label: "Shopfront Signage" },
      { value: "Office & Reception Signs", label: "Office & Reception Signs" },
      {
        value: "Digital Printing & Banners",
        label: "Digital Printing & Banners",
      },
      { value: "Pylon & Outdoor Signs", label: "Pylon & Outdoor Signs" },
    ],
    sizeLabel: "Approximate Size",
    sizePlaceholder: "e.g. Width 10ft × Height 4ft",
    materialLabel: "Lighting / Material Preference",
    materialPlaceholder: "e.g. Acrylic, LED, Stainless Steel",
    budgetLabel: "Budget Range",
    budgetPlaceholder: "Select budget (optional)",
    budgets: [
      { value: "Under ৳10,000", label: "Under ৳10,000" },
      { value: "৳10,000 - ৳25,000", label: "৳10,000 - ৳25,000" },
      { value: "৳25,000 - ৳50,000", label: "৳25,000 - ৳50,000" },
      { value: "৳50,000 - ৳1,00,000", label: "৳50,000 - ৳1,00,000" },
      { value: "৳1,00,000+", label: "৳1,00,000+" },
      { value: "Not decided", label: "Not decided" },
    ],
    dateLabel: "Required Completion Date",
    descriptionLabel: "Project Description",
    descriptionPlaceholder:
      "Tell us about your signage project, design ideas, location and specific requirements...",
    uploadLabel: "Reference Image / Artwork",
    uploadTitle: "Click to upload your files",
    uploadHint: "JPG, PNG, WebP or PDF · Maximum 5MB per file · Up to 5 files",
    submitButton: "Submit Quotation Request",
    demoFooterNote:
      "This is a frontend demonstration form. Submission and file storage require backend integration.",
    errors: {
      fullName: "Please enter your full name.",
      phoneRequired: "Phone number is required.",
      phoneInvalid: "Enter a valid phone number.",
      location: "Project location is required.",
      service: "Please select a signage service.",
      email: "Enter a valid email address.",
      description: "Please describe your project.",
      files: "Only JPG, PNG, WebP and PDF files up to 5MB are allowed.",
    },
  },
  বাংলা: {
    eyebrow: "প্রজেক্ট শুরু করুন",
    headingLine1: "চোখে পড়ার মতো",
    headingHighlight: "সাইনেজ তৈরি করি।",
    description:
      "আপনার সাইনেজের চাহিদা সম্পর্কে আমাদের জানান। শুরু করতে আপনার ভাবনা, প্রজেক্টের বিস্তারিত এবং পছন্দ শেয়ার করুন।",
    cardBadge: "প্রফেশনাল সাইনএজ সলিউশনস",
    cardTitleLine1: "আপনার ভাবনা।",
    cardTitleHighlight: "আমাদের পরবর্তী কাজ।",
    cardDescription:
      "দোকান বা শোরুমের সাইনবোর্ড, অফিস ব্র্যান্ডিং কিংবা আউটডোর সাইনেজ—আপনার প্রয়োজন নিয়ে কথা বলি।",
    callLabel: "কল করুন",
    whatsappLabel: "হোয়াটসঅ্যাপ",
    emailLabel: "ইমেইল",
    visitLabel: "আমাদের ঠিকানা",
    address: "উত্তরা সেক্টর ১৫, মেট্রো সেন্টারের নিকটে, ঢাকা, বাংলাদেশ",
    quickTitle: "দ্রুত কথা বলতে চান?",
    quickDescription:
      "আপনার সাইনেজ প্রজেক্ট নিয়ে সরাসরি হোয়াটসঅ্যাপে আমাদের টিমের সাথে যোগাযোগ করুন।",
    quickCta: "কথা শুরু করুন",
    successTitle: "ফর্ম ভ্যালিডেশন সফল হয়েছে!",
    successDescription:
      "এটি একটি ফ্রন্টএন্ড ডেমো। আপনার তথ্য পাঠানো বা সংরক্ষণ করা হয়নি। কোটেশন রিকোয়েস্ট জমা দিতে ব্যাকএন্ড ইন্টিগ্রেশন প্রয়োজন।",
    backToForm: "ফর্মে ফিরে যান",
    formTitle: "কোটেশনের জন্য অনুরোধ করুন",
    formSubtitle: "নিচে আপনার প্রজেক্টের বিস্তারিত তথ্য পূরণ করুন।",
    requiredNote: "* আবশ্যক তথ্য",
    personalSection: "ব্যক্তিগত তথ্য",
    fullNameLabel: "পূর্ণ নাম",
    fullNamePlaceholder: "আপনার পূর্ণ নাম লিখুন",
    phoneLabel: "ফোন / হোয়াটসঅ্যাপ",
    phonePlaceholder: "01XXXXXXXXX",
    businessLabel: "ব্যবসা / প্রতিষ্ঠানের নাম",
    businessPlaceholder: "প্রতিষ্ঠানের নাম (ঐচ্ছিক)",
    emailLabelField: "ইমেইল ঠিকানা",
    emailPlaceholder: "example@email.com",
    projectSection: "প্রজেক্টের বিবরণ",
    locationLabel: "প্রজেক্টের এলাকা / শহর",
    locationPlaceholder: "যেমন: উত্তরা, ঢাকা",
    serviceLabel: "প্রয়োজনীয় সাইনেজ সার্ভিস",
    servicePlaceholder: "একটি সার্ভিস নির্বাচন করুন",
    services: [
      { value: "3D Channel Letters", label: "থ্রিডি চ্যানেল লেটারস" },
      { value: "LED Signage", label: "এলইডি সাইনেজ" },
      { value: "Acrylic Signage", label: "অ্যাক্রিলিক সাইনেজ" },
      {
        value: "Stainless Steel Letters",
        label: "স্টেইনলেস স্টিল লেটারস",
      },
      { value: "ACP Branding", label: "এসিপি ব্র্যান্ডিং" },
      { value: "Shopfront Signage", label: "শপফ্রন্ট সাইনেজ" },
      {
        value: "Office & Reception Signs",
        label: "অফিস ও রিসিপশন সাইনস",
      },
      {
        value: "Digital Printing & Banners",
        label: "ডিজিটাল প্রিন্টিং ও ব্যানার",
      },
      { value: "Pylon & Outdoor Signs", label: "পাইলন ও আউটডোর সাইনস" },
    ],
    sizeLabel: "আনুমানিক সাইজ",
    sizePlaceholder: "যেমন: প্রস্থ ১০ ফুট × উচ্চতা ৪ ফুট",
    materialLabel: "লাইটিং / ম্যাটেরিয়ালের পছন্দ",
    materialPlaceholder: "যেমন: অ্যাক্রিলিক, এলইডি, স্টেইনলেস স্টিল",
    budgetLabel: "বাজেট রেঞ্জ",
    budgetPlaceholder: "বাজেট নির্বাচন করুন (ঐচ্ছিক)",
    budgets: [
      { value: "Under ৳10,000", label: "৳১০,০০০-এর নিচে" },
      { value: "৳10,000 - ৳25,000", label: "৳১০,০০০ - ৳২৫,০০০" },
      { value: "৳25,000 - ৳50,000", label: "৳২৫,০০০ - ৳৫০,০০০" },
      { value: "৳50,000 - ৳1,00,000", label: "৳৫০,০০০ - ৳১,০০,০০০" },
      { value: "৳1,00,000+", label: "৳১,০০,০০০+" },
      { value: "Not decided", label: "এখনও ঠিক হয়নি" },
    ],
    dateLabel: "কাজ শেষ করার সম্ভাব্য তারিখ",
    descriptionLabel: "প্রজেক্টের বিবরণ",
    descriptionPlaceholder:
      "আপনার সাইনেজ প্রজেক্ট, ডিজাইনের আইডিয়া, লোকেশন এবং বিশেষ চাহিদা সম্পর্কে বিস্তারিত লিখুন...",
    uploadLabel: "রেফারেন্স ছবি / আর্টওয়ার্ক",
    uploadTitle: "ফাইল আপলোড করতে ক্লিক করুন",
    uploadHint:
      "JPG, PNG, WebP বা PDF · প্রতি ফাইল সর্বোচ্চ ৫MB · সর্বোচ্চ ৫টি ফাইল",
    submitButton: "কোটেশন রিকোয়েস্ট জমা দিন",
    demoFooterNote:
      "এটি একটি ফ্রন্টএন্ড ডেমো ফর্ম। ফর্ম সাবমিট ও ফাইল সংরক্ষণের জন্য ব্যাকএন্ড ইন্টিগ্রেশন প্রয়োজন।",
    errors: {
      fullName: "অনুগ্রহ করে আপনার পূর্ণ নাম লিখুন।",
      phoneRequired: "ফোন নম্বর আবশ্যক।",
      phoneInvalid: "সঠিক ফোন নম্বর লিখুন।",
      location: "প্রজেক্টের লোকেশন আবশ্যক।",
      service: "অনুগ্রহ করে একটি সাইনেজ সার্ভিস নির্বাচন করুন।",
      email: "সঠিক ইমেইল ঠিকানা লিখুন।",
      description: "অনুগ্রহ করে আপনার প্রজেক্টের বিবরণ লিখুন।",
      files: "শুধুমাত্র JPG, PNG, WebP এবং PDF ফাইল (সর্বোচ্চ ৫MB) অনুমোদিত।",
    },
  },
};

const inputClass =
  "w-full rounded-xl border px-4 py-3.5 text-sm outline-none transition-all duration-200 focus:border-[#E63946] focus:ring-4 focus:ring-[#E63946]/10";

export default function QuoteSection() {
  const [lang, setLang] = useState("EN");
  const [minDate, setMinDate] = useState("");

  useEffect(() => {
    setMinDate(new Date().toISOString().split("T")[0]);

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

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    business: "",
    email: "",
    location: "",
    service: "",
    size: "",
    material: "",
    budget: "",
    completionDate: "",
    description: "",
  });

  const [files, setFiles] = useState([]);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleFiles = (e) => {
    const selected = Array.from(e.target.files || []);

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "application/pdf",
    ];

    const validFiles = selected.filter(
      (file) =>
        allowedTypes.includes(file.type) && file.size <= 5 * 1024 * 1024
    );

    if (validFiles.length !== selected.length) {
      setErrors((prev) => ({
        ...prev,
        files: t.errors.files,
      }));
    } else {
      setErrors((prev) => ({ ...prev, files: "" }));
    }

    setFiles((prev) => [...prev, ...validFiles].slice(0, 5));
    e.target.value = "";
  };

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = t.errors.fullName;
    }

    if (!formData.phone.trim()) {
      newErrors.phone = t.errors.phoneRequired;
    } else if (
      !/^(?:\+?88)?01[3-9]\d{8}$|^\+[1-9]\d{7,14}$/.test(
        formData.phone.replace(/[\s-]/g, "")
      )
    ) {
      newErrors.phone = t.errors.phoneInvalid;
    }

    if (!formData.location.trim()) {
      newErrors.location = t.errors.location;
    }

    if (!formData.service) {
      newErrors.service = t.errors.service;
    }

    if (
      formData.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = t.errors.email;
    }

    if (!formData.description.trim()) {
      newErrors.description = t.errors.description;
    }

    setErrors((prev) => ({
      ...prev,
      ...newErrors,
    }));

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setSubmitted(true);

    console.log("Quote request preview:", {
      ...formData,
      referenceFiles: files.map((file) => file.name),
    });
  };

  return (
    <section
      id="get-a-quote"
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28"
      style={{
        background: "var(--background)",
        color: "var(--foreground)",
      }}
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 xl:px-14">
        {/* Section Heading */}
        <motion.div
          key={`header-${lang}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-[750px] text-center"
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-[2px] w-9 bg-[#E63946]" />
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#E63946]">
              {t.eyebrow}
            </span>
            <span className="h-[2px] w-9 bg-[#E63946]" />
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[52px]">
            {t.headingLine1}
            <span className="block text-[#E63946]">{t.headingHighlight}</span>
          </h2>

          <p
            className="mx-auto mt-5 max-w-[580px] text-sm leading-7 sm:text-base"
            style={{ color: "var(--muted)" }}
          >
            {t.description}
          </p>
        </motion.div>

        {/* Main Layout */}
        <div className="grid items-start gap-7 lg:grid-cols-12 lg:gap-10">
          {/* Left CTA */}
          <motion.div
            key={`left-${lang}`}
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1f242d] via-[#171a21] to-[#111318] p-7 text-white shadow-xl sm:p-10 lg:sticky lg:top-24 lg:col-span-4"
          >
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-[#E63946]/10 blur-2xl" />

            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-white/80">
                <Sparkles size={13} className="text-[#E63946]" />
                {t.cardBadge}
              </span>

              <h3 className="mt-8 text-3xl font-bold leading-tight sm:text-4xl">
                {t.cardTitleLine1}
                <span className="block text-[#E63946]">
                  {t.cardTitleHighlight}
                </span>
              </h3>

              <p className="mt-5 text-sm leading-7 text-white/70">
                {t.cardDescription}
              </p>

              {/* Contact Details */}
              <div className="mt-9 space-y-5 border-t border-white/15 pt-7">
                <a
                  href="tel:01781681828"
                  className="group flex items-center gap-4 rounded-xl p-1.5 transition-colors hover:bg-white/5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E63946]/15 text-[#E63946] transition-colors group-hover:bg-[#E63946] group-hover:text-white">
                    <Phone size={19} />
                  </span>

                  <span>
                    <span className="block text-xs text-white/55">
                      {t.callLabel}
                    </span>
                    <span className="mt-0.5 block text-sm font-semibold transition-colors group-hover:text-[#E63946]">
                      01781681828
                    </span>
                  </span>
                </a>

                <a
                  href="https://wa.me/8801781681828"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-xl p-1.5 transition-colors hover:bg-white/5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E63946]/15 text-[#E63946] transition-colors group-hover:bg-[#E63946] group-hover:text-white">
                    <MessageCircle size={19} />
                  </span>

                  <span>
                    <span className="block text-xs text-white/55">
                      {t.whatsappLabel}
                    </span>
                    <span className="mt-0.5 block text-sm font-semibold transition-colors group-hover:text-[#E63946]">
                      01781681828
                    </span>
                  </span>
                </a>

                <a
                  href="mailto:uttarasignbd@gmail.com"
                  className="group flex items-center gap-4 rounded-xl p-1.5 transition-colors hover:bg-white/5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E63946]/15 text-[#E63946] transition-colors group-hover:bg-[#E63946] group-hover:text-white">
                    <Mail size={19} />
                  </span>

                  <span className="min-w-0">
                    <span className="block text-xs text-white/55">
                      {t.emailLabel}
                    </span>
                    <span className="mt-0.5 block break-all text-sm font-semibold transition-colors group-hover:text-[#E63946]">
                      uttarasignbd@gmail.com
                    </span>
                  </span>
                </a>

                <div className="flex items-start gap-4 p-1.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E63946]/15 text-[#E63946]">
                    <MapPin size={19} />
                  </span>

                  <span>
                    <span className="block text-xs text-white/55">
                      {t.visitLabel}
                    </span>
                    <span className="mt-0.5 block text-sm font-semibold leading-6 text-white/90">
                      {t.address}
                    </span>
                  </span>
                </div>
              </div>

              <div className="mt-9 rounded-xl border border-white/15 bg-white/5 p-5 backdrop-blur-sm">
                <p className="text-sm font-semibold text-white">{t.quickTitle}</p>

                <p className="mt-2 text-xs leading-6 text-white/60">
                  {t.quickDescription}
                </p>

                <a
                  href="https://wa.me/8801781681828"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#E63946] transition-colors hover:text-[#ff5765]"
                >
                  {t.quickCta}
                  <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Quote Form */}
          <motion.div
            key={`form-${lang}`}
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-2xl border p-6 shadow-sm sm:p-9 lg:col-span-8 lg:p-10"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            {submitted ? (
              <div className="flex min-h-[500px] flex-col items-center justify-center text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#E63946]/10 text-[#E63946]">
                  <CheckCircle2 size={42} />
                </div>

                <h3 className="mt-7 text-2xl font-bold">{t.successTitle}</h3>

                <p
                  className="mt-3 max-w-[440px] text-sm leading-7"
                  style={{ color: "var(--muted)" }}
                >
                  {t.successDescription}
                </p>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-8 rounded-xl bg-[#E63946] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#E63946]/20 transition hover:bg-[#c92e3a]"
                >
                  {t.backToForm}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div
                  className="mb-8 flex flex-col justify-between gap-3 border-b pb-6 sm:flex-row sm:items-center"
                  style={{ borderColor: "var(--border)" }}
                >
                  <div>
                    <h3 className="text-xl font-bold sm:text-2xl">
                      {t.formTitle}
                    </h3>
                    <p
                      className="mt-1.5 text-xs sm:text-sm"
                      style={{ color: "var(--muted)" }}
                    >
                      {t.formSubtitle}
                    </p>
                  </div>

                  <span className="inline-flex w-fit items-center rounded-full bg-[#E63946]/10 px-3 py-1 text-xs font-medium text-[#E63946]">
                    {t.requiredNote}
                  </span>
                </div>

                {/* Personal Information */}
                <div className="mb-5 flex items-center gap-2.5">
                  <span className="h-4 w-1 rounded-full bg-[#E63946]" />
                  <h4 className="text-xs font-bold uppercase tracking-wider">
                    {t.personalSection}
                  </h4>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-semibold">
                      {t.fullNameLabel}{" "}
                      <span className="text-[#E63946]">*</span>
                    </label>

                    <input
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder={t.fullNamePlaceholder}
                      className={inputClass}
                      style={{
                        background: "var(--background)",
                        borderColor: errors.fullName
                          ? "#E63946"
                          : "var(--border)",
                      }}
                    />

                    {errors.fullName && (
                      <p className="mt-2 text-xs font-medium text-[#E63946]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold">
                      {t.phoneLabel}{" "}
                      <span className="text-[#E63946]">*</span>
                    </label>

                    <input
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder={t.phonePlaceholder}
                      className={inputClass}
                      style={{
                        background: "var(--background)",
                        borderColor: errors.phone
                          ? "#E63946"
                          : "var(--border)",
                      }}
                    />

                    {errors.phone && (
                      <p className="mt-2 text-xs font-medium text-[#E63946]">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold">
                      {t.businessLabel}
                    </label>

                    <input
                      name="business"
                      value={formData.business}
                      onChange={handleChange}
                      placeholder={t.businessPlaceholder}
                      className={inputClass}
                      style={{
                        background: "var(--background)",
                        borderColor: "var(--border)",
                      }}
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold">
                      {t.emailLabelField}
                    </label>

                    <input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder={t.emailPlaceholder}
                      className={inputClass}
                      style={{
                        background: "var(--background)",
                        borderColor: errors.email
                          ? "#E63946"
                          : "var(--border)",
                      }}
                    />

                    {errors.email && (
                      <p className="mt-2 text-xs font-medium text-[#E63946]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Project Details */}
                <div
                  className="mb-5 mt-10 flex items-center gap-2.5 border-t pt-8"
                  style={{ borderColor: "var(--border)" }}
                >
                  <span className="h-4 w-1 rounded-full bg-[#E63946]" />
                  <h4 className="text-xs font-bold uppercase tracking-wider">
                    {t.projectSection}
                  </h4>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-semibold">
                      {t.locationLabel}{" "}
                      <span className="text-[#E63946]">*</span>
                    </label>

                    <input
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder={t.locationPlaceholder}
                      className={inputClass}
                      style={{
                        background: "var(--background)",
                        borderColor: errors.location
                          ? "#E63946"
                          : "var(--border)",
                      }}
                    />

                    {errors.location && (
                      <p className="mt-2 text-xs font-medium text-[#E63946]">
                        {errors.location}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold">
                      {t.serviceLabel}{" "}
                      <span className="text-[#E63946]">*</span>
                    </label>

                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className={inputClass}
                      style={{
                        background: "var(--background)",
                        color: "var(--foreground)",
                        borderColor: errors.service
                          ? "#E63946"
                          : "var(--border)",
                      }}
                    >
                      <option value="">{t.servicePlaceholder}</option>

                      {t.services.map((service) => (
                        <option key={service.value} value={service.value}>
                          {service.label}
                        </option>
                      ))}
                    </select>

                    {errors.service && (
                      <p className="mt-2 text-xs font-medium text-[#E63946]">
                        {errors.service}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold">
                      {t.sizeLabel}
                    </label>

                    <input
                      name="size"
                      value={formData.size}
                      onChange={handleChange}
                      placeholder={t.sizePlaceholder}
                      className={inputClass}
                      style={{
                        background: "var(--background)",
                        borderColor: "var(--border)",
                      }}
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold">
                      {t.materialLabel}
                    </label>

                    <input
                      name="material"
                      value={formData.material}
                      onChange={handleChange}
                      placeholder={t.materialPlaceholder}
                      className={inputClass}
                      style={{
                        background: "var(--background)",
                        borderColor: "var(--border)",
                      }}
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold">
                      {t.budgetLabel}
                    </label>

                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className={inputClass}
                      style={{
                        background: "var(--background)",
                        color: "var(--foreground)",
                        borderColor: "var(--border)",
                      }}
                    >
                      <option value="">{t.budgetPlaceholder}</option>
                      {t.budgets.map((budget) => (
                        <option key={budget.value} value={budget.value}>
                          {budget.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold">
                      {t.dateLabel}
                    </label>

                    <input
                      name="completionDate"
                      type="date"
                      value={formData.completionDate}
                      onChange={handleChange}
                      min={minDate || undefined}
                      className={inputClass}
                      style={{
                        background: "var(--background)",
                        color: "var(--foreground)",
                        borderColor: "var(--border)",
                      }}
                    />
                  </div>
                </div>

                {/* Description */}
                <div className="mt-7">
                  <label className="mb-2 block text-xs font-semibold">
                    {t.descriptionLabel}{" "}
                    <span className="text-[#E63946]">*</span>
                  </label>

                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={5}
                    placeholder={t.descriptionPlaceholder}
                    className={`${inputClass} resize-y`}
                    style={{
                      background: "var(--background)",
                      borderColor: errors.description
                        ? "#E63946"
                        : "var(--border)",
                    }}
                  />

                  {errors.description && (
                    <p className="mt-2 text-xs font-medium text-[#E63946]">
                      {errors.description}
                    </p>
                  )}
                </div>

                {/* File Upload */}
                <div className="mt-7">
                  <label className="mb-3 block text-xs font-semibold">
                    {t.uploadLabel}
                  </label>

                  <label
                    className="group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-7 text-center transition-all duration-200 hover:border-[#E63946] hover:bg-[#E63946]/[0.02]"
                    style={{
                      background: "var(--background)",
                      borderColor: errors.files ? "#E63946" : "var(--border)",
                    }}
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E63946]/10 text-[#E63946] transition-transform duration-200 group-hover:scale-105">
                      <UploadCloud size={24} />
                    </div>

                    <span className="mt-3 text-sm font-semibold">
                      {t.uploadTitle}
                    </span>

                    <span
                      className="mt-1.5 text-xs"
                      style={{ color: "var(--muted)" }}
                    >
                      {t.uploadHint}
                    </span>

                    <input
                      type="file"
                      multiple
                      accept=".jpg,.jpeg,.png,.webp,.pdf"
                      onChange={handleFiles}
                      className="hidden"
                    />
                  </label>

                  {errors.files && (
                    <p className="mt-2 text-xs font-medium text-[#E63946]">
                      {errors.files}
                    </p>
                  )}

                  {files.length > 0 && (
                    <div className="mt-4 space-y-2">
                      {files.map((file, index) => (
                        <div
                          key={`${file.name}-${index}`}
                          className="flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5"
                          style={{
                            background: "var(--background)",
                            borderColor: "var(--border)",
                          }}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <FileText
                              size={18}
                              className="shrink-0 text-[#E63946]"
                            />
                            <span className="truncate text-xs font-medium">
                              {file.name}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeFile(index)}
                            className="shrink-0 rounded-md p-1 text-[var(--muted)] transition-colors hover:bg-[#E63946]/10 hover:text-[#E63946]"
                            aria-label={`Remove ${file.name}`}
                          >
                            <X size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Submit */}
                <div
                  className="mt-9 border-t pt-7"
                  style={{ borderColor: "var(--border)" }}
                >
                  <button
                    type="submit"
                    className="group inline-flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-[#E63946] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-[#E63946]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#c92e3a] active:scale-[0.99]"
                  >
                    {t.submitButton}
                    <ArrowUpRight
                      size={19}
                      className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </button>

                  <p
                    className="mt-4 text-center text-xs leading-6"
                    style={{ color: "var(--muted)" }}
                  >
                    {t.demoFooterNote}
                  </p>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}