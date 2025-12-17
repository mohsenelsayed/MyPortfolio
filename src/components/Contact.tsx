"use client";

import { RESUME_DATA } from "@/data/resume";
import { ArrowUpRight, Copy, Github, Linkedin, Mail } from "lucide-react";
import { useState } from "react";

export function Contact() {
    const [copied, setCopied] = useState(false);

    const copyEmail = () => {
        navigator.clipboard.writeText(RESUME_DATA.email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <section className="py-24 relative overflow-hidden" id="contact">
            {/* Background Gradient */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="wrapper relative z-10 text-center">
                <h2 className="text-4xl md:text-5xl font-bold font-display mb-8">
                    Let's build something <span className="text-gradient">exceptional</span> together.
                </h2>
                <p className="text-lg text-secondary-foreground max-w-xl mx-auto mb-12">
                    I'm currently looking for new freelance opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                </p>

                <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                    <button
                        onClick={copyEmail}
                        className="group relative px-8 py-4 bg-white text-black font-semibold rounded-full flex items-center gap-3 hover:bg-gray-200 transition-colors"
                    >
                        <Mail className="w-5 h-5" />
                        <span>{RESUME_DATA.email}</span>
                        <span className="bg-black/10 p-1 rounded-md text-xs group-hover:bg-black/20 transition-colors">
                            {copied ? "Copied!" : "Copy"}
                        </span>
                    </button>
                    <a
                        href={RESUME_DATA.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-8 py-4 bg-white/5 border border-white/10 backdrop-blur-sm text-white font-medium rounded-full flex items-center gap-3 hover:bg-white/10 transition-colors"
                    >
                        <Linkedin className="w-5 h-5" />
                        LinkedIn
                        <ArrowUpRight className="w-4 h-4 text-secondary-foreground" />
                    </a>
                    <a
                        href={RESUME_DATA.social.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-8 py-4 bg-white/5 border border-white/10 backdrop-blur-sm text-white font-medium rounded-full flex items-center gap-3 hover:bg-white/10 transition-colors"
                    >
                        <Github className="w-5 h-5" />
                        GitHub
                        <ArrowUpRight className="w-4 h-4 text-secondary-foreground" />
                    </a>
                </div>

                <footer className="mt-32 pt-8 border-t border-white/5 text-sm text-secondary-foreground flex flex-col md:flex-row justify-between items-center gap-4">
                    <p>© {new Date().getFullYear()} Mohsen ElSayed. All rights reserved.</p>
                    <p>Built with Next.js, Tailwind & magic ✨</p>
                </footer>
            </div>
        </section>
    );
}
