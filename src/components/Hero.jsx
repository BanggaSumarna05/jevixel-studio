"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
    const [loaded, setLoaded] = useState(false);
    const containerRef = useRef(null);

    useEffect(() => {
        setLoaded(true);
    }, []);

    return (
        <section
            ref={containerRef}
            className="relative w-full h-screen overflow-hidden bg-black"
        >
            {/* Background Image */}
            <motion.div
                initial={{ scale: 1.1, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 2.5, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
            >
                <Image
                    src="/images/hero.jpg"
                    alt="Jevixel Studio - Luxury Photography"
                    fill
                    priority
                    className="object-cover opacity-80"
                    sizes="100vw"
                    quality={100}
                />
                <div className="absolute inset-0 bg-black/20" />
            </motion.div>

            {/* Hero Content */}
            <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
                <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    animate={loaded ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 1, duration: 1 }}
                    className="font-body text-[10px] md:text-[12px] tracking-[0.4em] uppercase text-white/80 mb-8"
                >
                    Photography & Videography
                </motion.p>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={loaded ? { opacity: 1 } : {}}
                    transition={{ delay: 1.2, duration: 1.5 }}
                    className="relative"
                >
                    <h1 className="font-heading text-6xl sm:text-7xl md:text-9xl lg:text-[11rem] uppercase tracking-editorial leading-[0.8] mix-blend-difference">
                        Jevixel
                    </h1>
                    <h1 className="font-heading italic text-5xl sm:text-6xl md:text-8xl lg:text-[9rem] tracking-wide leading-[1.2] -mt-2 md:-mt-4 lg:-mt-8">
                        Studio
                    </h1>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={loaded ? { opacity: 1 } : {}}
                    transition={{ delay: 2, duration: 1.2 }}
                    className="font-heading italic text-xl md:text-2xl lg:text-3xl tracking-widest text-white/90 mt-10"
                >
                    your moment, our lens
                </motion.p>
            </div>

            {/* Scroll Indicator — Vertical Line Style like Tatiana's */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={loaded ? { opacity: 1 } : {}}
                transition={{ delay: 2.5, duration: 1 }}
                className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center"
            >
                <div className="w-[1px] h-20 bg-white/30 relative">
                    <motion.div
                        animate={{
                            top: ["0%", "100%", "100%"],
                            height: ["0%", "100%", "0%"]
                        }}
                        transition={{
                            duration: 2.5,
                            repeat: Infinity,
                            ease: [0.43, 0.13, 0.23, 0.96],
                            times: [0, 0.5, 1]
                        }}
                        className="absolute left-0 w-[1px] bg-white"
                    />
                </div>
            </motion.div>
        </section>
    );
}
