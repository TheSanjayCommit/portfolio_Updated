"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

export default function About() {
    return (
        <section id="about" className="py-20 bg-white dark:bg-black text-gray-900 dark:text-white px-4">
            <div className="container mx-auto max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="mb-8 text-3xl font-bold text-center md:text-4xl">About Me</h2>
                    <p className="mb-12 text-lg text-gray-600 dark:text-gray-400 leading-relaxed text-center">
                        {portfolioData.about.summary}
                    </p>
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                        {portfolioData.about.metrics.map((metric, index) => (
                            <div key={index} className="rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 p-6 text-center shadow-sm dark:shadow-none">
                                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{metric.value}</div>
                                <div className="text-sm text-gray-500">{metric.label}</div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
