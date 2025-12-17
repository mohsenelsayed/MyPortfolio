"use client";

import { RESUME_DATA } from "@/data/resume";
import { cn } from "@/lib/utils";

export function TechTicker() {
    return (
        <section className="py-10 border-y border-white/5 bg-white/[0.02] overflow-hidden">
            <div className="flex relative items-center overflow-hidden">
                {/* Gradients to fade edges */}
                <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
                <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />

                <div className="animate-marquee whitespace-nowrap flex gap-12 items-center">
                    {[...RESUME_DATA.skills, ...RESUME_DATA.skills, ...RESUME_DATA.skills].map((skill, i) => (
                        <span key={`${skill}-${i}`} className="text-xl md:text-2xl font-bold text-white/20 hover:text-white/80 transition-colors cursor-default font-display">
                            {skill}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}
