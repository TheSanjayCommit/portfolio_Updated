"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { Briefcase } from "lucide-react";

export default function Experience() {
    return (
        <section id="experience" className="py-20 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white px-4">
            <div className="container mx-auto max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="mb-12 text-3xl font-bold text-center md:text-4xl">Experience</h2>

                    <div className="relative border-l border-gray-200 dark:border-gray-800 ml-4 md:ml-0">
                        {portfolioData.experience.map((exp, index) => (
                            <div key={index} className="mb-10 ml-6">
                                <span className="absolute -left-3 flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 ring-8 ring-gray-100 dark:ring-gray-900">
                                    <Briefcase size={14} className="text-white" />
                                </span>
                                <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900/50 p-6 shadow-sm hover:shadow-md transition dark:shadow-none hover:border-gray-300 dark:hover:border-gray-700">
                                    <h3 className="flex items-center justify-between text-xl font-semibold text-gray-900 dark:text-white">
                                        {exp.role}
                                        <span className="text-sm font-normal text-gray-500">{exp.date}</span>
                                    </h3>
                                    <p className="mb-2 text-blue-600 dark:text-blue-400 font-medium">{exp.company}</p>
                                    <p className="mb-4 text-sm text-gray-500">{exp.location}</p>
                                    <p className="mb-4 text-gray-600 dark:text-gray-300">{exp.description}</p>
                                    <ul className="list-disc pl-5 space-y-1 text-sm text-gray-600 dark:text-gray-400">
                                        {exp.achievements.map((item, i) => (
                                            <li key={i}>{item}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
