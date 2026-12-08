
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
        heading: "From Initial Idea to Outdoor Installation.",
        description:
            "A structured approach helps turn your signage requirements into a practical design and a well-planned project.",
        steps: [
            {
                title: "Initial Discussion",
                description:
                    "Understand your business, location, signage goals, preferred style, and project requirements.",
                icon: MessageCircle,
            },
            {
                title: "Design & Planning",
                description:
                    "Explore suitable sign concepts, dimensions, placement, visibility, and structural considerations.",
                icon: PencilRuler,
            },
            {
                title: "Material Selection",
                description:
                    "Choose suitable panels, metal structures, lighting, and finishes based on the project requirements.",
                icon: Layers3,
            },
            {
                title: "Production",
                description:
                    "Prepare the approved design and move forward with fabrication and finishing.",
                icon: Factory,
            },
            {
                title: "Delivery & Installation",
                description:
                    "Coordinate delivery and installation according to the project location and site requirements.",
                icon: Truck,
            },
            {
                icon: ShieldCheck,
                title: "Quality Check",
                description:
                    "We review the finished work to check its appearance, finishing and overall quality before delivery.",
            },
        ],
        bottomTitle: "Every Project Starts with a Clear Plan.",
        bottomDescription:
            "The exact workflow may vary depending on sign dimensions, location, structure, and project complexity.",
        cta: "Discuss Your Project",
    },

    "বাংলা": {
        eyebrow: "আমাদের কাজের পদ্ধতি",
        heading: "প্রাথমিক ধারণা থেকে আউটডোর ইনস্টলেশন পর্যন্ত।",
        description:
            "একটি পরিকল্পিত পদ্ধতি আপনার সাইনেজের প্রয়োজনকে বাস্তবসম্মত ডিজাইন ও সঠিকভাবে সাজানো প্রজেক্টে রূপ দিতে সাহায্য করে।",
        steps: [
            {
                title: "প্রাথমিক আলোচনা",
                description:
                    "আপনার ব্যবসা, লোকেশন, সাইনেজের উদ্দেশ্য, পছন্দের ডিজাইন এবং প্রজেক্টের প্রয়োজনীয়তা বোঝা।",
                icon: MessageCircle,
            },
            {
                title: "ডিজাইন ও পরিকল্পনা",
                description:
                    "উপযুক্ত ডিজাইন, মাপ, অবস্থান, দৃশ্যমানতা এবং কাঠামোগত বিষয়গুলো বিবেচনা করা।",
                icon: PencilRuler,
            },
            {
                title: "ম্যাটেরিয়াল নির্বাচন",
                description:
                    "প্রজেক্টের প্রয়োজন অনুযায়ী প্যানেল, মেটাল স্ট্রাকচার, লাইটিং এবং ফিনিশ নির্বাচন করা।",
                icon: Layers3,
            },
            {
                title: "প্রোডাকশন",
                description:
                    "অনুমোদিত ডিজাইন অনুযায়ী সাইনেজ তৈরি এবং ফিনিশিংয়ের কাজ সম্পন্ন করা।",
                icon: Factory,
            },
            {
                title: "ডেলিভারি ও ইনস্টলেশন",
                description:
                    "প্রজেক্টের লোকেশন ও সাইটের প্রয়োজন অনুযায়ী ডেলিভারি এবং ইনস্টলেশনের সমন্বয় করা।",
                icon: Truck,
            },
            {
                icon: ShieldCheck,
                title: "কোয়ালিটি চেক",
                description:
                    "ডেলিভারির আগে সম্পন্ন কাজের ডিজাইন, ফিনিশিং এবং সামগ্রিক মান যাচাই করা হয়।",
            }
        ],
        bottomTitle: "প্রতিটি প্রজেক্ট শুরু হয় সঠিক পরিকল্পনা দিয়ে।",
        bottomDescription:
            "সাইনের মাপ, লোকেশন, কাঠামো এবং প্রজেক্টের জটিলতা অনুযায়ী কাজের ধাপ পরিবর্তিত হতে পারে।",
        cta: "আপনার প্রজেক্ট নিয়ে আলোচনা করুন",
    },
};

export default function PylonOutdoorSignsProcess() {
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
        <section className="relative overflow-hidden bg-[var(--background)] py-20 sm:py-24 lg:py-28">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6 }}
                    className="mx-auto mb-16 max-w-2xl text-center"
                >
                    <div className="mb-5 flex items-center justify-center gap-3">
                        <span className="h-[2px] w-8 bg-[var(--brand)]" />
                        <span className="text-[10px] font-bold tracking-[0.2em] text-[var(--brand)] sm:text-[11px]">
                            {t.eyebrow}
                        </span>
                        <span className="h-[2px] w-8 bg-[var(--brand)]" />
                    </div>

                    <h2 className="text-3xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
                        {t.heading}
                    </h2>

                    <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[var(--muted)] sm:text-[15px]">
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
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{ duration: 0.55, delay: index * 0.08 }}
                                className="group relative rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)]/40 hover:shadow-xl sm:p-8"
                            >
                                <div className="mb-7 flex items-center justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--background)] text-[var(--brand)] transition-all duration-300 group-hover:bg-[var(--brand)] group-hover:text-white">
                                        <Icon size={22} strokeWidth={1.7} />
                                    </div>

                                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] transition-all duration-300 group-hover:border-[var(--brand)] group-hover:text-[var(--brand)]">
                                        <ArrowUpRight size={15} />
                                    </span>
                                </div>

                                <h3 className="text-lg font-bold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)]">
                                    {step.title}
                                </h3>

                                <p className="mt-3 text-xs leading-7 text-[var(--muted)] sm:text-sm">
                                    {step.description}
                                </p>

                                <div className="mt-7 h-[2px] w-10 rounded-full bg-[var(--brand)] transition-all duration-500 group-hover:w-20" />
                            </motion.div>
                        );
                    })}
                </div>

                {/* Bottom Information */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mt-14 flex flex-col gap-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
                >
                    <div className="max-w-xl">
                        <h3 className="text-base font-bold text-[var(--foreground)] sm:text-lg">
                            {t.bottomTitle}
                        </h3>

                        <p className="mt-2 text-xs leading-6 text-[var(--muted)] sm:text-sm">
                            {t.bottomDescription}
                        </p>
                    </div>

                    <a
                        href="/get-a-quote"
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-6 py-3 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-red-500/20 sm:text-sm"
                    >
                        {t.cta}
                        <ArrowUpRight size={16} />
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
