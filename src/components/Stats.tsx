"use client";

import { motion } from "framer-motion";

const stats = [
    { label: "Enterprise Users", value: "30k+" },
    { label: "Organizations", value: "50+" },
    { label: "Requests/Day", value: "30k" },
    { label: "Uptime", value: "99.9%" },
];

export function Stats() {
    return (
        <section className="py-12 border-y border-white/5 bg-white/[0.02]">
            <div className="wrapper">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="text-center"
                        >
                            <div className="text-3xl md:text-4xl font-bold text-white mb-1 font-display">
                                {stat.value}
                            </div>
                            <div className="text-sm text-secondary-foreground uppercase tracking-wider font-medium">
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
