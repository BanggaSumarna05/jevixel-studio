"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function GalleryViewer({ images }) {
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);

    const openLightbox = useCallback((index) => {
        setCurrentIndex(index);
        setLightboxOpen(true);
    }, []);

    const closeLightbox = useCallback(() => {
        setLightboxOpen(false);
    }, []);

    const goNext = useCallback(() => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
    }, [images.length]);

    const goPrev = useCallback(() => {
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    }, [images.length]);

    useEffect(() => {
        if (!lightboxOpen) return;
        const handleKey = (e) => {
            if (e.key === "Escape") closeLightbox();
            if (e.key === "ArrowRight") goNext();
            if (e.key === "ArrowLeft") goPrev();
        };
        window.addEventListener("keydown", handleKey);
        document.body.style.overflow = "hidden";
        return () => {
            window.removeEventListener("keydown", handleKey);
            document.body.style.overflow = "";
        };
    }, [lightboxOpen, closeLightbox, goNext, goPrev]);

    return (
        <>
            {/* Gallery Images */}
            <div className="flex flex-col gap-6 md:gap-10">
                {images.map((image, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 60 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{
                            duration: 0.9,
                            ease: [0.25, 0.46, 0.45, 0.94],
                        }}
                        className="cursor-pointer group"
                        onClick={() => openLightbox(index)}
                    >
                        <div className="relative overflow-hidden">
                            <Image
                                src={image.src}
                                alt={image.alt}
                                width={image.width}
                                height={image.height}
                                className="w-full h-auto object-cover transition-transform duration-1200 ease-out group-hover:scale-[1.02]"
                                sizes="(max-width: 768px) 100vw, 80vw"
                                quality={85}
                            />
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Lightbox */}
            <AnimatePresence>
                {lightboxOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
                        onClick={closeLightbox}
                    >
                        {/* Close Button */}
                        <button
                            onClick={closeLightbox}
                            className="absolute top-6 right-6 md:top-10 md:right-10 z-[110] text-white/60 hover:text-white transition-colors duration-300"
                            aria-label="Close lightbox"
                        >
                            <svg
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1"
                            >
                                <line x1="4" y1="4" x2="20" y2="20" />
                                <line x1="20" y1="4" x2="4" y2="20" />
                            </svg>
                        </button>

                        {/* Image Counter */}
                        <div className="absolute top-6 left-6 md:top-10 md:left-10 z-[110]">
                            <span className="font-body text-[10px] tracking-ultra-wide uppercase text-white/50">
                                {currentIndex + 1} / {images.length}
                            </span>
                        </div>

                        {/* Navigation Arrows */}
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                goPrev();
                            }}
                            className="absolute left-4 md:left-10 z-[110] text-white/40 hover:text-white transition-colors duration-300 p-4"
                            aria-label="Previous image"
                        >
                            <svg
                                width="20"
                                height="40"
                                viewBox="0 0 20 40"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1"
                            >
                                <polyline points="16,4 4,20 16,36" />
                            </svg>
                        </button>

                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                goNext();
                            }}
                            className="absolute right-4 md:right-10 z-[110] text-white/40 hover:text-white transition-colors duration-300 p-4"
                            aria-label="Next image"
                        >
                            <svg
                                width="20"
                                height="40"
                                viewBox="0 0 20 40"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1"
                            >
                                <polyline points="4,4 16,20 4,36" />
                            </svg>
                        </button>

                        {/* Lightbox Image */}
                        <motion.div
                            key={currentIndex}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.3 }}
                            className="relative max-w-[90vw] max-h-[85vh]"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <Image
                                src={images[currentIndex].src}
                                alt={images[currentIndex].alt}
                                width={images[currentIndex].width}
                                height={images[currentIndex].height}
                                className="max-w-full max-h-[85vh] w-auto h-auto object-contain"
                                sizes="90vw"
                                quality={90}
                            />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
