
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
    MessageCircle,
    PencilRuler,
    Layers3,
    Factory,
    Truck,
    ArrowUpRight,
    Sparkles,
    ShieldCheck,
} from "lucide-react";
import Link from "next/link";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
    EN: {
        eyebrow: "HOW WE WORK",
        heading: "From Concept to Completion.",
        description:
            "A thoughtful process helps turn your ACP branding ideas into a well-planned project. Every stage focuses on clarity, design and execution.",
        steps: [
            {
                icon: MessageCircle,
                title: "Initial Discussion",
                description:
                    "We learn about your space, branding goals, preferred style and project requirements.",
            },
            {
                icon: PencilRuler,
                title: "Design & Planning",
                description:
                    "We explore suitable layouts, panel arrangements, colors and overall design direction.",
            },
            {
                icon: Layers3,
                title: "Material Selection",
                description:
                    "We discuss suitable ACP panels, finishes and supporting materials for the project.",
            },
            {
                icon: Factory,
                title: "Production",
                description:
                    "The approved design moves into preparation and production according to the project plan.",
            },
            {
                icon: Truck,
                title: "Delivery & Installation",
                description:
                    "The completed work is prepared for delivery and installation based on the agreed requirements.",
            },
            {
                icon: ShieldCheck,
                title: "Quality Check",
                description:
                    "We review the finished work to check its appearance, finishing and overall quality before delivery.",
            },
        ],
        bottomTitle: "Every Detail Starts With a Good Plan.",
        bottomDescription:
            "Let's discuss your space and create an ACP branding plan that reflects your business identity.",
        button: "Start Your Project",
    },

    "বাংলা": {
        eyebrow: "আমাদের কাজের পদ্ধতি",
        heading: "পরিকল্পনা থেকে সম্পূর্ণ বাস্তবায়ন।",
        description:
            "একটি সুপরিকল্পিত প্রক্রিয়া আপনার ACP ব্র্যান্ডিংয়ের ধারণাকে বাস্তব প্রজেক্টে রূপ দিতে সাহায্য করে। প্রতিটি ধাপে গুরুত্ব দেওয়া হয় ডিজাইন, পরিকল্পনা ও বাস্তবায়নে।",
        steps: [
            {
                icon: MessageCircle,
                title: "প্রাথমিক আলোচনা",
                description:
                    "আপনার স্পেস, ব্র্যান্ডিংয়ের লক্ষ্য, পছন্দের স্টাইল এবং প্রজেক্টের প্রয়োজন সম্পর্কে জানি।",
            },
            {
                icon: PencilRuler,
                title: "ডিজাইন ও পরিকল্পনা",
                description:
                    "উপযুক্ত লেআউট, প্যানেলের বিন্যাস, রং এবং সামগ্রিক ডিজাইন নিয়ে পরিকল্পনা করি।",
            },
            {
                icon: Layers3,
                title: "উপকরণ নির্বাচন",
                description:
                    "প্রজেক্টের জন্য উপযুক্ত ACP প্যানেল, ফিনিশিং এবং প্রয়োজনীয় উপকরণ নিয়ে আলোচনা করি।",
            },
            {
                icon: Factory,
                title: "উৎপাদন",
                description:
                    "অনুমোদিত ডিজাইন অনুযায়ী প্রজেক্টের পরিকল্পনা অনুসারে প্রস্তুত ও উৎপাদনের কাজ করা হয়।",
            },
            {
                icon: Truck,
                title: "ডেলিভারি ও ইনস্টলেশন",
                description:
                    "সম্মত প্রয়োজন অনুযায়ী সম্পন্ন কাজ ডেলিভারি ও ইনস্টলেশনের জন্য প্রস্তুত করা হয়।",
            },
            {
                icon: ShieldCheck,
                title: "কোয়ালিটি চেক",
                description:
                    "ডেলিভারির আগে সম্পন্ন কাজের ডিজাইন, ফিনিশিং এবং সামগ্রিক মান যাচাই করা হয়।",
            },
        ],
        bottomTitle: "প্রতিটি ভালো কাজের শুরু একটি সুন্দর পরিকল্পনা।",
        bottomDescription:
            "আপনার স্পেস নিয়ে আলোচনা করি এবং আপনার ব্যবসার পরিচিতির সঙ্গে মানানসই ACP ব্র্যান্ডিং পরিকল্পনা তৈরি করি।",
        button: "প্রজেক্ট শুরু করুন",
    },
};

export default function ACPBrandingProcess() {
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
        <section className="overflow-hidden bg-[var(--background)] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
            <div className="mx-auto max-w-7xl">

                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mx-auto mb-14 max-w-3xl text-center"
                >
                    <div className="mb-4 flex items-center justify-center gap-2">
                        <Sparkles size={16} className="text-[var(--brand)]" />

                        <span className="text-[10px] font-semibold tracking-[0.18em] text-[var(--brand)] sm:text-[11px]">
                            {t.eyebrow}
                        </span>
                    </div>

                    <h2 className="text-3xl font-bold leading-[1.2] tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
                        {t.heading}
                    </h2>

                    <p className="mt-5 text-sm leading-7 text-[var(--muted)] sm:text-[15px] sm:leading-8">
                        {t.description}
                    </p>
                </motion.div>

                {/* Process Cards */}
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {t.steps.map((step, index) => {
                        const Icon = step.icon;

                        return (
                            <motion.div
                                key={step.title}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.5, delay: index * 0.08 }}
                                whileHover={{ y: -6 }}
                                className="group relative rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 hover:border-[var(--brand)]/40 hover:shadow-xl sm:p-7"
                            >
                                <div className="mb-8 flex items-center justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--background)] text-[var(--brand)] transition-all duration-300 group-hover:bg-[var(--brand)] group-hover:text-white">
                                        <Icon size={22} />
                                    </div>

                                    <ArrowUpRight
                                        size={19}
                                        className="text-[var(--muted)] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--brand)]"
                                    />
                                </div>

                                <h3 className="text-lg font-semibold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)] sm:text-xl">
                                    {step.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                                    {step.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:flex-row sm:items-center sm:p-8"
                >
                    <div className="max-w-2xl">
                        <h3 className="text-xl font-semibold text-[var(--foreground)] sm:text-2xl">
                            {t.bottomTitle}
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                            {t.bottomDescription}
                        </p>
                    </div>

                    <Link
                        href="/get-a-quote"
                        className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[var(--brand)] px-6 py-3 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#c92f3b] sm:text-sm"
                    >
                        {t.button}
                        <ArrowUpRight size={16} />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
