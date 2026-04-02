"use client";

import { motion } from "framer-motion";

export default function PageHeader({ title, subtitle, description }) {
    return (
        <section className="pt-36 md:pt-44 pb-16 md:pb-24 px-6 md:px-12 lg:px-20">
            <div className="max-w-[1800px] mx-auto">
                {subtitle && (
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="font-body text-[10px] tracking-ultra-wide uppercase text-warm-gray mb-6"
                    >
                        {subtitle}
                    </motion.p>
                )}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: 0.8,
                        delay: 0.3,
                        ease: [0.25, 0.46, 0.45, 0.94],
                    }}
                    className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-editorial uppercase leading-[0.95]"
                >
                    {title}
                </motion.h1>
                {description && (
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="font-heading italic text-lg md:text-xl text-warm-gray tracking-wide mt-8 max-w-2xl"
                    >
                        {description}
                    </motion.p>
                )}
            </div>
        </section>
    );
}
