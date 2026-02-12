"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { Github, Linkedin, Mail, Phone } from "lucide-react";

export default function Contact() {
    return (
        <section id="contact" className="py-20 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white px-4">
            <div className="container mx-auto max-w-4xl text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="mb-6 text-3xl font-bold md:text-4xl">Get In Touch</h2>
                    <p className="mb-12 text-gray-600 dark:text-gray-400">
                        Open to full-time opportunities in AI/ML Engineering and Full Stack Development.
                    </p>

                    <div className="flex justify-center gap-8">
                        <a href={`tel:${portfolioData.personal.phone}`} className="flex flex-col items-center gap-2 group">
                            <div className="p-4 rounded-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 group-hover:border-blue-500 group-hover:text-blue-500 transition shadow-sm dark:shadow-none">
                                <Phone size={24} />
                            </div>
                            <span className="text-sm text-gray-500 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">Phone</span>
                        </a>
                        <a href={`mailto:${portfolioData.personal.email}`} className="flex flex-col items-center gap-2 group">
                            <div className="p-4 rounded-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 group-hover:border-blue-500 group-hover:text-blue-500 transition shadow-sm dark:shadow-none">
                                <Mail size={24} />
                            </div>
                            <span className="text-sm text-gray-500 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">Email</span>
                        </a>
                        <a href={portfolioData.personal.linkedin} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 group">
                            <div className="p-4 rounded-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 group-hover:border-blue-500 group-hover:text-blue-500 transition shadow-sm dark:shadow-none">
                                <Linkedin size={24} />
                            </div>
                            <span className="text-sm text-gray-500 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">LinkedIn</span>
                        </a>
                        <a href={portfolioData.personal.github} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 group">
                            <div className="p-4 rounded-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 group-hover:border-blue-500 group-hover:text-blue-500 transition shadow-sm dark:shadow-none">
                                <Github size={24} />
                            </div>
                            <span className="text-sm text-gray-500 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">GitHub</span>
                        </a>
                    </div>

                    <footer className="mt-20 border-t border-gray-900 pt-8 text-sm text-gray-600">
                        © {new Date().getFullYear()} Sanjay Nalamasa. Engineered with ❤️ and Code.
                    </footer>
                </motion.div>
            </div>
        </section>
    );
}
