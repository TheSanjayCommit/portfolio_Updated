"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { Award, CheckCircle } from "lucide-react";

export default function Achievements() {
    return (
        <section id="achievements" className="py-20 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white px-4">
            <div className="container mx-auto max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="mb-12 text-3xl font-bold text-center md:text-4xl">Achievements & Certifications</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Achievements Column */}
                        <div>
                            <h3 className="mb-6 text-2xl font-semibold flex items-center gap-2">
                                <Award className="text-yellow-500" /> Honors & Awards
                            </h3>
                            <div className="space-y-6">
                                {portfolioData.achievements?.map((item, index) => (
                                    <div key={index} className="pl-4 border-l-2 border-gray-200 dark:border-gray-800 hover:border-blue-500 transition-colors">
                                        <h4 className="text-lg font-medium text-gray-900 dark:text-white">{item.title}</h4>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">{item.description}</p>
                                        <span className="text-xs text-gray-500">{item.date}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Certifications Column */}
                        <div>
                            <h3 className="mb-6 text-2xl font-semibold flex items-center gap-2">
                                <CheckCircle className="text-green-500" /> Certifications
                            </h3>
                            <div className="space-y-4">
                                {portfolioData.certifications?.map((cert, index) => (
                                    <div key={index} className="rounded-lg bg-white dark:bg-gray-900/50 p-4 border border-gray-200 dark:border-gray-800 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-800/50 transition shadow-sm dark:shadow-none">
                                        <div>
                                            <h4 className="text-base font-medium text-gray-900 dark:text-white">{cert.title}</h4>
                                            <p className="text-xs text-gray-500">{cert.issuer} • {cert.date}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
