"use client";

import { RESUME_DATA } from "@/data/resume";
import { motion } from "framer-motion";
import { Building2, Calendar } from "lucide-react";

export function Experience() {
    return (
        <section className="py-24 relative" id="experience">
            <div className="wrapper">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-4xl font-bold mb-16 text-center font-display"
                >
                    Professional <span className="text-gradient">Experience</span>
                </motion.h2>

                <div className="relative max-w-4xl mx-auto">
                    {/* Vertical Line */}
                    <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-white/10" />

                    <div className="space-y-16">
                        {RESUME_DATA.experience.map((role, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.2 }}
                                className={`relative flex flex-col md:flex-row gap-8 ${idx % 2 === 0 ? "md:flex-row-reverse" : ""
                                    }`}
                            >
                                {/* Timeline Dot */}
                                <div className="absolute left-8 md:left-1/2 -translate-x-[5px] w-2.5 h-2.5 rounded-full bg-blue-500 ring-4 ring-background z-10 mt-1.5" />

                                <div className="ml-20 md:ml-0 md:w-1/2 relative">
                                    <div className={`
                        p-6 rounded-2xl glass-panel hover:bg-white/5 transition-colors
                        ${idx % 2 === 0 ? "md:ml-auto" : "md:mr-auto"}
                    `}>
                                        <div className="flex items-center gap-2 text-sm text-blue-400 font-medium mb-2">
                                            <span className="flex items-center gap-1"><Building2 className="w-3 h-3" /> {role.company}</span>
                                        </div>
                                        <h3 className="text-xl font-bold text-white mb-1">{role.role}</h3>
                                        <div className="flex items-center gap-2 text-sm text-secondary-foreground mb-4">
                                            <Calendar className="w-3 h-3" /> {role.period}
                                        </div>
                                        <p className="text-secondary-foreground text-sm mb-4 leading-relaxed">
                                            {role.description}
                                        </p>
                                        <ul className="space-y-2 mb-4">
                                            {role.highlights.map((item, i) => (
                                                <li key={i} className="text-sm text-secondary-foreground/80 flex items-start gap-2">
                                                    <span className="text-blue-500 mt-1.5 w-1 h-1 rounded-full shrink-0" />
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                        <div className="flex flex-wrap gap-2">
                                            {role.tech.map(t => (
                                                <span key={t} className="px-2 py-1 bg-white/5 rounded-md text-xs text-blue-200 border border-white/5">
                                                    {t}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Empty space for the other side of timeline */}
                                <div className="hidden md:block md:w-1/2" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
