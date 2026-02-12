"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { Github, ExternalLink } from "lucide-react";

export default function Projects() {
    return (
        <section id="projects" className="py-20 bg-white dark:bg-black text-gray-900 dark:text-white px-4">
            <div className="container mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="mb-12 text-3xl font-bold text-center md:text-4xl">Featured Projects</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {portfolioData.projects.map((project, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ y: -5 }}
                                className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/30 p-6 hover:border-blue-500/50 hover:bg-white dark:hover:bg-gray-900/50 transition-all shadow-sm dark:shadow-none hover:shadow-lg"
                            >
                                <div>
                                    <div className="mb-4 flex items-center justify-between">
                                        <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
                                            {project.title}
                                        </h3>
                                        <div className="flex gap-3 text-gray-500 dark:text-gray-400">
                                            {project.links.github && (
                                                <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 dark:hover:text-blue-400">
                                                    <Github size={20} />
                                                </a>
                                            )}
                                            {project.links.live && (
                                                <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 dark:hover:text-blue-400">
                                                    <ExternalLink size={20} />
                                                </a>
                                            )}
                                        </div>
                                    </div>

                                    <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">{project.description}</p>

                                    <ul className="mb-6 space-y-1">
                                        {project.features.map((feature, i) => (
                                            <li key={i} className="text-xs text-gray-500 dark:text-gray-500 flex items-center gap-2">
                                                <span className="w-1.5 h-1.5 rounded-full bg-blue-500/50"></span>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {project.tech.map((tech, i) => (
                                        <span
                                            key={i}
                                            className="rounded-full bg-gray-200 dark:bg-gray-800 px-2 py-1 text-xs text-gray-700 dark:text-gray-300"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
