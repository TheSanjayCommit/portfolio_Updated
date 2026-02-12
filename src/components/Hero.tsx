"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function Hero() {
    return (
        <section className="flex min-h-screen flex-col items-center justify-center bg-gray-50 dark:bg-gradient-to-b dark:from-black dark:to-gray-900 px-4 text-center text-gray-900 dark:text-white">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-4xl"
            >
                <span className="mb-4 inline-block rounded-full bg-gray-200 dark:bg-gray-800 px-3 py-1 text-sm text-gray-600 dark:text-gray-400">
                    {portfolioData.personal.role}
                </span>
                <h1 className="mb-6 text-5xl font-bold leading-tight md:text-7xl bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                    {portfolioData.personal.headline}
                </h1>
                <p className="mb-8 text-xl text-gray-600 dark:text-gray-300 md:text-2xl">
                    {portfolioData.personal.subHeadline}
                </p>

                <div className="flex flex-col items-center justify-center gap-4 md:flex-row">
                    <a
                        href="#projects"
                        className="rounded-full bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700"
                    >
                        View Work
                    </a>
                    <a
                        href="/resume.pdf" // Placeholder, user needs to add file
                        className="rounded-full border border-gray-600 px-8 py-3 font-semibold text-gray-300 transition hover:border-gray-400 hover:text-white"
                    >
                        Resume
                    </a>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 animate-bounce"
            >
                <ArrowDown className="h-6 w-6 text-gray-500" />
            </motion.div>
        </section>
    );
}
