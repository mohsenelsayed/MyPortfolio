"use client";

import { motion } from "framer-motion";
import { BarChart3, Layout, Zap } from "lucide-react";

const services = [
    {
        icon: Layout,
        title: "Dashboard Architecture",
        description: "I build complex, data-heavy admin panels that feel as smooth as consumer apps. React Query, Grid Layouts, and optimized rendering.",
        price: "Starts at $2k",
    },
    {
        icon: BarChart3,
        title: "Data Visualization",
        description: "Transforming raw data into interactive, beautiful stories. Custom D3/Recharts implementation with real-time updates.",
        price: "Starts at $1.5k",
    },
    {
        icon: Zap,
        title: "Performance Audits",
        description: "Your app is slow? I'll fix it. Core Web Vitals optimization, bundle size reduction, and render performance tuning.",
        price: "Starts at $800",
    },
];

export function Services() {
    return (
        <section className="py-24 relative" id="services">
            <div className="wrapper">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
                        Specialized <span className="text-gradient">Services</span>
                    </h2>
                    <p className="text-secondary-foreground max-w-2xl mx-auto">
                        I don't just "write code". I solve specific business problems with specialized frontend engineering.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {services.map((service, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="p-8 rounded-3xl glass-panel border border-white/5 hover:border-white/20 hover:bg-white/10 transition-all duration-300 group"
                        >
                            <div className="w-12 h-12 bg-blue-500/20 rounded-2xl flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                                <service.icon className="w-6 h-6" />
                            </div>

                            <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                            <p className="text-secondary-foreground text-sm leading-relaxed mb-6">
                                {service.description}
                            </p>

                            <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                                <span className="text-sm font-medium text-white/50">Estimation</span>
                                <span className="text-sm font-semibold text-white bg-white/10 px-3 py-1 rounded-full">
                                    {service.price}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
