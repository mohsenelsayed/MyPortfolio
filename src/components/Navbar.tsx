"use client";

import { motion } from "framer-motion";
import { Copy, Mail } from "lucide-react";
import { useState } from "react";

export function Navbar() {
    const [copied, setCopied] = useState(false);

    const copyEmail = () => {
        navigator.clipboard.writeText("mohsenalsayed4@gmail.com");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-4 pointer-events-none"
        >
            <div className="pointer-events-auto bg-black/50 backdrop-blur-md border border-white/10 rounded-full px-6 py-3 flex items-center gap-6 shadow-2xl">
                <div className="flex items-center gap-6 text-sm font-medium text-secondary-foreground">
                    <a href="#projects" className="hover:text-white transition-colors">Work</a>
                    <a href="#services" className="hover:text-white transition-colors">Services</a>
                    <a href="#experience" className="hover:text-white transition-colors">Experience</a>
                </div>

                <div className="h-4 w-px bg-white/10" />

                <button
                    onClick={copyEmail}
                    className="flex items-center gap-2 bg-white text-black px-4 py-1.5 rounded-full text-sm font-semibold hover:bg-gray-200 transition-colors"
                >
                    <Mail className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Hire Me</span>
                    {copied && <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] px-2 py-1 rounded">Copied!</span>}
                </button>
            </div>
        </motion.nav>
    );
}
