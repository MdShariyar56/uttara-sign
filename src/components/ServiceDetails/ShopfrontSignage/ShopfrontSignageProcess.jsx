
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

const content = {
    EN: {
        eyebrow: "HOW WE WORK",
        heading: "From First Idea to Final Installation.",
        description:
            "A thoughtful process helps bring your storefront signage concept to life, with attention to design, materials and execution.",
        steps: [
            {
                icon: MessageCircle,
                title: "Initial Discussion",
                description:
                    "We discuss your business, brand identity, storefront requirements and project expectations.",
            },
            {
                icon: PencilRuler,
                title: "Design & Planning",
                description:
                    "The signage concept is planned around your storefront layout, visual direction and practical requirements.",
            },
            {
                icon: Layers3,
                title: "Material Selection",
                description:
                    "Suitable materials, finishes and lighting options are considered according to the project design.",
            },
            {
                icon: Factory,
                title: "Production",
                description:
                    "The approved signage design moves into production with attention to finishing and visual consistency.",
            },
            {
                icon: Truck,
                title: "Delivery & Installation",
                description:
                    "The completed signage is prepared for delivery and installation according to the agreed project scope.",
            },
            {
                icon: ShieldCheck,
                title: "Quality Check",
                description:
                    "We review the finished work to check its appearance, finishing and overall quality before delivery.",
            },
        ],
        bottomTitle: "Have a Storefront Project in Mind?",
        bottomText:
            "Let's discuss your requirements and explore a suitable signage solution for your business.",
        button: "Start Your Project",
    },

    বাংলা: {
        eyebrow: "আমাদের কাজের পদ্ধতি",
        heading: "প্রথম ধারণা থেকে চূড়ান্ত ইনস্টলেশন।",
        description:
            "ডিজাইন, উপকরণ এবং কাজের প্রতিটি ধাপে গুরুত্ব দিয়ে একটি পরিকল্পিত প্রক্রিয়ায় আপনার স্টোরফ্রন্ট সাইনেজ তৈরি করা হয়।",
        steps: [
            {
                icon: MessageCircle,
                title: "প্রাথমিক আলোচনা",
                description:
                    "আপনার ব্যবসা, ব্র্যান্ড পরিচিতি, স্টোরফ্রন্টের প্রয়োজন এবং প্রজেক্টের প্রত্যাশা নিয়ে আলোচনা করা হয়।",
            },
            {
                icon: PencilRuler,
                title: "ডিজাইন ও পরিকল্পনা",
                description:
                    "স্টোরফ্রন্টের লেআউট, ভিজ্যুয়াল স্টাইল এবং ব্যবহারিক প্রয়োজন অনুযায়ী সাইনেজের ডিজাইন পরিকল্পনা করা হয়।",
            },
            {
                icon: Layers3,
                title: "উপকরণ নির্বাচন",
                description:
                    "প্রজেক্টের ডিজাইন অনুযায়ী উপযুক্ত উপকরণ, ফিনিশিং এবং লাইটিং অপশন বিবেচনা করা হয়।",
            },
            {
                icon: Factory,
                title: "উৎপাদন",
                description:
                    "অনুমোদিত ডিজাইন অনুযায়ী ফিনিশিং এবং ভিজ্যুয়াল সামঞ্জস্য বজায় রেখে সাইনেজ তৈরি করা হয়।",
            },
            {
                icon: Truck,
                title: "ডেলিভারি ও ইনস্টলেশন",
                description:
                    "সম্মত প্রজেক্টের পরিধি অনুযায়ী প্রস্তুত সাইনেজ ডেলিভারি এবং ইনস্টলেশনের জন্য তৈরি করা হয়।",
            },
            {
                icon: ShieldCheck,
                title: "কোয়ালিটি চেক",
                description:
                    "ডেলিভারির আগে সম্পন্ন কাজের ডিজাইন, ফিনিশিং এবং সামগ্রিক মান যাচাই করা হয়।",
            },
        ],
        bottomTitle: "স্টোরফ্রন্টের জন্য কোনো পরিকল্পনা আছে?",
        bottomText:
            "আপনার প্রয়োজন নিয়ে আলোচনা করি এবং ব্যবসার জন্য উপযুক্ত সাইনেজ সমাধান খুঁজে দেখি।",
        button: "প্রজেক্ট শুরু করুন",
    },
};

export default function ShopfrontSignageProcess() {
    const [language, setLanguage] = useState("EN");

    useEffect(() => {
        const updateLanguage = () => {
            const saved = localStorage.getItem("uttara-language");
            setLanguage(saved === "বাংলা" ? "বাংলা" : "EN");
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
        <section className="overflow-hidden bg-[var(--surface)] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
            <div className="mx-auto max-w-7xl">

                {/* Heading */}
                <div className="mx-auto mb-16 max-w-3xl text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="mb-4 flex items-center justify-center gap-2"
                    >
                        <span className="h-[2px] w-8 bg-[var(--brand)]" />
                        <span className="text-[10px] font-semibold tracking-[0.16em] text-[var(--brand)] sm:text-[11px]">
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

                    <p className="mt-5 text-sm leading-7 text-[var(--muted)] sm:text-[15px] sm:leading-8">
                        {t.description}
                    </p>
                </div>

                {/* Process Cards */}
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {t.steps.map((step, index) => {
                        const Icon = step.icon;

                        return (
                            <motion.div
                                key={step.title}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.08 }}
                                className="group relative rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--brand)]/40 sm:p-7"
                            >
                                <div className="mb-8 flex items-center justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--brand)] transition-colors duration-300">
                                        <Icon size={22} />
                                    </div>

                                    <ArrowUpRight
                                        size={19}
                                        className="text-[var(--muted)] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--brand)]"
                                    />
                                </div>

                                <h3 className="text-lg font-semibold text-[var(--foreground)] transition-colors duration-300 group-hover:text-[var(--brand)]">
                                    {step.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                                    {step.description}
                                </p>

                                <div className="mt-7 h-[2px] w-10 bg-[var(--brand)] transition-all duration-500 group-hover:w-full" />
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
                    className="mt-12 flex flex-col justify-between gap-6 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 sm:flex-row sm:items-center sm:p-8"
                >
                    <div className="max-w-2xl">
                        <h3 className="text-xl font-semibold text-[var(--foreground)] sm:text-2xl">
                            {t.bottomTitle}
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                            {t.bottomText}
                        </p>
                    </div>

                    <a
                        href="/get-a-quote"
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--brand)] px-6 py-3.5 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#d52f3d] sm:text-sm"
                    >
                        {t.button}
                        <ArrowUpRight size={17} />
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
