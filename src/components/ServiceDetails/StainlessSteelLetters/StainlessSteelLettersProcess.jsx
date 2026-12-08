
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
    ShieldCheck
} from "lucide-react";

const LANGUAGE_STORAGE_KEY = "uttara-language";

const content = {
    EN: {
        eyebrow: "HOW WE WORK",
        heading: "From First Idea to Final Installation.",
        description:
            "A clear and organized approach helps turn your signage idea into a finished project.",
        steps: [
            {
                icon: MessageCircle,
                title: "Initial Discussion",
                description:
                    "We understand your business, signage requirements, preferred style and project goals.",
            },
            {
                icon: PencilRuler,
                title: "Design & Planning",
                description:
                    "The design direction, letter dimensions and overall appearance are planned around your space.",
            },
            {
                icon: Layers3,
                title: "Material Selection",
                description:
                    "Suitable metal finishes, lighting options and supporting materials are considered for the project.",
            },
            {
                icon: Factory,
                title: "Production",
                description:
                    "The approved design moves into production with attention to its shape, finish and details.",
            },
            {
                icon: Truck,
                title: "Delivery & Installation",
                description:
                    "The completed signage is prepared for delivery and installation according to the project arrangement.",
            },
            {
                icon: ShieldCheck,
                title: "Quality Check",
                description:
                    "The finished signage is reviewed for its overall appearance, finishing details and project requirements.",
            },
        ],
        bottomTitle: "Every Project Starts With a Conversation.",
        bottomDescription:
            "Share your signage idea with us and let's discuss the right direction for your space.",
        button: "Start Your Project",
    },
    বাংলা: {
        eyebrow: "আমাদের কাজের পদ্ধতি",
        heading: "প্রথম ধারণা থেকে চূড়ান্ত স্থাপন পর্যন্ত।",
        description:
            "একটি সুপরিকল্পিত ও গোছানো প্রক্রিয়া আপনার সাইনেজের ধারণাকে বাস্তব প্রজেক্টে রূপ দিতে সাহায্য করে।",
        steps: [
            {
                icon: MessageCircle,
                title: "প্রাথমিক আলোচনা",
                description:
                    "আপনার ব্যবসা, সাইনেজের প্রয়োজন, পছন্দের ডিজাইন এবং প্রজেক্টের লক্ষ্য সম্পর্কে জানি।",
            },
            {
                icon: PencilRuler,
                title: "ডিজাইন ও পরিকল্পনা",
                description:
                    "আপনার জায়গা অনুযায়ী ডিজাইন, লেটারের মাপ এবং সামগ্রিক লুক পরিকল্পনা করা হয়।",
            },
            {
                icon: Layers3,
                title: "ম্যাটেরিয়াল নির্বাচন",
                description:
                    "প্রজেক্টের জন্য উপযুক্ত মেটাল ফিনিশ, লাইটিং এবং অন্যান্য উপকরণ বিবেচনা করা হয়।",
            },
            {
                icon: Factory,
                title: "প্রোডাকশন",
                description:
                    "অনুমোদিত ডিজাইন অনুযায়ী আকৃতি, ফিনিশ ও অন্যান্য বিবরণে গুরুত্ব দিয়ে তৈরি করা হয়।",
            },
            {
                icon: Truck,
                title: "ডেলিভারি ও ইনস্টলেশন",
                description:
                    "প্রজেক্টের পরিকল্পনা অনুযায়ী তৈরি সাইনেজ ডেলিভারি ও স্থাপনের জন্য প্রস্তুত করা হয়।",
            },
            {
                icon: ShieldCheck,
                title: "কোয়ালিটি চেক",
                description:
                    "তৈরি সাইনেজের সামগ্রিক লুক, ফিনিশিং এবং প্রজেক্টের প্রয়োজনীয় বিষয়গুলো যাচাই করা হয়।",
            },

        ],
        bottomTitle: "প্রতিটি প্রজেক্ট শুরু হয় একটি আলোচনা দিয়ে।",
        bottomDescription:
            "আপনার সাইনেজের ধারণাটি আমাদের জানান। আপনার জায়গার জন্য উপযুক্ত সমাধান নিয়ে আলোচনা করি।",
        button: "প্রজেক্ট শুরু করুন",
    },
};

export default function StainlessSteelLettersProcess() {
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
        <section className="bg-[var(--surface)] px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
            <div className="mx-auto max-w-7xl">
                {/* Heading */}
                <div className="mx-auto max-w-3xl text-center">
                    <motion.span
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-[10px] font-semibold tracking-[0.18em] text-[var(--brand)] sm:text-[11px]"
                    >
                        {t.eyebrow}
                    </motion.span>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl"
                    >
                        {t.heading}
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[var(--muted)] sm:text-[15px] sm:leading-8"
                    >
                        {t.description}
                    </motion.p>
                </div>

                {/* Process Cards */}
                <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {t.steps.map((step, index) => {
                        const Icon = step.icon;

                        return (
                            <motion.div
                                key={step.title}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.55,
                                    delay: index * 0.1,
                                }}
                                className="group rounded-2xl border border-[var(--border)] bg-[var(--background)] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)]/40 hover:shadow-xl sm:p-8"
                            >
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--brand)]/10 text-[var(--brand)] transition-all duration-300 group-hover:bg-[var(--brand)] group-hover:text-white">
                                    <Icon size={22} strokeWidth={1.7} />
                                </div>

                                <h3 className="mt-7 text-lg font-bold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)] sm:text-xl">
                                    {step.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                                    {step.description}
                                </p>

                                <div className="mt-7 flex items-center justify-between border-t border-[var(--border)] pt-5">
                                    <span className="text-[10px] font-semibold tracking-[0.15em] text-[var(--muted)]">
                                        UTTARA SIGN
                                    </span>

                                    <ArrowUpRight
                                        size={18}
                                        className="text-[var(--brand)] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                                    />
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55 }}
                    className="mt-14 flex flex-col justify-between gap-6 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-7 sm:flex-row sm:items-center sm:p-9"
                >
                    <div className="max-w-2xl">
                        <h3 className="text-xl font-bold text-[var(--foreground)] sm:text-2xl">
                            {t.bottomTitle}
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                            {t.bottomDescription}
                        </p>
                    </div>

                    <a
                        href="/get-a-quote"
                        className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-6 py-3.5 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#c92f3b] sm:text-sm"
                    >
                        {t.button}
                        <ArrowUpRight
                            size={16}
                            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
