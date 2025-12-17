"use client";

import { RESUME_DATA } from "@/data/resume";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function Projects() {
    const [selectedProject, setSelectedProject] = useState<(typeof RESUME_DATA.projects)[0] | null>(null);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // Mocking multiple images by repeating the single image for the carousel demo
    const carouselImages = selectedProject?.image
        ? [selectedProject.image, selectedProject.image, selectedProject.image]
        : [];

    const nextImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentImageIndex((prev) => (prev + 1) % carouselImages.length);
    };

    const prevImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentImageIndex((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
    };

    return (
        <section className="py-24 relative" id="projects">
            <div className="wrapper">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-4xl font-bold mb-16 font-display"
                >
                    Featured <span className="text-gradient">Projects</span>
                </motion.h2>

                <div className="grid md:grid-cols-2 gap-10">
                    {RESUME_DATA.projects.map((project, idx) => (
                        <motion.div
                            layoutId={`card-${project.title}`}
                            key={idx}
                            onClick={() => {
                                setSelectedProject(project);
                                setCurrentImageIndex(0);
                            }}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="group relative rounded-3xl overflow-hidden glass-panel border border-white/5 hover:border-white/20 transition-all duration-300 cursor-pointer"
                        >
                            {/* Image Section */}
                            {project.image ? (
                                <motion.div layoutId={`image-${project.title}`} className="relative aspect-video w-full overflow-hidden bg-white/5">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                                </motion.div>
                            ) : (
                                <motion.div layoutId={`image-placeholder-${project.title}`} className="h-48 w-full bg-gradient-to-br from-blue-500/10 to-purple-500/10 flex items-center justify-center">
                                    <project.icon className="w-12 h-12 text-white/20" />
                                </motion.div>
                            )}

                            {/* Content Section */}
                            <div className="p-8 relative">
                                <div className="flex justify-between items-start mb-4">
                                    <motion.h3 layoutId={`title-${project.title}`} className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">
                                        {project.title}
                                    </motion.h3>
                                </div>

                                <motion.p layoutId={`desc-${project.title}`} className="text-secondary-foreground mb-6 line-clamp-2 text-sm leading-relaxed">
                                    {project.description}
                                </motion.p>

                                <div className="flex flex-wrap gap-2">
                                    {project.tech.map((t) => (
                                        <span key={t} className="px-3 py-1 bg-white/5 rounded-full text-xs font-medium text-blue-200/60 border border-white/5">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {selectedProject && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-10">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedProject(null)}
                            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        />
                        <motion.div
                            layoutId={`card-${selectedProject.title}`}
                            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#0a0a0a] border border-white/10 rounded-3xl shadow-2xl scrollbar-hide"
                        >
                            {/* Close Button */}
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedProject(null);
                                }}
                                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/50 text-white hover:bg-white/20 transition-colors"
                                aria-label="Close modal"
                            >
                                <X className="w-5 h-5" />
                            </button>

                            {/* Carousel Section */}
                            {selectedProject.image ? (
                                <div className="relative aspect-video w-full bg-white/5 overflow-hidden group/carousel">
                                    <motion.div
                                        layoutId={`image-${selectedProject.title}`}
                                        className="w-full h-full relative"
                                    >
                                        <AnimatePresence mode="wait">
                                            <motion.img
                                                key={currentImageIndex}
                                                src={carouselImages[currentImageIndex]}
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                                transition={{ duration: 0.3 }}
                                                className="object-contain w-full h-full bg-black/50"
                                                alt={`${selectedProject.title} screenshot ${currentImageIndex + 1}`}
                                            />
                                        </AnimatePresence>
                                        {/* Overlay Gradient */}
                                        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent pointer-events-none" />
                                    </motion.div>

                                    {/* Carousel Controls */}
                                    <div className="absolute inset-0 flex items-center justify-between p-4 opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300">
                                        <button
                                            onClick={prevImage}
                                            className="p-2 rounded-full bg-black/50 text-white hover:bg-white/20 transition-colors backdrop-blur-sm"
                                        >
                                            <ChevronLeft className="w-6 h-6" />
                                        </button>
                                        <button
                                            onClick={nextImage}
                                            className="p-2 rounded-full bg-black/50 text-white hover:bg-white/20 transition-colors backdrop-blur-sm"
                                        >
                                            <ChevronRight className="w-6 h-6" />
                                        </button>
                                    </div>

                                    {/* Indicators */}
                                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                                        {carouselImages.map((_, idx) => (
                                            <button
                                                key={idx}
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setCurrentImageIndex(idx);
                                                }}
                                                className={cn(
                                                    "w-2 h-2 rounded-full transition-all duration-300",
                                                    currentImageIndex === idx ? "bg-white w-6" : "bg-white/30 hover:bg-white/50"
                                                )}
                                            />
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                <motion.div layoutId={`image-placeholder-${selectedProject.title}`} className="h-64 w-full bg-gradient-to-br from-blue-500/10 to-purple-500/10 flex items-center justify-center">
                                    <selectedProject.icon className="w-16 h-16 text-white/20" />
                                </motion.div>
                            )}

                            {/* Modal Content */}
                            <div className="p-8 md:p-12">
                                <div className="flex flex-col md:flex-row gap-6 md:items-start justify-between mb-8">
                                    <div>
                                        <motion.h3 layoutId={`title-${selectedProject.title}`} className="text-3xl md:text-5xl font-bold text-white mb-2">
                                            {selectedProject.title}
                                        </motion.h3>
                                        <span className="text-blue-400 font-medium">{selectedProject.type}</span>
                                    </div>

                                    {selectedProject.link !== "#" && (
                                        <a
                                            href={selectedProject.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="px-6 py-3 bg-white text-black font-semibold rounded-full flex items-center gap-2 hover:bg-gray-200 transition-colors w-fit"
                                        >
                                            Visit Live <ExternalLink className="w-4 h-4" />
                                        </a>
                                    )}
                                </div>

                                <div className="flex flex-wrap gap-2 mb-8">
                                    {selectedProject.tech.map((t) => (
                                        <span key={t} className="px-3 py-1 bg-white/5 rounded-full text-sm font-medium text-blue-200 border border-white/10">
                                            {t}
                                        </span>
                                    ))}
                                </div>

                                <motion.p layoutId={`desc-${selectedProject.title}`} className="text-lg text-secondary-foreground leading-relaxed mb-8">
                                    {selectedProject.description}
                                </motion.p>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
}
