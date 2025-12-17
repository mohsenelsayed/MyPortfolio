"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";

export function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Background Elements */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px]" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-[100px]" />
            </div>

            <div className="wrapper relative z-10 w-full grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="flex items-center gap-2 mb-6">
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                        </span>
                        <span className="text-sm font-medium text-green-400 tracking-wide uppercase">
                            Available for new projects
                        </span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold font-display leading-tight mb-6">
                        Building digital <br />
                        <span className="text-gradient">products</span> that matter.
                    </h1>

                    <p className="text-lg text-secondary-foreground mb-8 max-w-lg leading-relaxed">
                        I'm <span className="text-white font-semibold">Mohsen ElSayed</span>, a Frontend Engineer specializing in building exceptional digital experiences with React & Next.js.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <a
                            href="#projects"
                            className="px-6 py-3 bg-white text-black font-semibold rounded-full flex items-center gap-2 hover:bg-gray-200 transition-colors"
                        >
                            View Work <ArrowRight className="w-4 h-4" />
                        </a>
                        <a
                            href="#contact"
                            className="px-6 py-3 bg-white/5 border border-white/10 text-white font-medium rounded-full flex items-center gap-2 hover:bg-white/10 transition-colors backdrop-blur-sm"
                        >
                            Contact Me
                        </a>
                    </div>

                    <div className="mt-12 flex items-center gap-6 text-secondary-foreground">
                        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                            <Github className="w-6 h-6" />
                        </a>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                            <Linkedin className="w-6 h-6" />
                        </a>
                        <a href="mailto:mohsenalsayed4@gmail.com" className="hover:text-white transition-colors">
                            <Mail className="w-6 h-6" />
                        </a>
                    </div>
                </motion.div>

                {/* Visual / Abstract Representation */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="hidden md:block relative animate-float "
                >
                    <div className="relative z-10 glass-panel p-8 rounded-2xl border-white/10 bg-gradient-to-br from-white/5 to-transparent">
                        <div className="space-y-4 font-mono text-sm">
                            <div className="flex items-center gap-2 text-gray-400">
                                <span className="text-pink-500">const</span> developer <span className="text-blue-400">=</span> <span className="text-yellow-300">{"{"}</span>
                            </div>
                            <div className="pl-6 space-y-2">
                                <div><span className="text-blue-300">name</span>: <span className="text-green-300">"Mohsen"</span>,</div>
                                <div><span className="text-blue-300">role</span>: <span className="text-green-300">"Frontend Engineer"</span>,</div>
                                <div><span className="text-blue-300">skills</span>: <span className="text-yellow-300">["React.js", "Next.js", "TypeScript"]</span>,</div>
                                <div><span className="text-blue-300">hardWorker</span>: <span className="text-pink-500">true</span></div>
                            </div>
                            <div className="text-yellow-300">{"}"}</div>
                        </div>
                    </div>
                    {/* Decorative circles */}
                    <div className="absolute -top-10 -right-10 w-20 h-20 bg-blue-500 rounded-full blur-2xl opacity-40"></div>
                    <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-violet-500 rounded-full blur-2xl opacity-40"></div>
                </motion.div>
            </div>
        </section>
    );
}
